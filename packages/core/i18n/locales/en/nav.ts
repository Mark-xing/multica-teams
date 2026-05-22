/**
 * `nav` namespace — English.
 *
 * Sidebar/menu navigation items and the LocaleSwitcher / ThemeSwitcher
 * controls that live next to them. Keep these strings short — they're
 * sidebar labels, not full sentences.
 */

const nav = {
  // Personal nav (top of the sidebar)
  inbox: "Inbox",
  myIssues: "My Issues",

  // Workspace nav
  issues: "Issues",
  projects: "Projects",
  autopilots: "Autopilot",
  agents: "Agents",

  // Configure nav
  runtimes: "Runtimes",
  skills: "Skills",
  settings: "Settings",

  // Sidebar group labels
  groups: {
    pinned: "Pinned",
    workspace: "Workspace",
    configure: "Configure",
    workspaces: "Workspaces",
    pendingInvitations: "Pending invitations",
  },

  // Header / workspace switcher actions
  newIssue: "New Issue",
  createWorkspace: "Create workspace",
  logout: "Log out",
  unpin: "Unpin",

  // User menu items
  userMenu: {
    profile: "Profile",
    theme: "Theme",
    language: "Language",
    logout: "Log out",
    settings: "Settings",
  },

  // Locale switcher
  localeSwitcher: {
    label: "Language",
    english: "English",
    chinese: "简体中文",
    switched: "Language switched",
    changed: "Language changed",
    shortEn: "EN",
    shortZh: "中",
  },

  // Theme switcher
  themeSwitcher: {
    label: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
} as const;

export default nav;
