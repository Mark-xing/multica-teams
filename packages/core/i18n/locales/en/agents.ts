/**
 * `agents` namespace — English.
 *
 * Source: `packages/views/agents/components/{agents-page,agent-list-item,
 * agent-detail,create-agent-dialog,model-dropdown}.tsx` and the per-tab
 * components under `tabs/{instructions,settings,skills,tasks,custom-args,
 * env}-tab.tsx`. Strings are bucketed by surface so call sites read
 * `t('agents.list.empty')` / `t('agents.create.title')` / `t('agents.tabs.skills')`.
 */

const agents = {
  page: {
    title: "Agents",
    selectAgent: "Select an agent to view details",
  },

  list: {
    emptyActive: "No agents yet",
    emptyArchived: "No archived agents",
    emptyAllArchived: "No active agents",
    showActive: "Show active agents",
    showArchived: "Show archived agents",
    createAgent: "Create Agent",
    archivedBadge: "Archived",
  },

  // Agent status enum — aligned with AgentStatus type
  status: {
    idle: "Idle",
    working: "Working",
    blocked: "Blocked",
    error: "Error",
    offline: "Offline",
  },

  // Agent task status enum
  taskStatus: {
    queued: "Queued",
    dispatched: "Dispatched",
    running: "Running",
    completed: "Completed",
    failed: "Failed",
    cancelled: "Cancelled",
  },

  // Create-agent dialog
  create: {
    title: "Create Agent",
    description: "Create a new AI agent for your workspace.",
    nameLabel: "Name",
    namePlaceholder: "e.g. Deep Research Agent",
    descriptionLabel: "Description",
    descriptionPlaceholder: "What does this agent do?",
    visibilityLabel: "Visibility",
    visibilityWorkspace: "Workspace",
    visibilityWorkspaceHint: "All members can assign",
    visibilityPrivate: "Private",
    visibilityPrivateHint: "Only you can assign",
    runtimeLabel: "Runtime",
    runtimeLoading: "Loading runtimes...",
    runtimeNone: "No runtime available",
    runtimeRequired: "Register a runtime before creating an agent",
    runtimeSelectFirst: "Select a runtime first",
    runtimeFilterMine: "Mine",
    runtimeFilterAll: "All",
    runtimeCloudBadge: "Cloud",
    submit: "Create",
    submitting: "Creating...",
    cancel: "Cancel",
    createFailed: "Failed to create agent",
  },

  // Detail page top-level fields (reused with create labels)
  detail: {
    nameLabel: "Name",
    descriptionLabel: "Description",
    descriptionPlaceholder: "What does this agent do?",
    avatarLabel: "Avatar",
    avatarUploadHint: "Click to upload avatar",
    visibilityLabel: "Visibility",
    visibilityWorkspace: "Workspace",
    visibilityWorkspaceHint: "All members can assign",
    visibilityPrivate: "Private",
    visibilityPrivateHint: "Only you can assign",
    runtimeLabel: "Runtime",
    runtimeNone: "No runtime available",
    runtimeSelect: "Select a runtime",
    runtimeCloudBadge: "Cloud",
    modelLabel: "Model",
    maxConcurrentLabel: "Max Concurrent Tasks",
    instructionsHeader: "Agent Instructions",
    instructionsHint:
      "Define this agent's identity and working style. These instructions are injected into the agent's context for every task.",
    instructionsPlaceholder:
      "Define this agent's role, expertise, and working style.\n\nExample:\nYou are a frontend engineer specializing in React and TypeScript.\n\n## Working Style\n- Write small, focused PRs — one commit per logical change\n- Prefer composition over inheritance\n- Always add unit tests for new components\n\n## Constraints\n- Do not modify shared/ types without explicit approval\n- Follow the existing component patterns in features/",
    instructionsCharCount: "{{count}} characters",
    instructionsEmpty: "No instructions set",
    taskQueueHeader: "Task Queue",
    taskQueueHint: "Issues assigned to this agent and their execution status.",
    taskQueueEmpty: "No tasks in queue",
    taskQueueEmptyHint: "Assign an issue to this agent to get started.",
    taskQueued: "Queued {{time}}",
    taskStarted: "Started {{time}}",
    taskDispatched: "Dispatched {{time}}",
    taskCompleted: "Completed {{time}}",
    taskFailed: "Failed {{time}}",
    taskFallbackTitle: "Issue {{id}}...",
    archiveAction: "Archive Agent",
    archiveBanner:
      "This agent is archived. It cannot be assigned or mentioned.",
    archive: "Archive",
    archiveTitle: "Archive agent?",
    archiveConfirmDescription:
      '"{{name}}" will be archived. It won\'t be assignable or mentionable, but all history is preserved. You can restore it later.',
    archived: "Agent archived",
    archiveFailed: "Failed to archive agent",
    restore: "Restore",
    restored: "Agent restored",
    restoreFailed: "Failed to restore agent",
    update: "Save",
    updateChanges: "Save Changes",
    updating: "Saving...",
    updated: "Agent updated",
    updateFailed: "Failed to update agent",
    nameRequired: "Name is required",
    settingsSaved: "Settings saved",
    settingsSaveFailed: "Failed to save settings",
    avatarUpdated: "Avatar updated",
    avatarUploadFailed: "Failed to upload avatar",
    runtimeCloud: "Cloud",
    runtimeLocal: "Local",
  },

  // Detail page tab labels
  tabs: {
    instructions: "Instructions",
    settings: "Settings",
    skills: "Skills",
    tasks: "Tasks",
    customArgs: "Custom Args",
    env: "Environment",
  },

  // Skills tab
  skills: {
    title: "Skills",
    hint: "Workspace skills assigned to this agent.",
    addSkill: "Add Skill",
    addSkillTitle: "Add Skill",
    addSkillDescription: "Select a skill to assign to this agent.",
    localHint:
      "Local runtime skills (from your CLI's skills directory) are always available automatically — no need to add them here.",
    empty: "No skills assigned",
    emptyHint:
      "Add workspace skills to share team knowledge with this agent. Local skills are already used automatically.",
    allAssigned: "All workspace skills are already assigned.",
    cancel: "Cancel",
    removeFailed: "Failed to remove skill",
    addFailed: "Failed to add skill",
  },

  // Tasks tab (queued tasks display)
  tasks: {
    empty: "No tasks queued.",
  },

  // Environment variables tab
  env: {
    title: "Environment Variables",
    hint:
      "Injected into the agent process at launch (e.g. ANTHROPIC_API_KEY, ANTHROPIC_BASE_URL)",
    readonlyHint:
      "Injected into the agent process at launch. Values are hidden — only the agent owner or workspace admin can view and edit them.",
    add: "Add",
    save: "Save",
    saving: "Saving...",
    keyPlaceholder: "KEY",
    valuePlaceholder: "value",
    empty: "No environment variables configured.",
    duplicateKey: "Duplicate environment variable keys",
    saved: "Environment variables saved",
    saveFailed: "Failed to save environment variables",
  },

  // Custom CLI args tab
  customArgs: {
    title: "Custom Arguments",
    hint:
      "Additional CLI arguments appended to the agent command at launch. Supported flags depend on the agent's CLI.",
    launchMode: "Launch mode:",
    launchSuffix: "<your args>",
    add: "Add",
    save: "Save",
    saving: "Saving...",
    flagPlaceholder: "--flag value",
    saved: "Custom arguments saved",
    saveFailed: "Failed to save custom arguments",
  },

  // Model dropdown
  model: {
    label: "Model",
    placeholder: "Search or type a model ID",
    custom: "Custom",
    discovering: "Discovering models...",
    discoveryFailed: "discovery failed",
    none: "No models available.",
    selectRuntimeFirst: "Select a runtime first",
    runtimeOffline: "Runtime offline — enter manually",
    defaultProvider: "Default (provider)",
    defaultLabeled: "Default — {{label}}",
    useCustom: 'Use "{{value}}"',
    defaultBadge: "default",
    clearSelection: "Clear selection (use provider default)",
    unsupported: "Model selection is managed by this runtime.",
    unsupportedHint:
      "Configure the model on the runtime host (e.g. Hermes reads it from its own config file).",
  },
} as const;

export default agents;
