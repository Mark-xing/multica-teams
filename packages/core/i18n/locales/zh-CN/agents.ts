/**
 * `agents` namespace — Simplified Chinese.
 * Agent 列表 / 创建 / 详情 / 各 Tab。Agent 保留英文。
 */

const agents = {
  page: {
    title: "Agent",
    selectAgent: "选择一个 Agent 查看详情",
  },

  list: {
    emptyActive: "尚无 Agent",
    emptyArchived: "无已归档 Agent",
    emptyAllArchived: "暂无活跃 Agent",
    showActive: "显示活跃 Agent",
    showArchived: "显示已归档 Agent",
    createAgent: "创建 Agent",
    archivedBadge: "已归档",
  },

  status: {
    idle: "空闲",
    working: "运行中",
    blocked: "阻塞",
    error: "错误",
    offline: "离线",
  },

  taskStatus: {
    queued: "排队中",
    dispatched: "已派发",
    running: "运行中",
    completed: "已完成",
    failed: "失败",
    cancelled: "已取消",
  },

  create: {
    title: "创建 Agent",
    description: "为工作区新建一个 AI Agent。",
    nameLabel: "名称",
    namePlaceholder: "例如：Deep Research Agent",
    descriptionLabel: "描述",
    descriptionPlaceholder: "这个 Agent 用于做什么？",
    visibilityLabel: "可见性",
    visibilityWorkspace: "工作区",
    visibilityWorkspaceHint: "所有成员可指派",
    visibilityPrivate: "私有",
    visibilityPrivateHint: "仅你本人可指派",
    runtimeLabel: "运行时",
    runtimeLoading: "正在加载运行时…",
    runtimeNone: "无可用运行时",
    runtimeRequired: "请先注册一个运行时再创建 Agent",
    runtimeSelectFirst: "请先选择运行时",
    runtimeFilterMine: "我的",
    runtimeFilterAll: "全部",
    runtimeCloudBadge: "云端",
    submit: "创建",
    submitting: "创建中…",
    cancel: "取消",
    createFailed: "无法创建 Agent",
  },

  detail: {
    nameLabel: "名称",
    descriptionLabel: "描述",
    descriptionPlaceholder: "这个 Agent 用于做什么？",
    avatarLabel: "头像",
    avatarUploadHint: "点击上传头像",
    visibilityLabel: "可见性",
    visibilityWorkspace: "工作区",
    visibilityWorkspaceHint: "所有成员可指派",
    visibilityPrivate: "私有",
    visibilityPrivateHint: "仅你本人可指派",
    runtimeLabel: "运行时",
    runtimeNone: "无可用运行时",
    runtimeSelect: "选择运行时",
    runtimeCloudBadge: "云端",
    modelLabel: "模型",
    maxConcurrentLabel: "最大并发任务数",
    instructionsHeader: "Agent 指令",
    instructionsHint:
      "定义此 Agent 的身份与工作风格。这些指令会在每次任务时注入到 Agent 的上下文中。",
    instructionsPlaceholder:
      "定义此 Agent 的角色、专长与工作风格。\n\n示例：\n你是一名专注于 React 与 TypeScript 的前端工程师。\n\n## 工作风格\n- 写小而聚焦的 PR——每个逻辑变更一个 commit\n- 偏向组合而非继承\n- 始终为新组件添加单元测试\n\n## 约束\n- 未经明确批准不要修改 shared/ 类型\n- 遵循 features/ 下既有的组件模式",
    instructionsCharCount: "{{count}} 个字符",
    instructionsEmpty: "尚未设置指令",
    taskQueueHeader: "任务队列",
    taskQueueHint: "指派给此 Agent 的任务及其执行状态。",
    taskQueueEmpty: "队列中暂无任务",
    taskQueueEmptyHint: "为此 Agent 指派一个任务以开始。",
    taskQueued: "已排队 {{time}}",
    taskStarted: "开始于 {{time}}",
    taskDispatched: "派发于 {{time}}",
    taskCompleted: "完成于 {{time}}",
    taskFailed: "失败于 {{time}}",
    taskFallbackTitle: "任务 {{id}}…",
    archiveAction: "归档 Agent",
    archiveBanner: "该 Agent 已归档，无法被指派或 @ 提及。",
    archive: "归档",
    archiveTitle: "归档此 Agent？",
    archiveConfirmDescription:
      '"{{name}}" 将被归档。它将无法被指派或 @ 提及，但所有历史会被保留。你可以稍后恢复。',
    archived: "已归档 Agent",
    archiveFailed: "无法归档 Agent",
    restore: "恢复",
    restored: "已恢复 Agent",
    restoreFailed: "无法恢复 Agent",
    update: "保存",
    updateChanges: "保存修改",
    updating: "保存中…",
    updated: "已更新 Agent",
    updateFailed: "无法更新 Agent",
    nameRequired: "请填写名称",
    settingsSaved: "已保存设置",
    settingsSaveFailed: "无法保存设置",
    avatarUpdated: "已更新头像",
    avatarUploadFailed: "无法上传头像",
    runtimeCloud: "云端",
    runtimeLocal: "本地",
  },

  tabs: {
    instructions: "指令",
    settings: "设置",
    skills: "技能",
    tasks: "任务",
    customArgs: "自定义参数",
    env: "环境变量",
  },

  skills: {
    title: "技能",
    hint: "已指派给此 Agent 的工作区技能。",
    addSkill: "添加技能",
    addSkillTitle: "添加技能",
    addSkillDescription: "选择一个技能指派给此 Agent。",
    localHint:
      "本地运行时技能（来自你 CLI 的 skills 目录）会自动可用，无需在这里添加。",
    empty: "尚未指派任何技能",
    emptyHint:
      "添加工作区技能，可让此 Agent 共享团队知识。本地技能会自动启用。",
    allAssigned: "所有工作区技能均已指派。",
    cancel: "取消",
    removeFailed: "无法移除技能",
    addFailed: "无法添加技能",
  },

  tasks: {
    empty: "暂无队列中的任务。",
  },

  env: {
    title: "环境变量",
    hint:
      "Agent 进程启动时注入（例如 ANTHROPIC_API_KEY、ANTHROPIC_BASE_URL）。",
    readonlyHint:
      "Agent 进程启动时注入。值已隐藏，仅 Agent 所有者或工作区管理员可查看和编辑。",
    add: "添加",
    save: "保存",
    saving: "保存中…",
    keyPlaceholder: "KEY",
    valuePlaceholder: "value",
    empty: "尚未配置环境变量。",
    duplicateKey: "存在重复的环境变量键",
    saved: "已保存环境变量",
    saveFailed: "无法保存环境变量",
  },

  customArgs: {
    title: "自定义参数",
    hint:
      "在启动时追加到 Agent 命令后的额外 CLI 参数。支持的参数由 Agent CLI 决定。",
    launchMode: "启动方式：",
    launchSuffix: "<你的参数>",
    add: "添加",
    save: "保存",
    saving: "保存中…",
    flagPlaceholder: "--flag value",
    saved: "已保存自定义参数",
    saveFailed: "无法保存自定义参数",
  },

  model: {
    label: "模型",
    placeholder: "搜索或输入模型 ID",
    custom: "自定义",
    discovering: "正在发现可用模型…",
    discoveryFailed: "发现失败",
    none: "暂无可用模型。",
    selectRuntimeFirst: "请先选择运行时",
    runtimeOffline: "运行时离线——请手动输入",
    defaultProvider: "默认（按提供方）",
    defaultLabeled: "默认 — {{label}}",
    useCustom: '使用 "{{value}}"',
    defaultBadge: "默认",
    clearSelection: "清除选择（使用提供方默认）",
    unsupported: "模型选择由此运行时管理。",
    unsupportedHint:
      "请在运行时主机上配置模型（例如 Hermes 从自身配置文件读取）。",
  },
} as const;

export default agents;
