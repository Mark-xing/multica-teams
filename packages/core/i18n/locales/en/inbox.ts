/**
 * `inbox` namespace — English.
 *
 * Source: `packages/views/inbox/components/{inbox-page,inbox-list-item,
 * inbox-detail-label}.tsx`. Strings cover the page header, the dropdown
 * menu (mark all / archive variants), per-row actions, label kinds (the
 * detail row icons such as "Mentioned", "New comment"), and toast errors.
 *
 * Toast errors are intentionally duplicated with `errors.inbox.*` because
 * those are surfaced by the API-error pipeline; the strings here are the
 * client-side fallbacks fired when no `code` is present on the failure.
 */

const inbox = {
  page: {
    title: "Inbox",
    empty: "Your inbox is empty",
    noNotifications: "No notifications",
    selectPrompt: "Select a notification to view details",
  },

  // Header dropdown menu actions
  menu: {
    markAllAsRead: "Mark all as read",
    archiveAll: "Archive all",
    archiveAllRead: "Archive all read",
    archiveCompleted: "Archive completed",
  },

  // Per-row actions
  actions: {
    archive: "Archive",
    markAsRead: "Mark as read",
    markAsUnread: "Mark as unread",
    open: "Open",
  },

  // Detail-row label kinds (inbox-detail-label.tsx)
  labels: {
    mentioned: "Mentioned",
    newComment: "New comment",
    assigned: "Assigned",
    unassigned: "Unassigned",
    assigneeChanged: "Assignee changed",
    statusChanged: "Status changed",
    priorityChanged: "Priority changed",
    dueDateChanged: "Due date changed",
    removedAssignee: "Removed assignee",
    removedDueDate: "Removed due date",
    reacted: "Reacted",
    reviewRequested: "Review requested",
    taskCompleted: "Task completed",
    taskFailed: "Task failed",
    agentCompleted: "Agent completed",
    agentBlocked: "Agent blocked",
  },

  // Toast errors
  toasts: {
    archiveFailed: "Failed to archive",
    archiveAllFailed: "Failed to archive all",
    archiveAllReadFailed: "Failed to archive read items",
    archiveCompletedFailed: "Failed to archive completed",
    markAsReadFailed: "Failed to mark as read",
    markAllAsReadFailed: "Failed to mark all as read",
  },

  // Relative time abbreviations used in inbox-list-item.timeAgo()
  time: {
    justNow: "just now",
    minutes: "{{count}}m",
    hours: "{{count}}h",
    days: "{{count}}d",
  },

  // Detail-row sentence fragments built from inbox-detail-label.tsx
  detail: {
    setStatusTo: "Set status to",
    setPriorityTo: "Set priority to",
    assignedTo: "Assigned to {{name}}",
    setDueDateTo: "Set due date to {{date}}",
    reactedToComment: "Reacted {{emoji}} to your comment",
  },

  // "Back to inbox" link on the mobile detail header
  back: "Inbox",
} as const;

export default inbox;
