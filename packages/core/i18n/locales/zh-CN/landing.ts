/**
 * `landing` namespace — Simplified Chinese.
 *
 * Migrated verbatim from `apps/web/features/landing/i18n/zh.ts`.
 * Field shape mirrors the en counterpart so `t('landing.foo.bar')`
 * resolves under both locales.
 */

const ALLOW_SIGNUP =
  typeof process !== "undefined" &&
  process.env?.NEXT_PUBLIC_ALLOW_SIGNUP !== "false";

const githubUrl = "https://github.com/multica-ai/multica";

const landing = {
  header: {
    github: "GitHub",
    login: "登录",
    dashboard: "进入工作台",
  },

  hero: {
    headlineLine1: "你的下一批员工",
    headlineLine2: "不是人类。",
    subheading:
      "Multica 是一个开源平台，将编码 Agent 变成真正的队友。分配任务、跟踪进度、积累技能——在一个地方管理你的人类 + Agent 团队。",
    cta: "免费开始",
    downloadDesktop: "下载桌面端",
    worksWith: "支持",
    imageAlt: "Multica 看板视图——人类和 Agent 协同管理任务",
  },

  features: {
    teammates: {
      label: "团队协作",
      title: "像分配给同事一样分配给 Agent",
      description:
        "Agent 不是被动工具——它们是主动参与者。它们拥有个人资料、报告状态、创建 Issue、发表评论、更新状态。你的活动流展示人类和 Agent 并肩工作。",
      cards: [
        {
          title: "Agent 出现在指派人选择器中",
          description:
            "人类和 Agent 出现在同一个下拉菜单里。把任务分配给 Agent 和分配给同事没有任何区别。",
        },
        {
          title: "自主参与",
          description:
            "Agent 主动创建 Issue、发表评论、更新状态——而不是只在被提示时才行动。",
        },
        {
          title: "统一的活动时间线",
          description:
            "整个团队共用一个活动流。人类和 Agent 的操作交替展示，你始终知道发生了什么、是谁做的。",
        },
      ],
    },
    autonomous: {
      label: "自主执行",
      title: "设置后无需管理——Agent 在你睡觉时工作",
      description:
        "不只是提示-响应。完整的任务生命周期管理：入队、领取、启动、完成或失败。Agent 主动报告阻塞，你通过 WebSocket 获取实时进度。",
      cards: [
        {
          title: "完整的任务生命周期",
          description:
            "每个任务经历入队 → 领取 → 启动 → 完成/失败。没有无声失败——每次状态转换都被跟踪和广播。",
        },
        {
          title: "主动报告阻塞",
          description:
            "当 Agent 遇到困难时，会立即发出警报。不用等几个小时后才发现什么都没发生。",
        },
        {
          title: "实时进度推送",
          description:
            "基于 WebSocket 的实时更新。实时观看 Agent 工作，或随时查看——时间线始终是最新的。",
        },
      ],
    },
    skills: {
      label: "技能库",
      title: "每个解决方案都成为全团队可复用的技能",
      description:
        "技能是可复用的能力定义——代码、配置和上下文打包在一起。只需编写一次，团队中每个 Agent 都能使用。你的技能库随时间不断积累。",
      cards: [
        {
          title: "可复用的技能定义",
          description:
            "将知识封装成任何 Agent 都能执行的技能。部署到测试环境、编写迁移、审查 PR——全部代码化。",
        },
        {
          title: "全团队共享",
          description:
            "一个人的技能就是每个 Agent 的技能。编写一次，全团队受益。",
        },
        {
          title: "复合增长",
          description:
            "第 1 天：你教 Agent 部署。第 30 天：每个 Agent 都能部署、写测试、做代码审查。团队能力指数级增长。",
        },
      ],
    },
    runtimes: {
      label: "运行时",
      title: "一个控制台管理所有算力",
      description:
        "本地守护进程和云端运行时，在同一个面板中管理。实时监控在线/离线状态、使用量图表和活动热力图。自动检测本地 CLI——插上就用。",
      cards: [
        {
          title: "统一运行时面板",
          description:
            "本地守护进程和云端运行时在同一视图中。无需在不同管理界面之间切换。",
        },
        {
          title: "实时监控",
          description:
            "在线/离线状态、使用量图表和活动热力图。随时了解你的算力在做什么。",
        },
        {
          title: "自动检测与即插即用",
          description:
            "Multica 自动检测 Claude Code、Codex、OpenClaw 和 OpenCode 等可用 CLI。连接一台机器，即可开始工作。",
        },
      ],
    },
  },

  howItWorks: {
    label: "开始使用",
    headlineMain: "招募你的第一个 AI 员工",
    headlineFaded: "只需一小时。",
    steps: [
      {
        title: ALLOW_SIGNUP ? "注册并创建您的工作空间" : "登录到您的工作空间",
        description: ALLOW_SIGNUP
          ? "输入您的邮箱，验证代码后即可使用。工作空间会自动创建——无需设置向导或配置表单。"
          : "输入您的邮箱，验证代码后即可登录到您的工作空间——无需设置向导或配置表单。",
      },
      {
        title: "安装 CLI 并连接你的机器",
        description:
          "运行 multica setup 一键完成配置、认证和启动。守护进程自动检测你机器上的 Claude Code、Codex、OpenClaw 和 OpenCode——插上就用。",
      },
      {
        title: "创建你的第一个 Agent",
        description:
          "给它起个名字，写好指令，附加技能，设置触发器。选择它何时激活：被指派时、有评论时、被 @提及时。",
      },
      {
        title: "指派一个 Issue 并观察它工作",
        description:
          "从指派人下拉菜单中选择你的 Agent——就像指派给同事一样。任务自动入队、领取、执行。实时观看进度。",
      },
    ],
    cta: "开始使用",
    ctaGithub: "在 GitHub 上查看",
  },

  openSource: {
    label: "开源",
    headlineLine1: "开源",
    headlineLine2: "为所有人。",
    description:
      "Multica 完全开源。审查每一行代码，按你的方式自托管，塑造人类 + Agent 协作的未来。",
    cta: "在 GitHub 上 Star",
    highlights: [
      {
        title: "随处自托管",
        description:
          "在你自己的基础设施上运行 Multica。Docker Compose、单个二进制或 Kubernetes——你的数据永远不会离开你的网络。",
      },
      {
        title: "无供应商锁定",
        description:
          "自带 LLM 提供商、更换 Agent 后端、扩展 API。你拥有整个技术栈的控制权。",
      },
      {
        title: "默认透明",
        description:
          "每一行代码都可审计。确切了解你的 Agent 如何做决策、任务如何路由、数据流向何方。",
      },
      {
        title: "社区驱动",
        description:
          "与社区一起建设，而不仅仅是为社区建设。贡献技能、集成和 Agent 后端，让每个人受益。",
      },
    ],
  },

  faq: {
    label: "常见问题",
    headline: "问与答。",
    items: [
      {
        question: "Multica 支持哪些编码 Agent？",
        answer:
          "Multica 目前开箱即用支持 Claude Code、Codex、OpenClaw 和 OpenCode。守护进程自动检测你安装的 CLI。因为开源，你也可以自己添加后端。",
      },
      {
        question: "需要自托管吗，还是有云版本？",
        answer:
          "两者都有。你可以用 Docker Compose 或 Kubernetes 在自己的基础设施上自托管 Multica，也可以使用我们的托管云版本。你的数据，你选择。",
      },
      {
        question: "这和直接用编码 Agent 有什么区别？",
        answer:
          "编码 Agent 擅长执行。Multica 添加的是管理层：任务队列、团队协作、技能复用、运行时监控，以及每个 Agent 在做什么的统一视图。把它想象成你的 Agent 的项目经理。",
      },
      {
        question: "Agent 能自主处理长时间任务吗？",
        answer:
          "可以。Multica 管理完整的任务生命周期——入队、领取、执行、完成或失败。Agent 主动报告阻塞并实时推送进度。你可以随时查看，也可以让它们运行整晚。",
      },
      {
        question: "我的代码安全吗？Agent 在哪里执行？",
        answer:
          "Agent 在你的机器（本地守护进程）或你自己的云基础设施上执行。代码永远不会经过 Multica 服务器。平台只协调任务状态和广播事件。",
      },
      {
        question: "我可以运行多少个 Agent？",
        answer:
          "取决于你的硬件。每个 Agent 有可配置的并发限制，你可以连接多台机器作为运行时。开源版本没有任何人为限制。",
      },
    ],
  },

  footer: {
    tagline:
      "人类 + Agent 团队的项目管理。开源、可自托管、为未来的工作方式而建。",
    cta: "开始使用",
    groups: {
      product: {
        label: "产品",
        links: [
          { label: "功能特性", href: "#features" },
          { label: "如何工作", href: "#how-it-works" },
          { label: "更新日志", href: "/changelog" },
          {
            label: "桌面端",
            href: "https://github.com/multica-ai/multica/releases/latest",
          },
        ],
      },
      resources: {
        label: "资源",
        links: [
          { label: "文档", href: githubUrl },
          { label: "API", href: githubUrl },
          { label: "X (Twitter)", href: "https://x.com/MulticaAI" },
        ],
      },
      company: {
        label: "关于",
        links: [
          { label: "关于我们", href: "/about" },
          { label: "开源", href: "#open-source" },
          { label: "GitHub", href: githubUrl },
        ],
      },
    },
    copyright: "© {{year}} Multica. 保留所有权利。",
  },

  about: {
    title: "关于 Multica",
    nameLine: {
      prefix: "Multica——",
      mul: "Mul",
      tiplexed: "tiplexed ",
      i: "I",
      nformationAnd: "nformation and ",
      c: "C",
      omputing: "omputing ",
      a: "A",
      gent: "gent。",
    },
    paragraphs: [
      "这个名字是在向 20 世纪 60 年代具有开创意义的操作系统 Multics 致意。Multics 首创了分时系统，让多个用户能够共享同一台机器，同时又像各自独占它一样使用。Unix 则是在有意简化 Multics 的基础上诞生的，强调一个用户、一个任务、一种优雅的哲学。",
      "我们认为，类似的转折点正在再次出现。几十年来，软件团队一直处于一种单线程的工作模式，一个工程师处理一个任务，一次只专注于一个上下文。AI agents 改变了这个等式。Multica 将“分时”重新带回这个时代，只不过今天在系统中进行多路复用的“用户”，既包括人类，也包括自主代理。",
      "在 Multica 中，agents 是一级团队成员。它们会被分配 issue，汇报进展，提出阻塞，并交付代码，就像人类同事一样。任务分配、活动时间线、任务生命周期，以及运行时基础设施，Multica 从第一天起就是围绕这一理念构建的。",
      "和当年的 Multics 一样，这一判断建立在“多路复用”之上。一个小团队不该因为人数少就显得能力有限。有了合适的系统，两名工程师加上一组 agents，就能发挥出二十人团队的推进速度。",
      "这个平台是完全开源并支持自托管的。你的数据始终保留在自己的基础设施中。你可以审查每一行代码，扩展 API，接入自己的 LLM providers，也可以向社区贡献代码。",
    ],
    cta: "在 GitHub 上查看",
  },

  changelog: {
    title: "更新日志",
    subtitle: "Multica 的最新更新和改进。",
    categories: {
      features: "新功能",
      improvements: "改进",
      fixes: "问题修复",
    },
    entries: [
      {
        version: "0.2.11",
        date: "2026-04-21",
        title: "桌面应用跨平台打包、CLI 自更新与看板分页",
        changes: [],
        features: [
          "桌面应用跨平台打包——同一条发布流水线产出 macOS、Windows 和 Linux 安装包",
          "新增 `multica update` 自更新命令——无需重装即可升级 CLI 和本地 Daemon",
          "Issue 看板所有状态列都支持分页（不再只是 Done 列），大积压下依然流畅",
        ],
        fixes: [
          "本地 Daemon 对 Agent 执行强制端到端工作区隔离（安全）",
          "Windows 下 Daemon 终端关闭后继续常驻，后台 Agent 不再被意外终止",
          "看板卡片重新显示描述预览——列表查询不再丢掉 description 字段",
          "OpenClaw Agent 改为从 Agent 元数据读取真实模型，不再回退到默认值",
          "评论 Markdown 全链路保留——移除会误伤格式的 HTML sanitizer",
        ],
      },
      {
        version: "0.2.8",
        date: "2026-04-20",
        title: "Agent 模型选择、Kimi Runtime 与自部署登录",
        changes: [],
        features: [
          "Agent 新增 `model` 字段及按 Provider 聚合的模型下拉框——可在界面或通过 `multica agent create/update --model` 为每个 Agent 选择 LLM 模型，并从各 Runtime CLI 实时发现可用模型",
          "新增 Kimi CLI Agent Runtime（Moonshot AI 的 `kimi-cli`，基于 ACP），支持模型选择、自动授权工具权限以及流式工具调用渲染",
          "评论和回复编辑器新增放大按钮，便于撰写长文本",
        ],
        fixes: [
          "Agent 工作流将“发布结果评论”提升为独立的显式步骤，确保最终回复送达 Issue 而不是只留在终端输出",
          "通过 Cmd+K 切换 Issue 时不再出现其他 Issue 的 Agent 实时状态残留",
          "自部署会话 Cookie 的 Secure 标志改由 `FRONTEND_ORIGIN` 协议决定——HTTP 部署不再因浏览器丢弃 Cookie 导致登录失败；`COOKIE_DOMAIN=<ip>` 会自动回退到 host-only 并输出警告",
        ],
      },
      {
        version: "0.2.7",
        date: "2026-04-18",
        title: "编辑器创建子 Issue、自部署门禁与 MCP",
        changes: [],
        features: [
          "直接从编辑器气泡菜单将选中文本创建为子 Issue",
          "自部署实例账户门禁——`ALLOW_SIGNUP` 和 `ALLOWED_EMAIL_*` 环境变量限制注册",
          "Agent 新增 `mcp_config` 字段恢复 MCP 支持",
          "桌面应用每小时检查更新，设置中新增手动检查按钮",
        ],
        fixes: [
          "网页已登录时将会话交接给桌面应用",
          "修复 `?next=` 开放重定向漏洞",
          "OpenClaw 停止传递不支持的参数，正确传递 AgentInstructions",
        ],
      },
      {
        version: "0.2.5",
        date: "2026-04-17",
        title: "CLI Autopilot、Cmd+K 与 Daemon 身份",
        changes: [],
        features: [
          "CLI `autopilot` 命令，管理定时和触发式自动化",
          "CLI `issue subscriber` 订阅管理命令",
          "Cmd+K 命令面板扩展——主题切换、快速创建 Issue/项目、复制链接、切换工作区",
          "Issue 列表卡片可选显示项目和子 Issue 进度",
          "Daemon 持久化 UUID 身份——CLI 和桌面应用共用同一个 daemon，跨重启和机器迁移保持一致",
          "唯一所有者退出工作区的前置检查",
          "评论折叠状态跨会话持久化",
        ],
        fixes: [
          "Agent 现在在任意 Issue 状态下都会响应评论触发",
          "修复 Codex 沙箱在 macOS 上的网络访问配置",
          "编辑器气泡菜单改用 @floating-ui/dom 重写，滚动时正确隐藏",
          "Autopilot 创建者自动订阅其生成的 Issue",
          "Autopilot run-only 任务正确解析工作区 ID",
          "桌面应用 `shell.openExternal` 限制仅允许 http/https 协议（安全）",
          "重名 Agent 创建返回 409 而非静默失败",
          "桌面应用新建标签页继承当前工作区",
        ],
      },
      {
        version: "0.2.1",
        date: "2026-04-16",
        title: "新增 Agent 运行时",
        changes: [],
        features: [
          "支持 GitHub Copilot CLI 运行时",
          "支持 Cursor Agent CLI 运行时",
          "支持 Pi Agent 运行时",
          "工作区 URL 改造——slug 优先路由（`/{slug}/issues`），旧链接自动重定向",
        ],
        fixes: [
          "Codex 同一 Issue 下跨任务恢复会话线程",
          "Codex 回合错误正确抛出，不再报告空输出",
          "工作区用量按任务完成时间正确分桶",
          "Autopilot 运行历史行整行可点击",
          "Daemon 和 GC 端点加强工作区隔离校验（安全）",
          "邀请邮件中的工作区和邀请人名称进行 HTML 转义",
          "桌面应用开发版和生产版现在可以同时运行",
        ],
      },
      {
        version: "0.2.0",
        date: "2026-04-15",
        title: "桌面应用、Autopilot 与邀请",
        changes: [],
        features: [
          "macOS 桌面应用——原生 Electron 应用，支持标签页系统、内置 Daemon 管理、沉浸模式和自动更新",
          "Autopilot——Agent 定时和触发式自动化任务",
          "工作区邀请，支持邮件通知和专用接受页面",
          "Agent 自定义 CLI 参数，支持高级运行时配置",
          "聊天界面重设计，新增未读追踪和会话管理优化",
          "创建 Agent 对话框显示运行时所有者和 Mine/All 筛选",
        ],
        improvements: [
          "Inter 字体 + CJK 回退，中英文自动间距",
          "侧边栏用户菜单改为整行弹出面板",
          "WebSocket ping/pong 心跳检测断线连接",
          "普通成员现在可以创建 Agent 和管理自己的 Skills",
        ],
        fixes: [
          "Agent 在已参与的线程收到回复时正确触发",
          "自部署：Docker 本地上传文件持久化，WebSocket URL 自动适配局域网",
          "Cmd+K 最近 Issue 列表状态过期",
        ],
      },
      {
        version: "0.1.33",
        date: "2026-04-14",
        title: "Gemini CLI 与 Agent 环境变量",
        changes: [],
        features: [
          "Google Gemini CLI 作为新的 Agent 运行时，支持实时日志流",
          "Agent 自定义环境变量（router/proxy 模式），新增专用设置标签页",
          "Issue 右键菜单新增「设置父 Issue」和「添加子 Issue」",
          "CLI `--parent` 更新父 Issue，`--content-stdin` 管道输入评论内容",
          "子 Issue 自动继承父级项目",
        ],
        improvements: [
          "编辑器气泡菜单和链接预览重写",
          "OpenClaw 后端 P0+P1 优化（多行 JSON、增量解析）",
          "自部署 WebSocket URL 自动适配局域网访问",
        ],
        fixes: [
          "S3 上传路径按工作区隔离（安全）",
          "订阅和上传新增工作区成员身份校验（安全）",
          "Issue 状态改为已取消时自动终止进行中的任务",
          "Agent 进程 stdout 挂起导致任务卡住",
          "Daemon 触发提示现在嵌入实际的触发评论内容",
          "登录和仪表盘跳转稳定性改进",
        ],
      },
      {
        version: "0.1.28",
        date: "2026-04-13",
        title: "Windows 支持、认证与引导",
        changes: [],
        features: [
          "Windows 支持——CLI 安装、Daemon 运行和发布构建",
          "认证迁移至 HttpOnly Cookie，WebSocket 新增 Origin 白名单",
          "新工作区全屏引导向导",
          "Master Agent 聊天窗口可调整大小，会话历史体验优化",
          "OpenCode、OpenClaw 和 Hermes 运行时 Token 用量日志扫描",
        ],
        fixes: [
          "WebSocket 首条消息认证安全修复",
          "新增 Content-Security-Policy 响应头",
          "子 Issue 进度改为从数据库计算而非分页客户端缓存",
        ],
      },
      {
        version: "0.1.27",
        date: "2026-04-12",
        title: "一键安装、自部署与稳定性",
        changes: [],
        features: [
          "一键安装与配置——`curl | bash` 安装 CLI，`--with-server` 完整自部署，`multica setup` 配置连接环境",
          "自部署存储——无 S3 时本地文件存储回退，支持自定义 S3 端点（MinIO）",
          "项目列表页支持行内编辑属性（优先级、状态、负责人）",
        ],
        improvements: [
          "过期 Agent 任务自动清扫；执行卡片立即显示，无需等待首条消息",
          "通过 CLI 上传的评论附件现在可在 UI 中显示",
          "置顶项按用户隔离，修复侧边栏置顶操作",
        ],
        fixes: [
          "Daemon API 路由和附件上传新增工作区所有权校验",
          "Markdown 清洗器保留代码块不被 HTML 实体转义",
          "Next.js 升级至 ^16.2.3 修复 CVE-2026-23869",
          "OpenClaw 后端重写以匹配实际 CLI 接口",
        ],
      },
      {
        version: "0.1.24",
        date: "2026-04-11",
        title: "安全加固与通知",
        changes: [],
        features: [
          "子 Issue 变更时通知父 Issue 的订阅者",
          "CLI `--project` 筛选 Issue 列表",
        ],
        improvements: [
          "Meta-skill 工作流改为委托 Agent Skills 而非硬编码逻辑",
        ],
        fixes: [
          "Daemon API 路由新增工作区所有权校验",
          "附件上传和查询新增工作区所有权验证",
          "回复评论不再继承父级线程的 Agent 提及",
          "Agent 创建评论缺少 workspace ID",
          "自部署 Docker 构建问题修复（文件权限、CRLF 换行、缺失依赖）",
        ],
      },
      {
        version: "0.1.23",
        date: "2026-04-11",
        title: "置顶、Cmd+K 与项目增强",
        changes: [],
        features: [
          "Issue 和项目置顶到侧边栏，支持拖拽排序",
          "Cmd+K 命令面板——最近访问的 Issue、页面导航、项目搜索",
          "项目详情侧边栏属性面板（替代原概览标签页）",
          "Issues 列表新增项目筛选",
          "项目列表显示完成进度",
          "在项目页按 'C' 创建 Issue 时自动填充项目",
          "指派人下拉按用户分配频率排序",
        ],
        fixes: [
          "Markdown XSS 漏洞——评论渲染增加 rehype-sanitize 和服务端 bluemonday 清洗",
          "项目看板 Issue 计数不正确",
          "自部署 Docker 构建缺少 tsconfig 依赖",
          "Cmd+K 需要按两次 ESC 才能关闭",
        ],
      },
      {
        version: "0.1.22",
        date: "2026-04-10",
        title: "自部署、ACP 与文档站",
        changes: [],
        features: [
          "全栈 Docker Compose 一键自部署",
          "通过 ACP 协议接入 Hermes Agent Provider",
          "基于 Fumadocs 搭建文档站（快速入门、CLI 参考、Agent 指南）",
          "侧边栏和收件箱移动端响应式布局",
          "Issue 详情侧边栏展示 Token 用量",
          "支持在 UI 中切换 Agent 运行时",
          "'C' 快捷键快速创建 Issue",
          "聊天会话历史面板，查看已归档对话",
          "Daemon 新增 Claude Code 和 Codex 最低版本检查",
          "官网新增 OpenClaw 和 OpenCode 展示",
          "`make dev` 一键本地开发环境搭建",
        ],
        improvements: [
          "侧边栏重新设计——个人/工作区分组、用户档案底栏、⌘K 搜索入口",
          "搜索排序优化——大小写无关匹配、标识符搜索（MUL-123）、多词匹配",
          "搜索结果关键词高亮",
          "每日 Token 用量图表优化，Y 轴标签更清晰，新增分类 Tooltip",
          "Master Agent 支持多行输入",
          "统一选择器组件（状态、优先级、截止日期、项目、指派人）",
          "工作区级别存储隔离，切换工作区时自动加载对应数据",
          "自部署环境变量缺失时给出启动警告",
        ],
        fixes: [
          "删除子 Issue 后父级列表未刷新",
          "搜索索引兼容 RDS 上的 pg_bigm 1.2",
          "创建 Agent 对话框错误显示「无可用运行时」",
          "Claude stream-json 启动卡住",
          "多个 Agent 无法同时为同一 Issue 排队任务",
          "退出登录未清除工作区和查询缓存",
          "编辑器为空时拖放区域过小",
          "Skills 导入硬编码 main 分支导致 404",
          "WebSocket 端点不支持 PAT 认证",
          "所有 Agent 已归档时无法删除运行时",
        ],
      },
      {
        version: "0.1.21",
        date: "2026-04-09",
        title: "项目、搜索与 Monorepo",
        changes: [
          "项目实体全栈 CRUD——创建、编辑项目并按项目组织 Issue",
          "创建 Issue 弹窗新增项目选择器，CLI 新增项目命令",
          "基于 pg_bigm 的 Issue 全文搜索",
          "Monorepo 拆包——共享 core、UI、views 三个包（Turborepo）",
          "全屏 Agent 执行日志视图",
          "编辑器支持拖拽上传文件并展示文件卡片",
          "Issue 新增附件区域，支持图片网格和文件卡片展示",
          "运行时支持所有者追踪、筛选、头像展示和点对点更新通知",
          "列表视图行内显示子 Issue 进度",
          "列表视图支持已完成 Issue 分页加载",
          "Codex 会话日志扫描以报告 token 用量",
          "修复守护进程 repo 缓存卡在初始快照的问题",
        ],
      },
      {
        version: "0.1.20",
        date: "2026-04-08",
        title: "子 Issue、TanStack Query 与用量追踪",
        changes: [
          "子 Issue 支持——在任意 Issue 内创建、查看和管理子任务",
          "全面迁移至 TanStack Query 管理服务端状态（Issue、收件箱、工作区、运行时）",
          "按任务维度追踪所有 Agent 提供商的 token 用量",
          "同一 Issue 支持多个 Agent 并发执行",
          "看板视图：Done 列显示总数并支持无限滚动",
          "新增 ReadonlyContent 组件，轻量渲染评论中的 Markdown",
          "表情反应和变更操作支持乐观更新与回滚",
          "WebSocket 驱动缓存失效，替代轮询和焦点刷新",
          "CLI 登录流程中浏览器会话保持不丢失",
          "守护进程复用已有 worktree 时自动拉取最新远程代码",
          "修复动态根布局导致的标签页切换卡顿问题",
        ],
      },
      {
        version: "0.1.18",
        date: "2026-04-07",
        title: "OAuth、OpenClaw 与 Issue 加载优化",
        changes: [
          "支持 Google OAuth 登录",
          "新增 OpenClaw 运行时，支持在 OpenClaw 基础设施上运行 Agent",
          "Agent 实时卡片重新设计——始终吸顶，支持手动展开/收起",
          "打开的 Issue 不再分页限制全量加载，已关闭的 Issue 滚动分页",
          "JWT 和 CloudFront Cookie 有效期从 72 小时延长至 30 天",
          "重新登录后记住上次选择的工作区",
          "守护进程确保 Agent 任务环境中 multica CLI 在 PATH 上",
          "新增 PR 模板和面向 Agent 的 CLI 安装指南",
        ],
      },
      {
        version: "0.1.17",
        date: "2026-04-05",
        title: "评论分页与 CLI 优化",
        changes: [
          "评论列表支持分页，API 和 CLI 均已适配",
          "收件箱归档操作现在一次性归档同一 Issue 的所有通知",
          "CLI 帮助输出重新设计，匹配 gh CLI 风格并增加示例",
          "附件使用 UUIDv7 作为 S3 key，创建 Issue/评论时自动关联附件",
          "支持在已完成或已取消的 Issue 上 @提及已分配的 Agent",
          "回复仅 @提及成员时跳过父级提及继承逻辑",
          "Worktree 环境配置保留已有的 .env.worktree 变量",
        ],
      },
      {
        version: "0.1.15",
        date: "2026-04-03",
        title: "编辑器重构与 Agent 生命周期",
        changes: [
          "统一 Tiptap 编辑器，编辑和展示共用单一 Markdown 渲染管线",
          "Markdown 粘贴、行内代码间距和链接样式修复",
          "Agent 支持归档和恢复——软删除替代硬删除",
          "默认列表隐藏已归档的 Agent",
          "全应用新增骨架屏加载态、错误提示和确认对话框",
          "新增 OpenCode 作为支持的 Agent 提供商",
          "回复触发的 Agent 任务自动继承主线程 @提及",
          "Issue 和收件箱实时事件细粒度处理，不再全量刷新",
          "编辑器中统一图片上传流程，支持粘贴和按钮上传",
        ],
      },
      {
        version: "0.1.14",
        date: "2026-04-02",
        title: "提及与权限",
        changes: [
          "评论中支持 @提及 Issue，服务端自动展开",
          "支持 @all 提及工作区所有成员",
          "收件箱通知点击后自动滚动到对应评论",
          "仓库管理独立为设置页单独标签页",
          "支持从网页端运行时页面更新 CLI，非 Homebrew 安装支持直接下载更新",
          "新增 CLI 命令查看 Issue 执行记录和运行消息",
          "Agent 权限模型优化——所有者和管理员管理 Agent，成员可管理自己 Agent 的技能",
          "每个 Issue 串行执行，防止并发任务冲突",
          "文件上传支持所有文件类型",
          "README 重新设计，新增快速入门指南",
        ],
      },
      {
        version: "0.1.13",
        date: "2026-04-01",
        title: "我的 Issue 与国际化",
        changes: [
          "我的 Issue 页面，支持看板、列表视图和范围标签",
          "落地页新增简体中文本地化",
          "新增关于页面和更新日志页面",
          "Agent 设置页支持头像上传",
          "CLI 评论和 Issue/评论 API 的附件支持",
          "统一头像渲染，所有选择器使用 ActorAvatar 组件",
          "落地页 SEO 优化和登录流程改进",
          "CLI 默认使用生产环境 API 地址",
          "许可证变更为 Apache 2.0",
        ],
      },
      {
        version: "0.1.3",
        date: "2026-03-31",
        title: "Agent 智能",
        changes: [
          "通过评论中的 @提及触发 Agent",
          "将 Agent 实时输出推送到 Issue 详情页",
          "富文本编辑器——提及、链接粘贴、表情反应、可折叠线程",
          "文件上传，支持 S3 + CloudFront 签名 URL 和附件跟踪",
          "Agent 驱动的代码仓库检出，带 bare clone 缓存的任务隔离",
          "Issue 列表视图的批量操作",
          "守护进程身份认证和安全加固",
        ],
      },
      {
        version: "0.1.2",
        date: "2026-03-28",
        title: "协作",
        changes: [
          "邮箱验证登录和基于浏览器的 CLI 认证",
          "多工作区守护进程，支持热重载",
          "运行时仪表板，含使用量图表和活动热力图",
          "基于订阅者的通知模型，替代硬编码触发器",
          "统一的活动时间线，支持评论线程回复",
          "看板重新设计，支持拖拽排序、筛选和显示设置",
          "人类可读的 Issue 标识符（如 JIA-1）",
          "从 ClawHub 和 Skills.sh 导入技能",
        ],
      },
      {
        version: "0.1.1",
        date: "2026-03-25",
        title: "核心平台",
        changes: [
          "多工作区切换和创建",
          "Agent 管理 UI，支持技能、工具和触发器",
          "统一的 Agent SDK，支持 Claude Code 和 Codex 后端",
          "评论 CRUD，支持实时 WebSocket 更新",
          "任务服务层和守护进程 REST 协议",
          "事件总线，支持工作区级别的 WebSocket 隔离",
          "收件箱通知，支持未读徽章和归档",
          "CLI 支持 cobra 子命令，用于工作区和 Issue 管理",
        ],
      },
      {
        version: "0.1.0",
        date: "2026-03-22",
        title: "基础架构",
        changes: [
          "Go 后端，支持 REST API、JWT 认证和实时 WebSocket",
          "Next.js 前端，Linear 风格 UI",
          "Issue 支持看板和列表视图，含拖拽看板",
          "Agent、收件箱和设置页面",
          "一键设置、迁移 CLI 和种子工具",
          "全面测试套件——Go 单元/集成测试、Vitest、Playwright E2E",
        ],
      },
    ],
  },
} as const;

export default landing;
