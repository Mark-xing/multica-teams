/**
 * `auth` namespace — English.
 *
 * Login / signup / verify / reset flows + CLI authorize handshake.
 * Source: `packages/views/auth/login-page.tsx` (mostly) plus generic
 * placeholders shared with future signup/forgot-password screens.
 *
 * Keep Multica capitalized as a brand name (no translation in zh-CN
 * counterpart either).
 */

const auth = {
  // Email step
  emailStep: {
    title: "Sign in to Multica",
    description: "Enter your email to get a login code",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    submit: "Continue",
    submitLoading: "Sending code...",
    or: "or",
    google: "Continue with Google",
  },

  // OTP / code step
  codeStep: {
    title: "Check your email",
    description: "We sent a verification code to <0>{{email}}</0>",
    descriptionPlain: "We sent a verification code to {{email}}",
    resendIn: "Resend in {{seconds}}s",
    resend: "Resend code",
    back: "Back",
    invalidCode: "Invalid or expired code",
  },

  // CLI authorization step
  cliConfirm: {
    title: "Authorize CLI",
    description: "Allow the CLI to access Multica as <0>{{email}}</0>?",
    descriptionPlain: "Allow the CLI to access Multica as {{email}}?",
    authorize: "Authorize",
    authorizing: "Authorizing...",
    differentAccount: "Use a different account",
  },

  // Generic form-level errors (fall back to `errors.auth.*` for API codes)
  errors: {
    emailRequired: "Email is required",
    sendCodeFailed: "Failed to send code. Make sure the server is running.",
    resendFailed: "Failed to resend code",
    cliAuthorizeFailed: "Failed to authorize CLI. Please log in again.",
  },

  // Signup screen (forward-compat — used once signup gets its own page)
  signup: {
    title: "Create your account",
    description: "Sign up to get started with Multica.",
    haveAccount: "Already have an account?",
    signIn: "Sign in",
    submit: "Sign up",
  },

  // Forgot / reset password (forward-compat)
  forgot: {
    title: "Reset your password",
    description: "We'll email you a link to reset your password.",
    submit: "Send reset link",
    backToLogin: "Back to login",
  },

  // Invitation accept page
  invitation: {
    title: "You're invited",
    description: "{{inviter}} invited you to join {{workspace}}.",
    accept: "Accept",
    decline: "Decline",
    accepted: "Joined workspace",
    declined: "Invitation declined",
  },
} as const;

export default auth;
