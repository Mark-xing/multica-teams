/**
 * `nav` namespace — Simplified Chinese.
 * 侧边栏导航项 + 用户菜单 + 语言/主题切换器。
 */

const nav = {
  inbox: "收件箱",
  myIssues: "我的任务",

  issues: "任务",
  projects: "项目",
  autopilots: "Autopilot",
  agents: "Agent",

  runtimes: "运行时",
  skills: "技能",
  settings: "设置",

  groups: {
    pinned: "已置顶",
    workspace: "工作区",
    configure: "配置",
    workspaces: "工作区列表",
    pendingInvitations: "待处理邀请",
  },

  newIssue: "新建任务",
  createWorkspace: "创建工作区",
  logout: "退出登录",
  unpin: "取消置顶",

  userMenu: {
    profile: "个人资料",
    theme: "主题",
    language: "语言",
    logout: "退出登录",
    settings: "设置",
  },

  localeSwitcher: {
    label: "语言",
    english: "English",
    chinese: "简体中文",
    switched: "已切换语言",
    changed: "语言已切换",
    shortEn: "EN",
    shortZh: "中",
  },

  themeSwitcher: {
    label: "主题",
    light: "浅色",
    dark: "深色",
    system: "跟随系统",
  },
} as const;

export default nav;
