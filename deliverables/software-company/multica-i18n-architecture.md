# Multica 中英文切换 — 架构方案与任务清单

- **项目**: multica_i18n
- **架构师**: 高见远
- **版本**: v1.0（基于 PRD v1.0 + 主理人对 7 个待决问题的最终拍板）
- **依赖前置**: `deliverables/software-company/multica-i18n-prd.md`
- **目标**: 用 react-i18next 替换 Landing 自研 i18n，覆盖 Landing + 工作台主体（issues/inbox/agents/settings/...），Web + Desktop 双端可用，无 FOUC，按 error code 在前端做错误提示翻译。

> 拍板速查：Q1 错误码先 20 个 / Q2 登录页加 Switcher / Q3 桌面端不做"跟随系统" / Q4 packages/ui 保持 headless / Q5 不兼容 `?lang=zh` / Q6 不做 CI 完整性校验 / Q7 字典放 `packages/core/i18n/locales/`，不另起独立包。

---

## A. i18n 模块物理结构

落点：`packages/core/i18n/`（与 PRD Q7 对齐，复用 core 的 headless 边界与既有 storage adapter；packages/views 已有 `@multica/core/*` 互通能力）。

```
packages/core/i18n/
├── index.ts                     # 公共出口：i18n 实例、Provider、hooks、类型、常量
├── config.ts                    # 常量：SUPPORTED_LOCALES / DEFAULT_LOCALE / COOKIE_NAME / STORAGE_KEY / NS 列表
├── types.ts                     # Locale 联合类型、Namespace 联合类型、TFunction 重导出、Resources 推断类型
├── instance.ts                  # createI18nInstance(opts) — 工厂，不导出全局实例（避免 SSR 跨请求污染）
├── provider.tsx                 # I18nProvider — 包装 react-i18next 的 I18nextProvider，挂载实例 + languageChanged 监听
├── detect.ts                    # detectInitialLocale(opts) — cookie / localStorage / navigator / fallback 的优先级解析
├── persist.ts                   # writeLocale(locale, env) — 根据 env (web/desktop) 写 cookie 或 localStorage（走 StorageAdapter）
├── normalize.ts                 # normalizeLocale(raw) — 把 zh / zh-CN / zh-TW / zh-HK / zh-SG 都映射为 zh-CN
├── hooks.ts                     # useLocale / useSetLocale / useT（薄封装 react-i18next 的 useTranslation）
├── error-codes.ts               # ApiError → i18n key 的映射表 + useErrorMessage hook
├── server.ts                    # SSR 专用：readLocaleFromCookie(cookieStore) — 不引入任何 react-dom，仅类型签名
└── locales/
    ├── en/
    │   ├── index.ts             # 把所有 namespace 的 en 资源聚合成 { [ns]: dict }
    │   ├── common.ts            # 通用按钮/loading/确认/取消/...
    │   ├── nav.ts               # 顶部导航、用户菜单、主题与语言切换器文案
    │   ├── auth.ts              # 登录、注册、忘记密码、邀请接受
    │   ├── layout.ts            # dashboard / app-sidebar / page-header
    │   ├── issues.ts            # board/list/detail/comments/labels/states/priority
    │   ├── inbox.ts             # inbox-page / list / detail / 空状态
    │   ├── agents.ts            # agents 列表/详情/分配
    │   ├── settings.ts          # settings 八个 tab 的字段、表单
    │   ├── runtimes.ts          # runtime 配置、本地 daemon、cloud 实例
    │   ├── projects.ts          # projects + skills + autopilots 共用
    │   ├── chat.ts              # chat 面板、消息状态
    │   ├── search.ts            # search 命令面板、过滤器
    │   ├── modals.ts            # 各类 modal 共有标题/确认文案
    │   ├── editor.ts            # rich text editor 工具栏与 placeholder
    │   ├── workspace.ts         # 创建/选择/重命名/离开/删除工作区
    │   ├── landing.ts           # 迁移自 apps/web/features/landing/i18n/en.ts
    │   └── errors.ts            # 错误码字典：ERR_INVALID_CREDENTIALS / ERR_UNAUTHORIZED / ...
    └── zh-CN/
        └── (与 en 同结构，逐一对应)
```

**每文件一句话职责（核心）：**

- `index.ts`：包外唯一入口；导出 `<I18nProvider>`、`useT`、`useLocale`、`useSetLocale`、`useErrorMessage`、`detectInitialLocale`、`SUPPORTED_LOCALES`、`Namespace` 类型。
- `instance.ts`：`createI18nInstance({ locale, resources, dev })` 返回独立 i18n 实例，挂 `react-i18next` initReactI18next，**不**注入到 `globalThis`，避免 SSR 跨请求复用。
- `provider.tsx`：`<I18nProvider initialLocale env="web" | "desktop">` —— 内部 `useMemo` 调 `createI18nInstance`，并在 mount 时绑定 `i18n.on('languageChanged', ...)` 同步 `<html lang>`。
- `detect.ts`：纯函数，按 PRD 第 6 节优先级算出当前 locale；在 SSR 走 cookie，CSR 走 cookie+localStorage+navigator。
- `persist.ts`：唯一与外部存储介质交互的地方；`web` 写 `document.cookie`（前端可读，`max-age=31536000`，`SameSite=Lax`），`desktop` 通过 `StorageAdapter.setItem('multica-locale', ...)`。
- `normalize.ts`：单一入口，把所有外部输入映射到 `'en' | 'zh-CN'`。
- `hooks.ts`：`useT(ns?)` 默认 `'common'`；`useLocale()` 返回当前 + `setLocale` 函数（封装 i18n.changeLanguage + persist + toast）。
- `error-codes.ts`：导出 `ERROR_CODE_TO_KEY: Record<string, string>` 与 `useErrorMessage(err: unknown): string`，未命中时回退 `errors.unknown`。
- `server.ts`：仅声明类型 + 读取 cookie 的纯函数；**Web** 在 `apps/web/app/layout.tsx` 中由 server component 调用，传入 Next.js 的 `cookies()`。

**为什么放 `packages/core/i18n/`：**

1. core 已有 StorageAdapter，可在桌面端注入持久化（保持 headless：不直接 localStorage）。
2. packages/views 122 个 tsx 都已导入 `@multica/core/*`，无需再加一层 hop。
3. 不另起包：避免新增 workspace 注册、避免双重 tsconfig、与 PRD Q7 拍板对齐。
4. 唯一对 react 的依赖来自 `react-i18next`（仅 hook 语义），与 core 现有的 `provider.tsx` 风格一致，不破坏 "zero react-dom" 约束（react-i18next 不依赖 react-dom）。

---

## B. Namespace 划分与 key 命名规范

### 划分（11 个 namespace）

| ns | 作用 | 主要来源文件 |
|---|---|---|
| `common` | 跨页面共用的按钮/状态/确认（save、cancel、delete、loading、confirm、yes、no、empty、retry...） | 全局 |
| `nav` | 顶部 / 侧栏导航 / 用户菜单 / LocaleSwitcher / ThemeSwitcher | layout/* |
| `auth` | 登录注册忘记密码邀请接受 | views/auth, web /login, /signup |
| `layout` | dashboard-layout / app-sidebar / page-header / breadcrumb | views/layout/* |
| `issues` | board / list / detail / comment / label / state / priority / assignee | views/issues/*（27 tsx） |
| `inbox` | inbox-page / list-item / detail / 空状态 | views/inbox/* |
| `agents` | agents 列表 / 详情 / 分配 | views/agents/*（12 tsx） |
| `settings` | account / workspace / members / tokens / repositories / runtimes-tab / billing | views/settings/*（9 tsx） |
| `runtimes` | runtime 选择 / 本地 daemon 状态 / cloud 实例 / 版本管理 | views/runtimes/*（13 tsx） |
| `editor` | 富文本编辑器工具栏 / 占位符 / 上传提示 | views/editor/*（13 tsx） |
| `landing` | 营销页所有文案（迁移自 apps/web/features/landing/i18n/） | features/landing |
| `errors` | API error code → 用户文案 | 全局 |
| `modals` | 通用 modal（confirm-delete / unsaved-changes / shortcut-help...） | views/modals/* |
| `workspace` | 创建/选择/重命名/离开/删除工作区、新工作区引导 | views/workspace, views/invite, views/projects, views/skills, views/autopilots, views/chat, views/search |

> 实操上有 14 个，但 `chat / projects / skills / autopilots / search / my-issues / invite` 各自体量很小（≤ 7 tsx），按 PRD 第 4 节「9 个」的下限做不到，放任过散又会让 key 难找。**最终决定 11 个 namespace**：把小目录合并入相邻语义 ns：`projects`/`skills`/`autopilots` 文案合入新 ns `projects`，`chat` 单独，`search` + `modals` 合入 `common.search` / `common.modals` 子树？不，统一规则是「目录大于 5 tsx 单独立 ns，否则进 common」。最终落地：
>
> **正式 namespace 列表（11）**：`common, nav, auth, layout, issues, inbox, agents, settings, runtimes, editor, landing, errors`。
>
> 小目录的归属：
> - `chat` → `common.chat.*`
> - `projects / skills / autopilots / my-issues` → `common.projects.*` 等子树
> - `search / modals / invite / workspace / navigation` → `common.*` 子树

### Key 命名规范

1. **嵌套对象 + camelCase**（与 Landing 现状一致，迁移成本最低）。
2. **业务 + 子模块 + 语义角色** 三段式：`issues.board.emptyTitle`、`settings.account.avatar.uploadFailed`。
3. **toast 后缀语义化**：`*.success` / `*.error` / `*.info` / `*.confirm`。例：`settings.account.profile.updateSuccess`。
4. **按钮独立 key，禁止三元里硬编码**：`{loading ? t('common.updating') : t('common.update')}`。
5. **不在 key 里塞英文长句作 key**（如 `t('Failed to upload avatar')`）—— 用 `settings.account.avatar.uploadFailed`。
6. **不创建 key 别名**：一个语义一个 key；如果两处文案恰好相同也各起 key（避免后续 zh 翻译时一改两端炸）。

### 复数（plural）规则

- 用 i18next 原生 `_one / _other`：`issues.detail.commentCount_one = "{{count}} comment"`、`commentCount_other = "{{count}} comments"`。
- 中文不分单复数，只写 `_other`：`commentCount_other = "{{count}} 条评论"`。
- 调用：`t('issues.detail.commentCount', { count })`。

### 插值（interpolation）规则

- 用双花括号：`workspace.invite.success = "Invitation sent to {{email}}"`。
- 不在 key 内拼接（不要把姓名/数字拼在 key 上）。
- 富文本 / 含组件插值统一用 `<Trans i18nKey>...</Trans>`，禁止 `dangerouslySetInnerHTML` 走翻译。

### 类型推断

```ts
// types.ts
import type enResources from "./locales/en";
export type Resources = typeof enResources;
export type Namespace = keyof Resources;

// 配合 react-i18next 模块声明（写在 types.ts 顶部）：
declare module "react-i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: Resources;
  }
}
```

收益：`useT('issues').t('board.emptyTitle')` 在编辑器里全链路自动补全；漏 key/拼错 key 立即红线。

---

## C. 跨包依赖与初始化时序

### 新增依赖（注册到 `pnpm-workspace.yaml` catalog）

| 包 | 版本 | 装在哪 | 备注 |
|---|---|---|---|
| `i18next` | `^23.x`（catalog 锁定） | `packages/core` | 内核 |
| `react-i18next` | `^14.x` | `packages/core` | hook 接入 |
| `i18next-browser-languagedetector` | `^7.x` | `packages/core` | 仅 CSR detect 用，SSR 不用 |

> 不引入 `i18next-http-backend`：字典在编译期捆绑，Web SSR 与 Desktop 都本地。
> 不引入 `next-i18next`：与 App Router 不合，且 Landing 已经用纯 react-i18next 思路即可。

### Web 初始化时序

```
[Server: app/layout.tsx, RSC]
  1. cookies().get('multica-locale')?.value → normalizeLocale → 'en' | 'zh-CN'
  2. <html lang={locale}> 直接 SSR（不再有 LocaleSync 客户端 useEffect）
  3. 把 locale 作为 prop 传给 <WebProviders initialLocale={locale}>

[Client: web-providers.tsx]
  4. <CoreProvider> 初始化（不变）
  5. 在 CoreProvider 内层包 <I18nProvider env="web" initialLocale={initialLocale}>
       └─ useMemo: createI18nInstance({ locale: initialLocale, resources, dev: NODE_ENV !== 'production' })
       └─ i18n.on('languageChanged', l => { document.documentElement.lang = l; })
  6. children 渲染（packages/views 内可直接 useTranslation()）

[Client: 用户切换]
  7. LocaleSwitcher.onSelect(l) → useSetLocale().setLocale(l)
       a. await i18n.changeLanguage(l)
       b. persist.writeLocale(l, 'web')   → document.cookie
       c. 触发 languageChanged → <html lang> 同步
       d. toast.success(t('nav.localeSwitcher.switched'))
```

> Server 读 cookie 不再需要 `LocaleSync`：layout.tsx 改为读 cookies 后，SSR 直接渲染对的 lang，并把 locale prop 注入 `WebProviders`。`apps/web/components/locale-sync.tsx` 删除。
>
> 注意：`cookies()` 会让 layout 标记为 dynamic，但本期与 PRD 验收标准（无 FOUC）平衡后可接受；若需保持 Router Cache，可改为 cookie 由 middleware 注入 header → server component 读 header（备选方案，本期不做）。

### Desktop 初始化时序

```
[Renderer: App.tsx]
  1. <ThemeProvider>
  2. <CoreProvider apiBaseUrl wsUrl onLogout>
  3. 新增包一层 <I18nProvider env="desktop">
       a. detectInitialLocale({ env: 'desktop', storage: defaultStorage })
            → storage.getItem('multica-locale')
            → 兜底 navigator.language（Electron 渲染进程可读）
            → fallback 'en'
       b. createI18nInstance({ locale, resources })
       c. i18n.on('languageChanged', l => { document.documentElement.lang = l; storage.setItem('multica-locale', l); })
  4. <AppContent />
```

> Desktop 不读 cookie，不写 cookie；走 `StorageAdapter` 保持 core headless 约束。
> `app.getLocale()`（main 进程）本期不取 —— PRD 拍板 Q3「跟随系统不做」。

### 时序图（文字版）

```
WEB:
[Browser request] → Next.js RSC layout
   │
   ├─ cookies() → locale
   ├─ <html lang={locale}> 直接 SSR
   └─ <WebProviders initialLocale>
         └─ <CoreProvider> ──┐
                             ├─ <I18nProvider env="web" initialLocale>
                             │      └─ instance bound, languageChanged listener
                             └─ <NavigationProvider> → children

DESKTOP:
[Renderer mount]
   └─ <ThemeProvider>
         └─ <CoreProvider>
              └─ <I18nProvider env="desktop">  ← detect from StorageAdapter+navigator
                   └─ <AppContent>
```

### 包依赖方向（保持架构约束）

```
apps/web ──→ packages/views ──→ packages/core/i18n ──→ react-i18next/i18next
apps/desktop ──→ packages/views ──→ packages/core/i18n ──→ ...
packages/ui ──╳──→ (不依赖 core/i18n，保持 headless；文案靠 props 注入)
```

---

## D. SSR 防 FOUC 设计

### 流程

1. **Server Side**（`apps/web/app/layout.tsx`）
   - 改为 `async` server component；在文件顶部 `import { cookies } from 'next/headers'`。
   - `const localeCookie = (await cookies()).get('multica-locale')?.value;`
   - `const locale = normalizeLocale(localeCookie);`
   - `<html lang={locale === 'zh-CN' ? 'zh-CN' : 'en'} ...>`
   - `<WebProviders initialLocale={locale}>{children}</WebProviders>`

2. **Client Side Hydration**
   - `<I18nProvider initialLocale={locale}>` 收到与 server 完全一致的 locale。
   - i18n 实例在 useMemo 中**同步**用对应字典初始化（`react-i18next` 的 `useTranslation` 在初始化已完成时不会有空值闪烁）。
   - 因为字典是 bundled JS 而非异步 fetch，`t('...')` 第一次调用即返回正确语种文案。

3. **languageChanged 监听**
   - i18n.on('languageChanged') 同步：
     - `document.documentElement.lang`
     - 写持久化（cookie 或 localStorage）
     - 触发 toast（在 setLocale 里手动调，不在监听器里，避免 toast 在 init 时被错误触发）

### 与现状对齐

- **删除** `apps/web/components/locale-sync.tsx`：原本它是为了避免 layout.tsx 里调 `cookies()` 把整个 layout 变 dynamic 而做的"客户端补丁"，但代价是首屏 FOUC。本次 PRD 验收要求 "F5 刷新无英文 → 中文闪烁"，必须服务端读，**这次接受 layout 变 dynamic**。
- **保留并复用** cookie 名 `multica-locale`、值约定（`en` / `zh` / `zh-CN`）；新增 `zh-CN` 为正式值，老值 `zh` 通过 `normalizeLocale` 兼容（保护已选过中文的 Landing 用户首次升级体验）。

### Hydration mismatch 风险点

- `<html lang>` 必须 server / client 都根据同一 locale 计算 → ✅ 满足。
- `suppressHydrationWarning` 已在现有 `<html>` 上 → 保留。
- `useTranslation` 在 SSR 中（如有 server-side use case）需绕过 → 本期 layout 之外的 RSC 不调用 i18n，所有调用都在 `'use client'` 文件，不触发 RSC 翻译。

---

## E. Locale 切换流程（setLocale 详细步骤）

`useSetLocale()` 内部实现：

```ts
async function setLocale(target: Locale) {
  // 1. 规范化（防御外部传入 'zh' 'zh-TW'）
  const normalized = normalizeLocale(target);
  if (normalized === i18n.language) return;

  // 2. 切 i18n 实例（react-i18next 会触发所有订阅组件 re-render）
  await i18n.changeLanguage(normalized);

  // 3. 持久化（web → cookie；desktop → storage）
  persist.writeLocale(normalized, env);

  // 4. <html lang> 同步（在 languageChanged 监听器里已执行；这里冗余兜底）
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized;
  }

  // 5. toast（PRD P1）
  toast.success(
    normalized === 'zh-CN'
      ? '已切换到 中文'
      : 'Switched to English',
    { duration: 1500 }
  );

  // 6. 不跳转路由、不触发 router.refresh()，保持表单 / 滚动 / Query 缓存
}
```

**不做的事**（避免误用）：
- 不调 `router.refresh()`：Next.js App Router 不需要，i18next 切换在客户端即可全局生效。
- 不重置 React Query 缓存：服务端数据是语义中立的（issue 标题不翻译）。
- 不触发 Zustand 重新初始化。
- 不重新加载页面。

---

## F. Error Code 映射方案

### F.1 ApiError 结构（已有，不改）

```ts
// packages/core/api/client.ts
export class ApiError extends Error {
  readonly status: number;
  readonly statusText: string;
  readonly code?: string;       // ← 后端可能在 body 里返回 code，或映射 statusText
  // 当前实际：err.message 可能是后端 message 也可能是默认值
}
```

> **架构约定**（与后端无新增协议）：前端从 `err.code`（若有）→ 否则从 `err.statusText` → 再退到 HTTP `status` 三段式查表。后端不需要改。

### F.2 useErrorMessage hook 签名

```ts
// packages/core/i18n/error-codes.ts

export type ErrorLike = unknown; // ApiError | Error | string | undefined

export const ERROR_CODE_TO_KEY: Record<string, string> = {
  /* auth */
  ERR_INVALID_CREDENTIALS: 'errors.auth.invalidCredentials',
  ERR_UNAUTHORIZED:         'errors.auth.unauthorized',
  ERR_TOKEN_EXPIRED:        'errors.auth.tokenExpired',
  ERR_EMAIL_TAKEN:          'errors.auth.emailTaken',
  ERR_WEAK_PASSWORD:        'errors.auth.weakPassword',
  /* issues */
  ERR_ISSUE_NOT_FOUND:      'errors.issues.notFound',
  ERR_ISSUE_PERMISSION:     'errors.issues.permission',
  ERR_ISSUE_INVALID_STATE:  'errors.issues.invalidState',
  ERR_ISSUE_MOVE_FAILED:    'errors.issues.moveFailed',
  ERR_ISSUE_COMMENT_FAILED: 'errors.issues.commentFailed',
  /* inbox */
  ERR_INBOX_LOAD_FAILED:    'errors.inbox.loadFailed',
  ERR_INBOX_MARK_READ:      'errors.inbox.markReadFailed',
  ERR_INBOX_NOT_FOUND:      'errors.inbox.notFound',
  ERR_INBOX_DELETE_FAILED:  'errors.inbox.deleteFailed',
  ERR_INBOX_FOLLOW_FAILED:  'errors.inbox.followFailed',
  /* settings */
  ERR_AVATAR_UPLOAD:        'errors.settings.avatarUploadFailed',
  ERR_PROFILE_UPDATE:       'errors.settings.profileUpdateFailed',
  ERR_INVITE_SEND:          'errors.settings.inviteSendFailed',
  ERR_TOKEN_CREATE:         'errors.settings.tokenCreateFailed',
  ERR_REPO_CONNECT:         'errors.settings.repoConnectFailed',
};

export function useErrorMessage(): (err: ErrorLike, fallbackKey?: string) => string {
  const { t } = useTranslation('errors');
  return (err, fallbackKey = 'unknown') => {
    const code = extractCode(err);                   // ApiError.code | statusText | undefined
    const key  = code ? ERROR_CODE_TO_KEY[code] : null;
    if (key) return t(key.replace(/^errors\./, ''));
    if (typeof err === 'object' && err && 'message' in err && (err as Error).message) {
      // 服务端返回明确 message 时优先（保留兼容）
      return (err as Error).message;
    }
    return t(fallbackKey);                            // errors.unknown
  };
}
```

未命中 code 时控制台 warn（仅 dev）：
```ts
if (process.env.NODE_ENV !== 'production' && code) {
  console.warn(`[i18n] unmapped error code: ${code}`);
}
```

### F.3 20 个高频 code 中英文文案

| code | en | zh-CN |
|---|---|---|
| **auth.invalidCredentials** | Email or password is incorrect. | 邮箱或密码错误。 |
| **auth.unauthorized** | You're not signed in. Please sign in again. | 你尚未登录，请重新登录。 |
| **auth.tokenExpired** | Your session expired. Please sign in again. | 登录已过期，请重新登录。 |
| **auth.emailTaken** | This email is already registered. | 该邮箱已被注册。 |
| **auth.weakPassword** | Password is too weak (min 8 chars, mixed case + number). | 密码强度不足（至少 8 位，含大小写与数字）。 |
| **issues.notFound** | This issue no longer exists. | 该任务已不存在。 |
| **issues.permission** | You don't have permission for this issue. | 你没有访问该任务的权限。 |
| **issues.invalidState** | Invalid status transition. | 状态切换不合法。 |
| **issues.moveFailed** | Failed to move issue. | 移动任务失败。 |
| **issues.commentFailed** | Failed to post comment. | 发表评论失败。 |
| **inbox.loadFailed** | Failed to load inbox. | 加载收件箱失败。 |
| **inbox.markReadFailed** | Failed to mark as read. | 标记为已读失败。 |
| **inbox.notFound** | Notification no longer exists. | 该通知已不存在。 |
| **inbox.deleteFailed** | Failed to delete notification. | 删除通知失败。 |
| **inbox.followFailed** | Failed to update follow state. | 更新订阅状态失败。 |
| **settings.avatarUploadFailed** | Failed to upload avatar. | 头像上传失败。 |
| **settings.profileUpdateFailed** | Failed to update profile. | 个人资料更新失败。 |
| **settings.inviteSendFailed** | Failed to send invitation. | 邀请发送失败。 |
| **settings.tokenCreateFailed** | Failed to create access token. | 访问令牌创建失败。 |
| **settings.repoConnectFailed** | Failed to connect repository. | 仓库连接失败。 |
| **unknown**（兜底） | Something went wrong. Please try again. | 出错了，请稍后重试。 |

---

## G. Landing 迁移策略

**结论：全量改写**（不做兼容垫片），理由：

1. Landing 现有 `LocaleProvider` / `useLocale().t.header.github` 形态与 react-i18next 的 `t('landing.header.github')` 不兼容；写垫片要把整棵 `LandingDict` 树挂到 i18n 的 nested object 上，且要再造个 `useLocale` 兼容 hook，工作量与全量替换相当但留下两条路径（违反 CLAUDE.md "不做兼容层"）。
2. Landing 文件总量 ~30 个组件，每个的替换是机械的 `t.xxx.yyy` → `t('landing.xxx.yyy')`，可一次性完成。
3. Landing 的字典已经是分模块嵌套的，**直接搬到** `packages/core/i18n/locales/{en,zh-CN}/landing.ts` 即可。
4. 借此机会把 cookie 值统一为 `'en'` / `'zh-CN'`（之前是 `'en'` / `'zh'`），在 `normalizeLocale` 中向下兼容老值即可，不做"先双写一段时间"。
5. PRD 拍板 Q5：不兼容 `?lang=zh` query。

**迁移步骤**（具体落到任务 T20 / T21）：
- 把 `apps/web/features/landing/i18n/{en,zh}.ts` 内容复制到 `packages/core/i18n/locales/{en,zh-CN}/landing.ts`（中文翻译已有）。
- 把 Landing 各 component 中 `useLocale()` 改成 `const { t } = useTranslation('landing')` + `t('header.github')`。
- 删除 `apps/web/features/landing/i18n/` 目录。
- 删除 `apps/web/components/locale-sync.tsx`（被 SSR 注入替代）。
- Landing 的 `LocaleSwitcher` 改用新的 `@multica/core/i18n` 的 `useSetLocale`。

---

## H. packages/ui props 化清单

PRD 拍板 Q4：**packages/ui 保持 headless**，只接受文案 props，不引入 `useTranslation`。需要 props 化的组件清单与建议接口：

| 组件 | 文件 | 现硬编码 | 建议 props |
|---|---|---|---|
| `Pagination` | `packages/ui/components/ui/pagination.tsx` | "Previous" / "Next" | `previousLabel?: string; nextLabel?: string` |
| `Command` | `packages/ui/components/ui/command.tsx` | "Command Palette" / "Search for command..." | `placeholder?: string; emptyText?: string; ariaLabel?: string` |
| `Sidebar` | `packages/ui/components/ui/sidebar.tsx` | "Toggle Sidebar" | `toggleLabel?: string`（用于 `aria-label` 与 sr-only） |
| `Spinner` | `packages/ui/components/ui/spinner.tsx` | aria-label="Loading" | `label?: string`（默认值保持 'Loading' 以避免破坏老调用） |
| `EmptyState`（如有） | `packages/ui/components/ui/empty.tsx` | 默认占位文案 | `title?: string; description?: string; actionLabel?: string` |
| `ConfirmDialog`（如有） | `packages/ui/components/ui/confirm-dialog.tsx` | "Confirm" / "Cancel" | `confirmLabel?: string; cancelLabel?: string; title?: string; description?: string` |
| `DataTable / Toolbar`（如有 placeholder 文本） | 视实际而定 | "Search...", "Filter" | `searchPlaceholder?: string; filterLabel?: string` |

**实现约束**：
- 默认值保持现有英文，避免老调用方破坏。
- views 在每个使用点用 `useTranslation` 得到字符串后传入 props。例：
  ```tsx
  const { t } = useTranslation('common');
  <Pagination previousLabel={t('pagination.previous')} nextLabel={t('pagination.next')} />
  ```
- 禁止把整个 `t` 函数作为 prop 透传（会引入隐式依赖）。

---

## I. 完整任务清单（最重要）

> 任务编号 T1..T31，按依赖排序。每个任务给"标题/路径/要点/验收/前置依赖"。**实现期请按此清单逐条认领**。
> 与上层任务的对应：T1-T6 → #3 内核与 Provider；T7-T17 → #4 翻译字典；T18 → #5 LocaleSwitcher；T19-T28 → #6 views 替换；T29 → #7 ui 适配；T30 → #8 Landing 迁移；T31 → #9 error code。

### Phase 1：内核与 Provider（对应任务 #3）

#### T1. 注册 i18n 依赖
- 路径：`pnpm-workspace.yaml`、`packages/core/package.json`
- 要点：
  1. 在 catalog 中加 `i18next: ^23.x`、`react-i18next: ^14.x`、`i18next-browser-languagedetector: ^7.x`（统一锁版本）。
  2. `packages/core/package.json` `dependencies` 新增三个 catalog 引用。
  3. `pnpm install`，确认 lockfile 干净。
- 验收：`pnpm typecheck` 通过；core 能 import `react-i18next`。
- 前置：无。

#### T2. 建立 i18n 模块骨架与导出
- 路径：`packages/core/i18n/{index.ts, config.ts, types.ts, normalize.ts}`、`packages/core/package.json` 的 `exports` 新增 `./i18n`。
- 要点：
  1. 实现 `SUPPORTED_LOCALES = ['en','zh-CN'] as const`、`DEFAULT_LOCALE = 'en'`、`COOKIE_NAME = 'multica-locale'`、`STORAGE_KEY = 'multica-locale'`。
  2. `Locale` 联合类型；`Namespace` 类型 = `keyof Resources`。
  3. `normalizeLocale(raw: string | null | undefined): Locale`：null/undefined → 'en'；'zh' / 'zh-CN' / 'zh-TW' / 'zh-HK' / 'zh-SG' → 'zh-CN'；'en-*' → 'en'；其他 → 'en'。
  4. `index.ts` 暂时不导出 instance，先空导出占位以让其他任务并行。
- 验收：`import { SUPPORTED_LOCALES, normalizeLocale } from '@multica/core/i18n'` 可用，类型正确。
- 前置：T1。

#### T3. detectInitialLocale + persist
- 路径：`packages/core/i18n/{detect.ts, persist.ts, server.ts}`
- 要点：
  1. `detectInitialLocale({ env, cookieValue?, storage? })`：web 时 cookieValue 优先 → 否则 navigator.language；desktop 时 storage 优先 → 否则 navigator.language。
  2. `writeLocale(locale, { env, storage? })`：web 写 `document.cookie` (`max-age=31536000; Path=/; SameSite=Lax`)；desktop 调 `storage.setItem`。
  3. `readLocaleFromCookie(value: string | undefined)`：纯函数，给 server.ts 用，**不**引用任何 React。
  4. server.ts 只导出类型与纯函数，不引 react / react-dom。
- 验收：单元测试覆盖 5 种 zh-* 输入归一化、cookie 缺失、storage 缺失。
- 前置：T2。

#### T4. createI18nInstance + I18nProvider
- 路径：`packages/core/i18n/{instance.ts, provider.tsx, hooks.ts}`
- 要点：
  1. `createI18nInstance({ locale, resources, dev })`：`i18next.createInstance().use(initReactI18next).init({ lng, fallbackLng:'en', defaultNS:'common', interpolation:{ escapeValue:false }, resources, debug:dev })`。
  2. `<I18nProvider env initialLocale resources>`：`useMemo` 创建 instance；`useEffect` 绑定 languageChanged → `<html lang>` 同步 + persist。
  3. `useT(ns?)`：薄封装；`useLocale()`：返回 `{ locale, setLocale }`，setLocale 见 E 节。
  4. 保证 SSR 时不调 document（在 effect 里访问）。
- 验收：在一个 vitest 里挂 Provider，调 `useT('common').t('save')` 能拿到 en/zh 文案；切换后再次拿到对应语种。
- 前置：T2、T3。

#### T5. useErrorMessage + ERROR_CODE_TO_KEY
- 路径：`packages/core/i18n/error-codes.ts`
- 要点：
  1. 实现 F.2 的代码；`extractCode(err)` 兼容 ApiError 与 plain Error。
  2. dev 时未命中 code 控制台 warn。
  3. 与 `errors` namespace 字典匹配（先用占位英文文案，T17 任务再写完整字典）。
- 验收：3 个 test：命中 code、命中 fallback、未命中走 unknown。
- 前置：T4。

#### T6. 在 Web/Desktop 入口挂载 I18nProvider
- 路径：`apps/web/components/web-providers.tsx`、`apps/web/app/layout.tsx`、`apps/desktop/src/renderer/src/App.tsx`
- 要点：
  1. `app/layout.tsx` 改 async server component，`cookies()` 读取 `multica-locale` → `normalizeLocale` → `<html lang={...}>` + 透传给 `<WebProviders initialLocale>`。
  2. `web-providers.tsx` 接收 `initialLocale: Locale` prop，在 `<CoreProvider>` 内套 `<I18nProvider env="web" initialLocale={initialLocale} resources={resources}>`。
  3. desktop `App.tsx` 在 `<CoreProvider>` 内套 `<I18nProvider env="desktop" initialLocale={detectInitialLocale({env:'desktop',storage:defaultStorage})}>`。
  4. 删除 `apps/web/components/locale-sync.tsx` 与 `<LocaleSync />` 调用。
- 验收：F5 刷新 Web 页面无 FOUC；Desktop 启动后语言来自 storage。
- 前置：T4。

### Phase 2：字典编写（对应任务 #4）

> 每个 namespace 一个任务，先 en 后 zh-CN。结构：先写 `*.ts` 类型与英文，再补 zh-CN 翻译。

#### T7. 字典聚合入口
- 路径：`packages/core/i18n/locales/{en,zh-CN}/index.ts`
- 要点：聚合各 ns 为 `{ common, nav, auth, layout, issues, inbox, agents, settings, runtimes, editor, landing, errors }`；从 `index.ts` 导出 `resources = { en: {...}, 'zh-CN': {...} }`。
- 验收：types.ts 推断的 `Resources` 类型可用，`useT` 自动补全 namespace 与 key。
- 前置：T2。

#### T8. common namespace（en + zh-CN）
- 路径：`locales/{en,zh-CN}/common.ts`
- 要点：覆盖 `save / cancel / delete / confirm / loading / retry / yes / no / close / back / next / search / chat / projects / skills / autopilots / search / modals / pagination`。
- 验收：列出 ≥30 个 key，en 与 zh-CN 一一对应。
- 前置：T7。

#### T9. nav namespace
- 路径：`locales/{en,zh-CN}/nav.ts`
- 要点：用户菜单（profile / theme / language / logout）、LocaleSwitcher（label, switched toast）、ThemeSwitcher 标签（不重写主题切换器，只补语种 label）。
- 前置：T7。

#### T10. auth namespace
- 路径：`locales/{en,zh-CN}/auth.ts`
- 要点：login/signup/forgot/reset 全套 form labels、placeholders、errors（前端基本校验）；登录页 "Switch to" 文案；invite 接受/拒绝。
- 前置：T7。

#### T11. layout namespace
- 路径：`locales/{en,zh-CN}/layout.ts`
- 要点：dashboard 顶栏标题、面包屑、app-sidebar 各分区标题、page-header 操作按钮。
- 前置：T7。

#### T12. issues namespace
- 路径：`locales/{en,zh-CN}/issues.ts`
- 要点：board/list/detail/comments/labels；状态名（Backlog/Todo/In Progress/Done/Canceled，但状态名映射可能由 core 配置决定，注意 status 名称的 i18n 路径）；priority、assignee 文案、空态。
- 前置：T7。

#### T13. inbox namespace
- 路径：`locales/{en,zh-CN}/inbox.ts`
- 要点：分组标题、未读/已读、批量操作、空态、过滤器。
- 前置：T7。

#### T14. agents + runtimes namespace
- 路径：`locales/{en,zh-CN}/{agents,runtimes}.ts`
- 要点：agents 列表/详情/分配、runtime selector、本地 daemon 状态、cloud 实例。
- 前置：T7。

#### T15. settings namespace
- 路径：`locales/{en,zh-CN}/settings.ts`
- 要点：八个 tab：account / workspace / members / tokens / repositories / runtimes-tab / billing / advanced；每个 tab 下的字段、表单 placeholder、save/cancel、成功/失败 toast（错误若与 errors ns 冲突按 errors 走）。
- 前置：T7。

#### T16. editor + landing namespace
- 路径：`locales/{en,zh-CN}/{editor,landing}.ts`
- 要点：editor 工具栏、placeholder、上传提示；landing 全量从 `apps/web/features/landing/i18n/{en,zh}.ts` 搬迁。
- 前置：T7。

#### T17. errors namespace
- 路径：`locales/{en,zh-CN}/errors.ts`
- 要点：实现 F.3 表格列出的 20 个 code + `unknown`，键名按 `auth/issues/inbox/settings` 子节点划分。
- 验收：与 ERROR_CODE_TO_KEY (T5) 完全对齐，没有 dangling key。
- 前置：T7、T5。

### Phase 3：UI 切换器与各业务模块替换

#### T18. LocaleSwitcher 组件 + 接入两处导航
- 路径：`packages/views/common/locale-switcher.tsx`（新增）；`packages/views/layout/app-sidebar.tsx`（用户菜单第一行，PRD 5 节）；`apps/web/features/landing/components/{header,...}.tsx`（Header 右侧，Sign in 左邻）；`packages/views/auth/login-page.tsx`（PRD Q2 拍板：登录页加）。
- 要点：
  1. shadcn Dropdown，触发器 `<Globe icon /> + 'EN' | '中'`。
  2. 选项展示母语自称：`English` / `简体中文`。
  3. `onSelect` → `useSetLocale().setLocale(l)`，触发 toast。
  4. SSR-safe：在 server 渲染时取 `useTranslation()` 拿到 `t('nav.localeSwitcher.label')`，避免 mismatch。
  5. 在 LoginPage 顶部右侧加一个相同组件实例。
- 验收：三处都能切换；切换后表单输入不丢；Lighthouse 无 hydration warning。
- 前置：T6、T9。

#### T19. views/auth 替换硬编码
- 路径：`packages/views/auth/**/*.tsx`（2 tsx）
- 要点：login-page、signup-page 的所有 label、placeholder、按钮、toast 改 `useTranslation('auth')`。
- 验收：无字面量英文残留；切换语言全文同步。
- 前置：T10、T18。

#### T20. views/layout 替换
- 路径：`packages/views/layout/**/*.tsx`（5 tsx）
- 要点：dashboard-layout、app-sidebar、page-header、breadcrumb；用户菜单接入 LocaleSwitcher（T18 已新增）。
- 前置：T11。

#### T21. views/issues 替换
- 路径：`packages/views/issues/**/*.tsx`（27 tsx，最大块）
- 要点：board/list/detail；状态名做特殊处理（状态来自 core 配置 enum，i18n 通过 `t('issues.status.' + key)` 间接映射）；评论、标签、过滤器、批量操作、空态。
- 验收：board 三列空态文案、issue detail 整页中文；新建/编辑/删除 toast 全中文。
- 前置：T12。

#### T22. views/inbox 替换
- 路径：`packages/views/inbox/**/*.tsx`（3 tsx）
- 要点：inbox-page、inbox-list-item、inbox-detail-label；空态、过滤、批量。
- 前置：T13。

#### T23. views/agents + views/runtimes 替换
- 路径：`packages/views/agents/**/*.tsx`（12 tsx）+ `packages/views/runtimes/**/*.tsx`（13 tsx）
- 要点：agents 详情/分配、runtime 选择器、daemon 状态、cloud 实例配置。
- 前置：T14。

#### T24. views/settings 替换
- 路径：`packages/views/settings/**/*.tsx`（9 tsx）
- 要点：account-tab / workspace-tab / members-tab / tokens-tab / repositories-tab 等；toast 错误码统一走 `useErrorMessage()`。
- 前置：T15、T31。

#### T25. views/editor 替换
- 路径：`packages/views/editor/**/*.tsx`（13 tsx）
- 要点：toolbar、placeholder、上传提示。
- 前置：T16。

#### T26. views/workspace + views/invite + views/projects + views/skills + views/autopilots 替换
- 路径：`packages/views/{workspace,invite,projects,skills,autopilots}/**/*.tsx`（合计约 14 tsx）
- 要点：使用 `common.workspace.*` / `common.invite.*` 等子树。
- 前置：T8。

#### T27. views/chat + views/search + views/modals + views/navigation + views/my-issues + views/common 替换
- 路径：上述目录（合计约 22 tsx）
- 要点：通用 modal、shortcut 帮助、搜索面板、chat 面板。
- 前置：T8。

#### T28. apps/web 与 apps/desktop 中残留硬编码替换
- 路径：`apps/web/app/**/*.tsx`（页面壳）、`apps/desktop/src/renderer/src/**/*.tsx`（壳与 toast）
- 要点：扫描两个 app 中调 `toast.*` 的位置；DesktopShell、TabBar、UpdateNotification 等。
- 前置：T8、T9、T11。

### Phase 4：UI 库 props 化（对应任务 #7）

#### T29. packages/ui props 化通用组件
- 路径：见 H 节列表
- 要点：
  1. 给每个组件添加可选文案 props，默认值保持现有英文。
  2. 不引入 `useTranslation`。
  3. views 中每个使用点改为传入 `t('common.pagination.previous')` 等。
- 验收：`grep -rn '"Previous"\|"Next"\|"Toggle Sidebar"' packages/ui` 应只剩在默认 prop 值的字面量；ui 包仍 0 业务依赖。
- 前置：T8。

### Phase 5：Landing 迁移（对应任务 #8）

#### T30. Landing 全量改写为 react-i18next
- 路径：`apps/web/features/landing/**/*.tsx`、删除 `apps/web/features/landing/i18n/`、删除 `apps/web/components/locale-sync.tsx`
- 要点：
  1. 把 en/zh 字典内容复制并改名（zh → zh-CN）到 `packages/core/i18n/locales/{en,zh-CN}/landing.ts`（T16 已建空文件）。
  2. 全量替换 `useLocale()` 为 `useTranslation('landing')` + `t(...)`。
  3. Landing 顶部 LocaleSwitcher 改用 `@multica/core/i18n` 的 `useSetLocale`。
  4. 删除 `LocaleProvider` 包裹与对应 import；删除 `apps/web/features/landing/i18n/` 整个目录。
  5. 删除 `apps/web/components/locale-sync.tsx`，layout.tsx 中 `<LocaleSync />` 一并清理（在 T6 已删）。
- 验收：Landing 中英文切换正常；cookie 写入仍是 `multica-locale`，但值是 `'en' | 'zh-CN'`；老 cookie `'zh'` 因 `normalizeLocale` 仍能正确启动。
- 前置：T16、T18。

### Phase 6：Error Code 映射上线（对应任务 #9）

#### T31. 接入 useErrorMessage 到所有 toast.error 现场
- 路径：`packages/views/**/*.tsx` 调 `toast.error(...)` 的位置（约 60+ 处）
- 要点：
  1. 把 `toast.error(err instanceof Error ? err.message : '...')` 替换为 `toast.error(getErrorMessage(err, 'fallbackKey'))`。
  2. fallbackKey 取所属业务 ns 的具体 key（如 `errors.issues.moveFailed`），而非笼统的 unknown。
  3. **不**改 server 协议；前端兜底用现有 message。
- 验收：模拟 ApiError code='ERR_INVALID_CREDENTIALS' → toast 中文显示「邮箱或密码错误」；切英文同步切回。
- 前置：T5、T17。

---

## J. 风险与回归点

| # | 风险点 | 影响范围 | 规避策略 |
|---|---|---|---|
| R1 | layout.tsx 改 async + 调 `cookies()` 后整个 app 变 dynamic，丢 Router Cache，TTFB 上升 | 全 Web 路由 | 验收阶段实测对 LCP / TTFB 的影响；若不可接受，下个迭代切到 middleware 注入 `x-locale` header 模式（不在本期范围）。**本期接受 dynamic** 以满足 SSR 防 FOUC。 |
| R2 | i18n 实例在 Next.js 多 RSC 渲染并发请求中跨请求泄漏 | SSR 数据安全 | 用 `i18next.createInstance()`（**已设计**）而非全局 `i18next` 单例；Provider 内部 `useMemo`，每次 client mount 一份；server 不调 i18next 仅传 locale。 |
| R3 | hydration mismatch：server 用 'en'，client cookie 实际是 'zh-CN'（用户上次切了但 cookie 没设到 Path=/）| 闪烁 | 切换时严格写 `Path=/` 与 `SameSite=Lax`；server 与 client `<html lang>` 同源（同 cookie 同 normalize）。 |
| R4 | packages/views 替换大批量 import 引入 lint 错误 / 循环依赖 | 全量 build | 每个 ns 任务（T19-T28）独立 PR，逐目录 typecheck 通过；禁止从 ui 反向 import core/i18n。 |
| R5 | `t('issues.status.' + key)` 动态键导致类型推断失效 + 漏翻译 | issues / inbox 状态显示 | 给 `issues.status` 子树定义穷举枚举（与 core 的 status enum 对应），并写一个 `useStatusLabel(status)` hook 锁住映射；`t.exists` 兜底回退英文 key。 |
| R6 | Desktop 用户首次升级，老用户 storage 没有 `multica-locale`，首次启动一律英文，老中文用户 surprise | 桌面端 UX | `detectInitialLocale` 在 storage 为空时取 `navigator.language` 兜底（已设计）；同时在 settings 加 LocaleSwitcher（PRD P2）后续迭代再做。 |
| R7 | Landing 老 cookie 值是 `'zh'`（非 `'zh-CN'`），升级后 server 看到 `'zh'` 必须正确归一化 | Landing 用户首次访问 | T2 的 `normalizeLocale` 已覆盖；新增单元测试用 `'zh'` 作为输入断言输出 `'zh-CN'`。 |
| R8 | toast 在切换语种时**双发**（一次旧语种 + 一次新语种） | 用户感知 | setLocale 内只在 `await changeLanguage` 完成后**一次性** `t('nav.localeSwitcher.switched')`；不在 languageChanged 监听器里弹 toast。 |

### 回归测试要点（不在本任务范围，QA 任务 #10 落地）

- F5 刷新 5 个核心路由（/、/login、/{slug}、/{slug}/issues、/{slug}/settings/account）：无 FOUC、文案一致。
- 切换 EN ↔ 中文 5 次：toast 各显示一次、滚动/表单/Query 不丢。
- Desktop 重启：locale 持久。
- 浏览器禁用 cookie：fallback 到 navigator → 不崩溃。
- API 模拟 401（ERR_UNAUTHORIZED）：toast 显示当前语种"登录已过期"。

---

## 附：实施顺序总览（推荐排期）

```
T1 → T2 → T3 → T4 → T5
                   ↓
T7 ─→ T8 / T9 / T10 / T11 ... T17（11 个 ns 字典并行）
       ↓
T6（挂载 Provider，最早可在 T4+T7 之后）
       ↓
T18（LocaleSwitcher，需 T6 + T9）
       ↓
T19..T28（views 替换，可分目录并行；T24 需 T31）
T29（ui props 化，T8 之后即可）
T30（Landing 迁移，T16+T18）
T31（error code 接入，T5+T17）
       ↓
QA 回归（任务 #10）
```

> 总任务数：**31 个原子任务**（T1-T31）。
> 字典编写按 ns 拆 11 个任务（T7-T17）。
> packages/views 替换按子目录拆 10 个任务（T19-T28）。
> 满足主理人「25-35 个原子任务、字典与 views 都按 ns/子目录拆」的要求。
