/**
 * `issues` namespace — English.
 *
 * Source: `packages/views/issues/components/**` — 27 .tsx files covering
 * the issues list, board view, detail page, comments/replies, agent live
 * card, batch actions, and the property pickers.
 *
 * Key design choices:
 *
 * - **`status` and `priority` use stable enum keys** matching the
 *   backend values exactly (`backlog / todo / in_progress / in_review /
 *   done / blocked / cancelled` for status; `urgent / high / medium /
 *   low / none` for priority). This is the architecture R5 contract:
 *   `useStatusLabel('in_progress')` resolves directly via
 *   `t('issues.status.in_progress')`.
 *
 * - Sub-objects mirror the major surfaces: `list` / `board` / `detail` /
 *   `comments` / `pickers` / `header` / `agentLiveCard` / `transcript` /
 *   `batch`. Strings shared across surfaces stay under `common`.
 */

const issues = {
  // Page header (issues-header.tsx)
  header: {
    title: "Issues",
    boardView: "Board view",
    listView: "List view",
    filterPlaceholder: "Filter...",
    sortAscending: "Ascending",
    sortDescending: "Descending",
    sortManual: "Manual",
    scopeAll: "All",
    scopeAllDescription: "All issues in this workspace",
    scopeMembers: "Members",
    scopeMembersDescription: "Issues assigned to team members",
    scopeAgents: "Agents",
    scopeAgentsDescription: "Issues assigned to AI agents",
    tooltipFilter: "Filter",
    tooltipDisplay: "Display settings",
    filterStatus: "Status",
    filterPriority: "Priority",
    filterAssignee: "Assignee",
    filterCreator: "Creator",
    filterProject: "Project",
    filterNoAssignee: "No assignee",
    filterNoProject: "No project",
    filterMembers: "Members",
    filterAgents: "Agents",
    filterNoResults: "No results",
    filterReset: "Reset all filters",
    issueCount_one: "{{count}} issue",
    issueCount_other: "{{count}} issues",
    ordering: "Ordering",
    cardProperties: "Card properties",
    view: "View",
    viewBoard: "Board",
    viewList: "List",
    // Sort field labels
    sortOptions: {
      position: "Manual",
      priority: "Priority",
      due_date: "Due date",
      created_at: "Created date",
      title: "Title",
    },
    // Card property toggle labels
    cardProperty: {
      priority: "Priority",
      description: "Description",
      assignee: "Assignee",
      dueDate: "Due date",
      project: "Project",
      childProgress: "Sub-issue progress",
    },
  },

  // Status enum — stable keys aligned with IssueStatus type
  status: {
    backlog: "Backlog",
    todo: "Todo",
    in_progress: "In Progress",
    in_review: "In Review",
    done: "Done",
    blocked: "Blocked",
    cancelled: "Cancelled",
  },

  // Priority enum — stable keys aligned with IssuePriority type
  priority: {
    urgent: "Urgent",
    high: "High",
    medium: "Medium",
    low: "Low",
    none: "No priority",
  },

  // List view (list-row.tsx, list-view.tsx)
  list: {
    empty: "No issues match your filters.",
    emptyAll: "This workspace has no issues yet.",
    emptyTitle: "No issues yet",
    emptyHint: "Create your first issue to get started.",
    createIssue: "Create issue",
    loadMore: "Load more",
    loading: "Loading...",
    showDone: "Show Done",
    hideDone: "Hide Done",
    noDescription: "No description",
    noAssignee: "Unassigned",
    addSubIssue: "Add sub-issue",
    titlePlaceholder: "Issue title",
  },

  // Board view (board-view.tsx, board-column.tsx, board-card.tsx)
  board: {
    empty: "No issues in this column.",
    noIssuesShort: "No issues",
    addIssue: "Add issue",
    columnEmpty: "Drop here",
    newIssuePlaceholder: "Issue title",
    addIssueShort: "Add",
    moveFailed: "Failed to move issue",
    updateFailed: "Failed to update issue",
  },

  // Issues page wrapper (issues-page.tsx)
  page: {
    workspaceFallback: "Workspace",
    breadcrumbIssues: "Issues",
    emptyTitle: "No issues yet",
    emptyHint: "Create an issue to get started.",
  },

  // Detail page (issue-detail.tsx)
  detail: {
    titlePlaceholder: "Issue title",
    descriptionPlaceholder: "Add description...",
    backToIssues: "Back to Issues",
    parentIssueLabel: "Parent",
    parentIssueSection: "Parent issue",
    subIssueOf: "Sub-issue of",
    subIssuesLabel: "Sub-issues",
    subIssuesCount_one: "{{count}} sub-issue",
    subIssuesCount_other: "{{count}} sub-issues",
    subIssuesProgress: "{{done}}/{{total}}",
    addSubIssues: "Add sub-issues",
    properties: "Properties",
    details: "Details",
    tokenUsage: "Token usage",
    cacheReadWrite: "{{read}} read / {{write}} write",
    activity: "Activity",
    toggleSidebar: "Toggle sidebar",
    unassigned: "Unassigned",
    save: "Save",
    cancel: "Cancel",
    notFoundInWorkspace:
      "This issue does not exist or has been deleted in this workspace.",
    searchIssuesPlaceholder: "Search issues...",
    searching: "Searching...",
    noIssuesFound: "No issues found.",
    typeToSearchIssues: "Type to search issues",
    confirmDeleteLong:
      "This will permanently delete this issue and all its comments. This action cannot be undone.",
    setAsParentSuccess: "Set {{identifier}} as parent issue",
    addedAsSubIssueSuccess: "Added {{identifier}} as sub-issue",
    addSubIssueFailed: "Failed to add sub-issue",
    fields: {
      status: "Status",
      priority: "Priority",
      assignee: "Assignee",
      dueDate: "Due date",
      project: "Project",
      createdBy: "Created by",
      created: "Created",
      updated: "Updated",
      runs: "Runs",
      input: "Input",
      output: "Output",
      cache: "Cache",
      subscribers: "Subscribers",
      labels: "Labels",
      parent: "Parent issue",
    },
    actions: {
      delete: "Delete",
      deleteIssue: "Delete issue",
      deleting: "Deleting...",
      pin: "Pin to sidebar",
      unpin: "Unpin from sidebar",
      subscribe: "Subscribe",
      unsubscribe: "Unsubscribe",
      copyLink: "Copy link",
      linkCopied: "Link copied",
      setParent: "Set parent issue",
      setParentDescription:
        "Search for an issue to set as the parent of this issue",
      setParentEllipsis: "Set parent issue...",
      addSubIssue: "Add sub-issue",
      addSubIssueEllipsis: "Add sub-issue...",
      addSubIssueDescription: "Search for an issue to add as a sub-issue",
      createSubIssue: "Create sub-issue",
      removeParent: "Remove parent",
      more: "More",
    },
    subscribers: {
      groupAgents: "Agents",
      groupMembers: "Members",
      placeholder: "Change subscribers...",
      empty: "No subscribers",
      noResultsFound: "No results found",
    },
    confirmDelete: "Delete issue?",
    confirmDeleteDescription: "This action cannot be undone.",
    deleted: "Issue deleted",
    deleteFailed: "Failed to delete issue",
    updateStatusFailed: "Failed to update status",
    updateFailed: "Failed to update issue",
    notFoundTitle: "Issue not found",
    notFoundDescription: "This issue may have been deleted or moved.",
    loading: "Loading issue...",
    runsLabel: "{{count}} runs",
  },

  // New issue form
  newIssue: {
    title: "New issue",
    titlePlaceholder: "Issue title",
    descriptionPlaceholder: "Add description...",
    submit: "Create issue",
    submitting: "Creating...",
    cancel: "Cancel",
    createFailed: "Failed to create issue",
  },

  // Comments + replies (comment-card.tsx, comment-input.tsx, reply-input.tsx)
  comments: {
    empty: "No comments yet.",
    write: "Leave a comment...",
    reply: "Leave a reply...",
    edit: "Edit comment...",
    submit: "Comment",
    submitting: "Posting...",
    save: "Save",
    saving: "Saving...",
    cancel: "Cancel",
    delete: "Delete",
    edit_action: "Edit",
    deleteTitle: "Delete comment",
    edited: "edited",
    confirmDelete:
      "This comment will be permanently deleted. This cannot be undone.",
    confirmDeleteWithReplies:
      "This comment and all its replies will be permanently deleted. This cannot be undone.",
    copy: "Copy",
    copied: "Copied",
    updateFailed: "Failed to update comment",
    postFailed: "Failed to post comment",
    deleteFailed: "Failed to delete comment",
    replyAction: "Reply",
    sendReply: "Send",
    replyCount_one: "{{count}} reply",
    replyCount_other: "{{count}} replies",
  },

  // Property pickers (status / priority / assignee / due-date)
  pickers: {
    statusTrigger: "Status",
    priorityTrigger: "Priority",
    assigneeTrigger: "Assignee",
    dueDateTrigger: "Due date",
    assigneeSearch: "Search assignee...",
    statusSearch: "Search status...",
    prioritySearch: "Search priority...",
    propertySearch: "Search...",
    noAssignee: "No assignee",
    noDueDate: "No due date",
    clearDate: "Clear date",
    today: "Today",
    tomorrow: "Tomorrow",
    nextWeek: "Next week",
    membersGroup: "Members",
    agentsGroup: "Agents",
    noResults: "No results",
    assignToPlaceholder: "Assign to...",
    unassigned: "Unassigned",
    dueDateLabel: "Due date",
    filterPlaceholder: "Filter...",
    filterOptionsAria: "Filter options",
  },

  // Agent live card + transcript (agent-live-card.tsx, agent-transcript-dialog.tsx)
  agentLiveCard: {
    expand: "Expand",
    collapse: "Collapse",
    expandTranscript: "Expand transcript",
    stopAgent: "Stop agent",
    stop: "Stop",
    workingHint:
      "Agent is working — live events will appear here as they stream in.",
    cancelTaskFailed: "Failed to cancel task",
    submitResponseFailed: "Failed to submit response",
    responsePlaceholder: "Type your response...",
    replied: "Replied: {{reply}}",
    submitResponse: "Send",
    waitingForResponse: "Waiting for your response...",
    eventLabels: {
      agent: "Agent",
      thinking: "Thinking",
      tool: "Tool",
      result: "Result",
      event: "Event",
      error: "Error",
    },
    transcriptEmpty: "No execution data recorded.",
    transcriptTitle: "Agent transcript",
    copyAll: "Copy all",
    copyAllCopied: "Copied",
    copyTranscriptFailed: "Failed to copy transcript",
    timelineNav: "Timeline",
    close: "Close",
    running: "Running",
    completed: "Completed",
    failed: "Failed",
    queued: "Queued",
  },

  // Batch action toolbar (batch-action-toolbar.tsx)
  batch: {
    selectedCount_one: "{{count}} selected",
    selectedCount_other: "{{count}} selected",
    delete: "Delete",
    deleteFailed: "Failed to delete issues",
    updateFailed: "Failed to update issues",
    setStatus: "Set status",
    setPriority: "Set priority",
    setAssignee: "Set assignee",
    cancel: "Cancel",
    confirmDeleteTitle: "Delete {{count}} issues?",
    confirmDeleteTitle_one: "Delete {{count}} issue?",
    confirmDeleteTitle_other: "Delete {{count}} issues?",
    confirmDeleteDescription: "This action cannot be undone.",
    confirmDeleteDescription_one:
      "This action cannot be undone. This will permanently delete the selected issue and all associated data.",
    confirmDeleteDescription_other:
      "This action cannot be undone. This will permanently delete the selected issues and all associated data.",
    deleted_one: "Deleted {{count}} issue",
    deleted_other: "Deleted {{count}} issues",
    updated_one: "Updated {{count}} issue",
    updated_other: "Updated {{count}} issues",
    selectAll: "Select all",
    clear: "Clear selection",
  },

  // Backlog → agent hint dialog
  backlogAgentHint: {
    title: "Heads up",
    description:
      "This issue is in Backlog. Agents only work on issues that are Todo or beyond — change the status before assigning.",
    confirm: "Got it",
    cancel: "Cancel",
    pausedTitle: "Agent is paused in Backlog",
    pausedDescription:
      "This issue is parked, so the assigned agent will wait. Move it to Todo when you want the agent to start.",
    backlogLabel: "Backlog",
    backlogHint: "keeps the agent paused",
    todoLabel: "Todo",
    todoHint: "starts the agent",
    dontShowAgain: "Don't show this again",
    keepInBacklog: "Keep in Backlog",
    moveToTodo: "Move to Todo",
  },

  // Mention card (issue-mention-card.tsx)
  mentionCard: {
    open: "Open issue",
    loading: "Loading issue...",
    notFound: "Issue not found",
  },

  // Comment / activity actor labels shared across components
  actor: {
    agent: "Agent",
    you: "You",
    system: "System",
  },
} as const;

export default issues;
