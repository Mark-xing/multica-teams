/**
 * `layout` namespace — English.
 *
 * Strings for shell chrome that lives outside any single feature page:
 * dashboard top bar, page header titles/breadcrumbs, sidebar section
 * headings (Pinned / Workspace / Configure / Members / Skills), and
 * generic page-header action labels. Distinct from `nav` (which is the
 * routing menu items themselves).
 */

const layout = {
  dashboard: {
    title: "Dashboard",
    welcome: "Welcome back",
  },

  // App sidebar / dashboard chrome — section headings
  sections: {
    pinned: "Pinned",
    workspace: "Workspace",
    configure: "Configure",
    personal: "Personal",
    members: "Members",
    skills: "Skills",
    workspaces: "Workspaces",
    pendingInvitations: "Pending invitations",
    recent: "Recent",
  },

  // Page-header common actions
  pageHeader: {
    new: "New",
    filter: "Filter",
    sort: "Sort",
    view: "View",
    options: "Options",
    refresh: "Refresh",
    settings: "Settings",
  },

  // Empty/error states for the shell itself
  empty: {
    title: "Nothing here yet",
    description: "Get started by creating your first item.",
  },

  // Workspace loader / guard messages
  workspace: {
    loading: "Loading workspace...",
    loadingNamed: "Loading <0>{{name}}</0>...",
    notFound: "Workspace not found",
    noAccess: "You don't have access to this workspace.",
  },
} as const;

export default layout;
