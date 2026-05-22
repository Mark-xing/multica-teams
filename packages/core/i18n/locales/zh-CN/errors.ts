/**
 * `errors` namespace — Simplified Chinese.
 * 文案来源：架构方案 F.3 表格。
 */

const errors = {
  auth: {
    invalidCredentials: "邮箱或密码错误。",
    unauthorized: "你尚未登录，请重新登录。",
    tokenExpired: "登录已过期，请重新登录。",
    emailTaken: "该邮箱已被注册。",
    weakPassword: "密码强度不足（至少 8 位，含大小写与数字）。",
  },
  issues: {
    notFound: "该任务已不存在。",
    permission: "你没有访问该任务的权限。",
    invalidState: "状态切换不合法。",
    moveFailed: "移动任务失败。",
    commentFailed: "发表评论失败。",
  },
  inbox: {
    loadFailed: "加载收件箱失败。",
    markReadFailed: "标记为已读失败。",
    notFound: "该通知已不存在。",
    deleteFailed: "删除通知失败。",
    followFailed: "更新订阅状态失败。",
  },
  settings: {
    avatarUploadFailed: "头像上传失败。",
    profileUpdateFailed: "个人资料更新失败。",
    inviteSendFailed: "邀请发送失败。",
    tokenCreateFailed: "访问令牌创建失败。",
    repoConnectFailed: "仓库连接失败。",
  },
  unknown: "出错了，请稍后重试。",
} as const;

export default errors;
