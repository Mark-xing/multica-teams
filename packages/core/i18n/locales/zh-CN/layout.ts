/**
 * `layout` namespace — Simplified Chinese.
 * 仪表盘外壳、侧边栏分区标签、页头通用操作。
 */

const layout = {
  dashboard: {
    title: "工作台",
    welcome: "欢迎回来",
  },

  sections: {
    pinned: "已置顶",
    workspace: "工作区",
    configure: "配置",
    personal: "个人",
    members: "成员",
    skills: "技能",
    workspaces: "工作区列表",
    pendingInvitations: "待处理邀请",
    recent: "最近访问",
  },

  pageHeader: {
    new: "新建",
    filter: "筛选",
    sort: "排序",
    view: "视图",
    options: "选项",
    refresh: "刷新",
    settings: "设置",
  },

  empty: {
    title: "暂无内容",
    description: "创建第一项内容开始使用。",
  },

  workspace: {
    loading: "正在加载工作区…",
    loadingNamed: "正在加载 <0>{{name}}</0>…",
    notFound: "未找到该工作区",
    noAccess: "你没有访问该工作区的权限。",
  },
} as const;

export default layout;
