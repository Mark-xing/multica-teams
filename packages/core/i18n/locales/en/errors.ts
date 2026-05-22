/**
 * `errors` namespace — English.
 *
 * Mirrors the F.3 table of the architecture doc: 20 high-frequency API
 * error codes plus a generic `unknown` fallback. Keys are grouped by
 * domain so `useErrorMessage` (T5) can resolve them via dot paths like
 * `errors.auth.invalidCredentials`.
 */

const errors = {
  auth: {
    invalidCredentials: "Email or password is incorrect.",
    unauthorized: "You're not signed in. Please sign in again.",
    tokenExpired: "Your session expired. Please sign in again.",
    emailTaken: "This email is already registered.",
    weakPassword:
      "Password is too weak (min 8 chars, mixed case + number).",
  },
  issues: {
    notFound: "This issue no longer exists.",
    permission: "You don't have permission for this issue.",
    invalidState: "Invalid status transition.",
    moveFailed: "Failed to move issue.",
    commentFailed: "Failed to post comment.",
  },
  inbox: {
    loadFailed: "Failed to load inbox.",
    markReadFailed: "Failed to mark as read.",
    notFound: "Notification no longer exists.",
    deleteFailed: "Failed to delete notification.",
    followFailed: "Failed to update follow state.",
  },
  settings: {
    avatarUploadFailed: "Failed to upload avatar.",
    profileUpdateFailed: "Failed to update profile.",
    inviteSendFailed: "Failed to send invitation.",
    tokenCreateFailed: "Failed to create access token.",
    repoConnectFailed: "Failed to connect repository.",
  },
  unknown: "Something went wrong. Please try again.",
} as const;

export default errors;
