# Multica 中英文切换 PRD

- **项目**: multica_i18n
- **作者**: 产品经理 许清楚（Alice）
- **主理人**: 齐活林
- **语言**: 中文（与原始需求一致）
- **技术栈**: Next.js App Router + Electron，react-i18next，packages/views（业务）+ packages/ui（原子）+ packages/core（headless）
- **版本**: v1.0（简要 PRD）

---

## 1. 原始需求

为 Multica（开源 Project Management for Human + Agent Teams 平台）补齐完整的中英文切换能力：当前仅 Landing 营销页（apps/web/features/landing）有自研的语言切换；登录后的工作台（issues / inbox / agents / settings 等）全部硬编码英文，需要统一接入 react-i18next，覆盖 Landing + 应用主体，Web 与 Desktop 双端均可用，后端不做 i18n、由前端按 error code 映射。

---

## 2. 产品目标

1. **降低非英文用户的使用门槛**：让中文用户能在 Landing、注册登录、工作台全流程使用母语，提升留存与转化。
2. **统一国际化基础设施**：用 react-i18next 替换 Landing 自研方案，未来扩展第三语种 / 更多文案时只改字典不改组件。
3. **跨端一致体验**：Web 与 Desktop 两端的语言偏好可独立或一致地持久化，刷新、跳页、重启后均不丢失。

**目标用户**：

- 中文母语开发者 / PM / 团队负责人（核心）
- 英文母语用户（保持现有体验，不能因为加 i18n 而劣化）
- 使用 Desktop 客户端的离线 / 弱网用户

---

## 3. 用户故事

| # | 故事 |
|---|---|
| US-1 | As a 首次访问 Landing 的中文访客, I want to 在 Header 看到语言切换器并切到中文, so that 我能用母语理解产品价值并决定是否注册。 |
| US-2 | As a 已登录的中文用户, I want to 在工作台顶部导航 / 用户菜单里随时切到中文, so that 我能用母语处理 issues / inbox / agents 等日常工作。 |
| US-3 | As a 在 Web 上选过中文的用户, I want to 关闭浏览器、第二天重新打开仍是中文, so that 我不必每次重新设置。 |
| US-4 | As a 在 Web 已登录并选过中文的用户, I want to 切到任意页面（issues → settings → inbox）刷新后仍是中文, so that 体验一致、无闪烁回退英文。 |
| US-5 | As a 同时使用 Web 与 Desktop 的用户, I want to 桌面端拥有独立的语言偏好（默认跟随系统），不被 Web 端覆盖, so that 两套环境互不干扰。 |
| US-6 | As a 中文用户, I want to 登录失败 / API 报错时看到中文错误提示（如"邮箱或密码错误"而非 `INVALID_CREDENTIALS`）, so that 我能立即理解问题。 |

---

## 4. 需求池（P0 / P1 / P2）

### P0（必须，首版上线）

1. 引入 react-i18next + i18next + i18next-browser-languagedetector 作为统一 i18n 内核。
2. 在 apps/web 根布局（App Router）注入 I18nProvider，SSR/CSR 均可正确读取当前 locale。
3. 在 apps/desktop（Electron）注入相同的 I18nProvider，仅持久化层使用 localStorage 而非 cookie。
4. 提供两份完整字典：`en`（英文，基线）+ `zh-CN`（简体中文），按 namespace 拆分（common / nav / issues / inbox / agents / settings / auth / landing / errors）。
5. packages/views 中所有硬编码英文文案替换为 `t('namespace.key')`。
6. packages/ui 中含文案的通用组件（Empty / Confirm / Pagination 等）通过 props 接收文案或读取 i18n。
7. 在工作台顶部导航的用户菜单中加入 LocaleSwitcher；Landing Header 右侧加入相同组件。
8. 默认语言策略：`cookie(multica-locale) > localStorage > navigator Accept-Language > 'en'`，命中中文族（zh / zh-CN / zh-TW / zh-HK）一律映射为 `zh-CN`。
9. 持久化：Web 端写入 cookie `multica-locale`，`max-age=31536000`（1 年），`Path=/`，`SameSite=Lax`；Desktop 端写入 localStorage key `multica-locale`。
10. 切换语言时同步更新 `document.documentElement.lang`（`en` / `zh-CN`）。
11. Landing 现有自研 i18n 迁移到 react-i18next，对外行为不变（同样的 query/锚点继续可用）。
12. API error code → 文案的前端映射表（errors namespace），未映射的 code 回退到 `errors.unknown` + 控制台 warn。

### P1（应有，首版尽量带）

1. LocaleSwitcher 切换时弹 toast：`已切换到 中文` / `Switched to English`，1.5s 自动消失。
2. SSR 阶段读取 cookie，避免首屏闪烁（FOUC：英文 → 中文）。
3. 翻译缺失（missing key）时 dev 环境控制台 warn，prod 环境静默回退到 en，不显示 raw key。
4. 提供 lint / CI 脚本扫描 packages/views 中残留的中英文硬编码字面量，PR 阻断。

### P2（锦上添花）

1. 用户菜单显示当前语言名（"中文" / "English"）作为 affordance。
2. Settings → Preferences 增加"语言"项，与顶部切换器同步。
3. 字典文件支持 hot reload（开发期）。

---

## 5. UI 切换器交互规范

### 形态

- **Dropdown**（不用 Toggle）。理由：未来可能扩展更多语言（虽然本期非目标），Dropdown 改动成本最低；Toggle 在 2 种语言时虽更轻量但不可扩展。
- 触发器样式：图标 `🌐 / Globe icon` + 当前语言短码（`EN` / `中`），点击展开下拉。
- 默认呈现：按"默认语言策略"命中结果，**不强制 EN**。

### 位置

- **工作台**：顶部导航右侧用户头像菜单的**第一行**（在 `Profile` 之上，与 `Theme` 同区块）。理由：和"主题切换"是同类偏好设置，放一起符合心智模型。
- **Landing**：Header 右侧，位于 `Sign in` 按钮**左边相邻位置**。
- **登录 / 注册页**：暂不放（见"待确认问题"），登录前依赖 Landing Header 的切换。

### 文案

- 选项使用**母语自称**：`English` / `简体中文`（不用 `EN / 中文` 也不用 `English / Chinese`）。
- 触发器短码：`EN` / `中`（节省导航宽度）。

### 切换反馈

- **立即生效**：无需刷新，所有可见文案与 `<html lang>` 同步切换。
- **Toast 提示**（P1）：右下角 1.5s toast，文案 `已切换到 中文` / `Switched to English`。
- 切换时**不跳转路由**、不丢失当前页面状态（表单输入、滚动位置保持）。

---

## 6. 默认语言策略

优先级：`cookie(multica-locale) > localStorage(multica-locale, desktop only) > navigator.languages / Accept-Language > 'en'`。

- **是否合理**：合理。Web 端 cookie 优先保证 SSR 与 CSR 一致；Desktop 端只有 localStorage，无 cookie 链路。
- **首次访问弹窗询问**：**不做**。理由：
  1. 已通过 `Accept-Language` 自动命中，体验已经足够好；
  2. 多一层弹窗增加 Landing 跳出率，与"降低门槛"目标冲突；
  3. 用户随时可在 Header 切换。
- 中文族（zh / zh-CN / zh-TW / zh-HK / zh-SG）一律映射为 `zh-CN`（本期不做繁体）。

---

## 7. 持久化策略

| 端 | 存储介质 | Key | 过期 | 备注 |
|---|---|---|---|---|
| Web | Cookie | `multica-locale` | `max-age=31536000`（1 年） | `Path=/`, `SameSite=Lax`，非 HttpOnly（前端要读） |
| Desktop (Electron) | `localStorage` | `multica-locale` | 永久（直到清空） | 不依赖 cookie，避免与 Web 串联 |

- 切换语言时**同时**写入 cookie / localStorage 与内存中的 i18next instance。
- 退出登录**不**清除 locale（语言偏好属于设备偏好而非账号偏好）。

---

## 8. HTML `lang` 属性同步

- 初始：服务端在根布局根据 cookie 设定 `<html lang="en">` 或 `<html lang="zh-CN">`，避免 SSR/CSR 不一致警告。
- 切换：客户端 `i18n.on('languageChanged', lng => document.documentElement.lang = lng)`。
- Desktop：同样在 `languageChanged` 事件中同步。

---

## 9. 边界与非目标

**本期不做**（明确范围，避免 scope creep）：

1. ❌ 日期 / 数字 / 货币的本地化格式化（不引入 dayjs locale / Intl.NumberFormat 包装层）。
2. ❌ RTL（阿拉伯语 / 希伯来语等）布局支持。
3. ❌ 繁体中文（zh-TW / zh-HK）独立字典。
4. ❌ 后端接口的 `Accept-Language` i18n（后端只返回稳定的 error code 与英文 message）。
5. ❌ 邮件 / 通知 / 导出文件的多语言（仍为英文）。
6. ❌ 用户生成内容（issue 标题 / 评论）的机器翻译。
7. ❌ Agent 输出内容的强制翻译（Agent 用什么语言输出由用户 prompt 决定）。
8. ❌ 第三种及以上语言（架构上预留，但本期只交付 en + zh-CN）。
9. ❌ 帮助文档 / 博客 / Changelog 的翻译。

---

## 10. 待确认问题（Open Questions）

| # | 问题 | 影响 | 建议默认 |
|---|---|---|---|
| Q1 | API error code 映射表的初始范围是哪些？是否有现成的 error code 清单？ | P0 需求 12 的工作量与覆盖率 | 先覆盖 auth / issues / inbox / settings 四个模块的 ~20 个高频 code，未映射的回退 `errors.unknown` |
| Q2 | 登录页 / 注册页是否需要 LocaleSwitcher？ | UX 一致性 | 建议**加上**（顶部右侧），否则用户从 Landing 切到中文后进入登录页会重新看到英文按钮，体验割裂 |
| Q3 | Desktop 是否需要"跟随系统语言"作为独立选项（而非首启时取一次）？ | Settings 的复杂度 | 本期不做，首启取 `app.getLocale()` 即可，后续在 Settings 增加单选 |
| Q4 | packages/ui 的通用组件是否允许直接 `useTranslation`？还是必须保持 headless / 由调用方传文案？ | 架构边界 | 建议 ui 保持 headless（仅占位 props），i18n 调用集中在 views，避免 ui 反向依赖 i18n 实例 |
| Q5 | Landing 已有 query 参数（如 `?lang=zh`）是否要继续兼容？ | 迁移兼容性 | 建议兼容：检测到 query 时写入 cookie 并去掉 query，只保留一次性效果 |
| Q6 | 是否需要在 PR / CI 中加翻译完整性校验（en 与 zh-CN key 一一对应）？ | 工程基建 | 建议加，作为 P1 的 lint 脚本一部分 |
| Q7 | 字典文件放仓库内还是单独包？（`packages/i18n` vs `apps/web/locales`） | 复用性 | 建议 `packages/i18n` 独立包，Web 与 Desktop 共用 |

---

## 11. 验收标准（摘要）

- ✅ 在 Landing 切换到中文 → 跳转到登录页 → 登录后工作台 → 全程中文，无英文残留（不含数据本身）。
- ✅ 关闭浏览器重开，语言保持。
- ✅ Web 与 Desktop 的语言偏好互不影响。
- ✅ 任意页面 F5 刷新，无英文 → 中文闪烁。
- ✅ 触发任一 P0 范围内的 API 错误，错误信息以当前语言显示。
- ✅ `<html lang>` 与 i18n 当前语言一致。

---

> 交付：本 PRD 完成后，由 Bob（架构师）基于此输出技术方案与任务分解。
