/**
 * `auth` namespace — Simplified Chinese.
 * 登录 / 验证码 / CLI 授权 / 邀请接受。
 * 品牌名 Multica 保留英文。
 */

const auth = {
  emailStep: {
    title: "登录 Multica",
    description: "输入邮箱以获取登录验证码",
    emailLabel: "邮箱",
    emailPlaceholder: "you@example.com",
    submit: "继续",
    submitLoading: "正在发送验证码…",
    or: "或",
    google: "使用 Google 登录",
  },

  codeStep: {
    title: "查收邮件",
    description: "我们已向 <0>{{email}}</0> 发送验证码",
    descriptionPlain: "我们已向 {{email}} 发送验证码",
    resendIn: "{{seconds}} 秒后可重发",
    resend: "重新发送验证码",
    back: "返回",
    invalidCode: "验证码无效或已过期",
  },

  cliConfirm: {
    title: "授权 CLI",
    description: "允许 CLI 以 <0>{{email}}</0> 身份访问 Multica？",
    descriptionPlain: "允许 CLI 以 {{email}} 身份访问 Multica？",
    authorize: "授权",
    authorizing: "授权中…",
    differentAccount: "使用其他账户",
  },

  errors: {
    emailRequired: "请输入邮箱",
    sendCodeFailed: "无法发送验证码，请确认服务正在运行。",
    resendFailed: "无法重发验证码",
    cliAuthorizeFailed: "CLI 授权失败，请重新登录。",
  },

  signup: {
    title: "创建账户",
    description: "注册以开始使用 Multica。",
    haveAccount: "已有账户？",
    signIn: "登录",
    submit: "注册",
  },

  forgot: {
    title: "重置密码",
    description: "我们会向你的邮箱发送重置链接。",
    submit: "发送重置链接",
    backToLogin: "返回登录",
  },

  invitation: {
    title: "你被邀请加入",
    description: "{{inviter}} 邀请你加入 {{workspace}}。",
    accept: "接受",
    decline: "拒绝",
    accepted: "已加入工作区",
    declined: "已拒绝邀请",
  },
} as const;

export default auth;
