/**
 * `inbox` namespace — Simplified Chinese.
 * 收件箱页面、菜单、行操作、标签类型、toast 错误。
 */

const inbox = {
  page: {
    title: "收件箱",
    empty: "收件箱为空",
    noNotifications: "暂无通知",
    selectPrompt: "选择一条通知查看详情",
  },

  menu: {
    markAllAsRead: "全部标记为已读",
    archiveAll: "全部归档",
    archiveAllRead: "归档所有已读",
    archiveCompleted: "归档已完成",
  },

  actions: {
    archive: "归档",
    markAsRead: "标为已读",
    markAsUnread: "标为未读",
    open: "打开",
  },

  labels: {
    mentioned: "提及了你",
    newComment: "新评论",
    assigned: "已指派",
    unassigned: "已取消指派",
    assigneeChanged: "指派人变更",
    statusChanged: "状态变更",
    priorityChanged: "优先级变更",
    dueDateChanged: "截止日期变更",
    removedAssignee: "移除指派人",
    removedDueDate: "移除截止日期",
    reacted: "添加反应",
    reviewRequested: "请求审核",
    taskCompleted: "任务已完成",
    taskFailed: "任务失败",
    agentCompleted: "Agent 已完成",
    agentBlocked: "Agent 被阻塞",
  },

  toasts: {
    archiveFailed: "无法归档",
    archiveAllFailed: "无法归档全部",
    archiveAllReadFailed: "无法归档已读项",
    archiveCompletedFailed: "无法归档已完成项",
    markAsReadFailed: "无法标为已读",
    markAllAsReadFailed: "无法全部标为已读",
  },

  time: {
    justNow: "刚刚",
    minutes: "{{count}} 分钟",
    hours: "{{count}} 小时",
    days: "{{count}} 天",
  },

  detail: {
    setStatusTo: "状态设为",
    setPriorityTo: "优先级设为",
    assignedTo: "已指派给 {{name}}",
    setDueDateTo: "截止日期设为 {{date}}",
    reactedToComment: "对你的评论添加了 {{emoji}} 反应",
  },

  back: "收件箱",
} as const;

export default inbox;
