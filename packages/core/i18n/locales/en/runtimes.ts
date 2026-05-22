/**
 * `runtimes` namespace — English.
 *
 * Source: `packages/views/runtimes/components/{runtimes-page,runtime-list,
 * runtime-detail,ping-section,update-section,usage-section,shared}.tsx` and
 * `packages/views/runtimes/components/charts/*.tsx`.
 * Strings cover the page header/list filters, the detail page (info
 * fields, online/offline pill, test connection / update flows), the usage
 * tab (token totals, time-range presets, breakdown table) and the charts
 * (heatmap / hourly / daily token / daily cost / model distribution).
 *
 * Status / phase enum keys are kept stable so they map 1:1 to backend
 * values (`completed`, `failed`, `pending`, `running`, `timeout`).
 */

const runtimes = {
  page: {
    title: "Runtimes",
    selectPrompt: "Select a runtime to view details",
  },

  list: {
    emptyMine: "No runtimes owned by you",
    emptyOwner: "No runtimes for this owner",
    emptyAll: "No runtimes registered",
    filterMine: "Mine",
    filterAll: "All",
    updateAvailable: "Update available",
    onlineCount: "{online}/{total} online",
    ownerLabel: "Owner",
    allOwners: "All owners",
    registerHintBefore: "Run",
    registerHintAfter: "to register a local runtime.",
  },

  // Online/offline pill on a runtime card
  status: {
    online: "Online",
    offline: "Offline",
  },

  // Detail page — InfoField labels
  fields: {
    daemonId: "Daemon ID",
    device: "Device",
    provider: "Provider",
    runtimeMode: "Runtime Mode",
    status: "Status",
    created: "Created",
    updated: "Updated",
    lastSeen: "Last Seen",
    owner: "Owner",
  },

  // Detail page — section headings
  sections: {
    cliVersion: "CLI Version",
    connectionTest: "Connection Test",
    tokenUsage: "Token Usage",
    metadata: "Metadata",
  },

  // Detail page — actions
  actions: {
    delete: "Delete",
    deleting: "Deleting...",
    deleteFailed: "Failed to delete runtime",
    deleted: "Runtime deleted",
    confirmDeleteTitle: "Delete Runtime",
    confirmDeleteDescription:
      "Are you sure you want to delete \u201C{name}\u201D? This action cannot be undone.",
    cancel: "Cancel",
  },

  // Test-connection (ping) section
  ping: {
    title: "Test connection",
    test: "Test Connection",
    testing: "Testing...",
    initiateFailed: "Failed to initiate test",
    unknownError: "Unknown error",
    phases: {
      pending: "Waiting for daemon...",
      running: "Running test...",
      completed: "Connected",
      failed: "Failed",
      timeout: "Timeout",
    },
  },

  // Update section
  update: {
    title: "Update",
    initiateFailed: "Failed to initiate update",
    cliVersionLabel: "CLI Version:",
    unknownVersion: "unknown",
    managedByDesktop: "Managed by Desktop",
    managedByDesktopTitle:
      "The CLI binary is managed by Multica Desktop \u2014 update Desktop to upgrade the CLI.",
    latest: "Latest",
    available: "available",
    updateButton: "Update",
    retry: "Retry",
    phases: {
      pending: "Waiting for daemon...",
      running: "Updating...",
      completed: "Update complete. Daemon is restarting...",
      failed: "Update failed",
      timeout: "Timeout",
    },
  },

  // Usage section (token totals + time-range tabs + breakdown table)
  usage: {
    title: "Usage",
    timeRange: {
      week: "7d",
      month: "30d",
      quarter: "90d",
    },
    tokens: {
      input: "Input",
      output: "Output",
      cacheRead: "Cache Read",
      cacheWrite: "Cache Write",
    },
    activityHeatmap: "Activity",
    empty: "No usage data yet.",
    emptyShort: "No usage data yet",
    estimatedCost: "Estimated cost ({days}d):",
    table: {
      date: "Date",
      model: "Model",
      input: "Input",
      output: "Output",
      cacheRead: "Cache R",
      cacheWrite: "Cache W",
    },
  },

  // Charts
  charts: {
    activity: {
      title: "Activity",
      less: "Less",
      more: "More",
      tokensSuffix: "tokens",
      noActivity: "No activity",
      days: {
        mon: "Mon",
        wed: "Wed",
        fri: "Fri",
      },
    },
    hourly: {
      title: "Hourly Distribution",
      loading: "Loading...",
      empty: "No task data yet",
      tasks: "Tasks",
    },
    dailyTokens: {
      title: "Daily Token Usage",
      total: "Total",
      input: "Input",
      output: "Output",
      cacheRead: "Cache Read",
      cacheWrite: "Cache Write",
    },
    dailyCost: {
      title: "Daily Estimated Cost",
      cost: "Cost",
    },
    modelDistribution: {
      title: "Token Usage by Model",
      tokensSuffix: "tokens",
    },
  },
} as const;

export default runtimes;
