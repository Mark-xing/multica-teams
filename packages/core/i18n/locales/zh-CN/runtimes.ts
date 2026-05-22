/**
 * `runtimes` namespace — Simplified Chinese.
 * 运行时列表 / 详情 / 连接测试 / 更新 / 用量 / 图表。
 */

const runtimes = {
  page: {
    title: "运行时",
    selectPrompt: "选择一个运行时以查看详情",
  },

  list: {
    emptyMine: "你尚未拥有运行时",
    emptyOwner: "该所有者下没有运行时",
    emptyAll: "尚未注册任何运行时",
    filterMine: "我的",
    filterAll: "全部",
    updateAvailable: "有可用更新",
    onlineCount: "{online}/{total} 在线",
    ownerLabel: "所有者",
    allOwners: "全部所有者",
    registerHintBefore: "运行",
    registerHintAfter: "以注册本地运行时。",
  },

  status: {
    online: "在线",
    offline: "离线",
  },

  fields: {
    daemonId: "Daemon ID",
    device: "设备",
    provider: "提供方",
    runtimeMode: "运行模式",
    status: "状态",
    created: "创建时间",
    updated: "更新时间",
    lastSeen: "最近活跃",
    owner: "所有者",
  },

  sections: {
    cliVersion: "CLI 版本",
    connectionTest: "连接测试",
    tokenUsage: "Token 用量",
    metadata: "元数据",
  },

  actions: {
    delete: "删除",
    deleting: "删除中…",
    deleteFailed: "无法删除运行时",
    deleted: "已删除运行时",
    confirmDeleteTitle: "删除运行时",
    confirmDeleteDescription:
      "确定要删除\u201C{name}\u201D吗？此操作无法撤销。",
    cancel: "取消",
  },

  ping: {
    title: "连接测试",
    test: "测试连接",
    testing: "测试中…",
    initiateFailed: "无法启动连接测试",
    unknownError: "未知错误",
    phases: {
      pending: "等待 Daemon…",
      running: "正在测试…",
      completed: "已连接",
      failed: "失败",
      timeout: "超时",
    },
  },

  update: {
    title: "更新",
    initiateFailed: "无法启动更新",
    cliVersionLabel: "CLI 版本：",
    unknownVersion: "未知",
    managedByDesktop: "由 Desktop 管理",
    managedByDesktopTitle:
      "CLI 二进制文件由 Multica Desktop 管理 —— 更新 Desktop 即可升级 CLI。",
    latest: "已是最新",
    available: "可用",
    updateButton: "更新",
    retry: "重试",
    phases: {
      pending: "等待 Daemon…",
      running: "更新中…",
      completed: "更新完成，Daemon 正在重启…",
      failed: "更新失败",
      timeout: "超时",
    },
  },

  usage: {
    title: "用量",
    timeRange: {
      week: "7 天",
      month: "30 天",
      quarter: "90 天",
    },
    tokens: {
      input: "输入",
      output: "输出",
      cacheRead: "缓存读取",
      cacheWrite: "缓存写入",
    },
    activityHeatmap: "活动",
    empty: "暂无用量数据。",
    emptyShort: "暂无用量数据",
    estimatedCost: "预估费用（{days} 天）：",
    table: {
      date: "日期",
      model: "模型",
      input: "输入",
      output: "输出",
      cacheRead: "缓存读",
      cacheWrite: "缓存写",
    },
  },

  charts: {
    activity: {
      title: "活动",
      less: "少",
      more: "多",
      tokensSuffix: "tokens",
      noActivity: "无活动",
      days: {
        mon: "一",
        wed: "三",
        fri: "五",
      },
    },
    hourly: {
      title: "小时分布",
      loading: "加载中…",
      empty: "暂无任务数据",
      tasks: "任务数",
    },
    dailyTokens: {
      title: "每日 Token 用量",
      total: "总计",
      input: "输入",
      output: "输出",
      cacheRead: "缓存读取",
      cacheWrite: "缓存写入",
    },
    dailyCost: {
      title: "每日预估费用",
      cost: "费用",
    },
    modelDistribution: {
      title: "按模型的 Token 用量",
      tokensSuffix: "tokens",
    },
  },
} as const;

export default runtimes;
