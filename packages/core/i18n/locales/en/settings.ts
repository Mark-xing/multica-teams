/**
 * `settings` namespace — English.
 *
 * Source: `packages/views/settings/components/{settings-page,account-tab,
 * appearance-tab,workspace-tab,members-tab,tokens-tab,repositories-tab,
 * delete-workspace-dialog}.tsx`. Strings are bucketed by tab so call sites
 * read `t('settings.account.title')` / `t('settings.members.invite')` etc.
 *
 * Toast errors are intentionally duplicated with `errors.settings.*`
 * because the API-error pipeline keys those by code; the strings here
 * are the no-code fallbacks.
 */

const settings = {
  // Top-level page
  page: {
    title: "Settings",
    myAccount: "My Account",
    workspaceFallback: "Workspace",
  },

  // Tab labels (settings-page.tsx)
  tabs: {
    profile: "Profile",
    appearance: "Appearance",
    tokens: "API Tokens",
    workspace: "General",
    repositories: "Repositories",
    members: "Members",
  },

  // Profile / account tab
  account: {
    title: "Profile",
    name: "Name",
    email: "Email",
    avatar: "Avatar",
    avatarUploadHint: "Click to upload avatar",
    update: "Update Profile",
    updating: "Updating...",
    avatarUpdated: "Avatar updated",
    profileUpdated: "Profile updated",
    avatarUploadFailed: "Failed to upload avatar",
    profileUpdateFailed: "Failed to update profile",
  },

  // Appearance tab
  appearance: {
    title: "Appearance",
    theme: "Theme",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
  },

  // Workspace / general tab
  workspace: {
    title: "General",
    nameLabel: "Workspace name",
    name: "Name",
    descriptionLabel: "Description",
    descriptionPlaceholder: "What does this workspace focus on?",
    contextLabel: "Agent context",
    contextShort: "Context",
    contextPlaceholder:
      "Background information and context for AI agents working in this workspace",
    slug: "Slug",
    save: "Save",
    saving: "Saving...",
    saved: "Workspace settings saved",
    saveFailed: "Failed to save workspace settings",
    readOnlyHint: "Only admins and owners can update workspace settings.",
    dangerZone: "Danger Zone",
    leaveTitle: "Leave workspace",
    leaveDescription: "Remove yourself from this workspace.",
    leaveConfirmDescription:
      "Leave {{name}}? You will lose access until re-invited.",
    leaveSoleMemberHint:
      "You're the only member. Delete the workspace to leave.",
    leaveSoleOwnerHint:
      "You're the only owner. Promote another member to owner first, or delete the workspace.",
    leave: "Leave workspace",
    leaving: "Leaving...",
    leaveFailed: "Failed to leave workspace",
    deleteTitle: "Delete workspace",
    deleteDescription: "This action cannot be undone.",
    deleteDangerDescription:
      "Permanently delete this workspace and its data.",
    delete: "Delete workspace",
    deleting: "Deleting...",
    deleteFailed: "Failed to delete workspace",
    confirm: "Confirm",
    cancel: "Cancel",
  },

  // Workspace delete confirmation dialog (delete-workspace-dialog.tsx)
  deleteDialog: {
    title: "Delete workspace",
    description:
      "This cannot be undone. All issues, agents, and data will be permanently removed.",
    confirmLabel: "To confirm, type <0>{{name}}</0> below.",
    confirmPrompt: "To confirm, type",
    below: "below.",
    cancel: "Cancel",
    deleting: "Deleting...",
    delete: "Delete workspace",
  },

  // Members tab
  members: {
    title: "Members",
    countHeader: "Members ({{count}})",
    pendingHeader: "Pending invitations ({{count}})",
    inviteHeader: "Invite member",
    inviteEmail: "Email",
    inviteEmailPlaceholder: "user@company.com",
    inviteRole: "Role",
    invite: "Invite",
    inviting: "Inviting...",
    inviteSent: "Invitation sent",
    inviteSendFailed: "Failed to send invitation",
    pending: "Pending",
    noMembers: "No members found.",
    changeRole: "Change role",
    removeFromWorkspace: "Remove from workspace",
    revokeInvitation: "Revoke invitation",
    revokeInvitationConfirm:
      "Are you sure you want to revoke this invitation?",
    revokeInvitationDescription:
      "Revoke the invitation to {{email}}? They will no longer be able to join this workspace.",
    revokeFailed: "Failed to revoke invitation",
    revoked: "Invitation revoked",
    removeMember: "Remove member",
    removeMemberTitle: "Remove {{name}}",
    removeMemberDescription:
      "Remove {{name}} from {{workspace}}? They will lose access to this workspace.",
    removeFailed: "Failed to remove member",
    removed: "Member removed",
    updateFailed: "Failed to update member",
    roleUpdated: "Role updated",
    confirm: "Confirm",
    cancel: "Cancel",
    roles: {
      owner: "Owner",
      ownerDescription: "Full access, manage all settings",
      admin: "Admin",
      adminDescription: "Manage members and settings",
      member: "Member",
      memberDescription: "Create and work on issues",
    },
  },

  // API tokens tab
  tokens: {
    title: "API Tokens",
    description:
      "Personal access tokens allow the CLI and external integrations to authenticate with your account.",
    namePlaceholder: "Token name (e.g. My CLI)",
    expiry30: "30 days",
    expiry90: "90 days",
    expiry365: "1 year",
    createTitle: "Token created",
    createDialogDescription:
      "Copy your personal access token now. You won't be able to see it again.",
    create: "Create",
    creating: "Creating...",
    expirySelect: "Expiry",
    noExpiry: "No expiry",
    copyToken: "Copy token",
    revoke: "Revoke",
    revokeAria: "Revoke {{name}}",
    revokeTitle: "Revoke token",
    revokeDescription:
      "This token will be permanently revoked and can no longer be used. This cannot be undone.",
    cancel: "Cancel",
    done: "Done",
    createFailed: "Failed to create token",
    loadFailed: "Failed to load tokens",
    revokeFailed: "Failed to revoke token",
    revoked: "Token revoked",
    neverUsed: "Never used",
    createdLabel: "Created {{date}}",
    lastUsedLabel: "Last used {{date}}",
    expiresLabel: "Expires {{date}}",
  },

  // Repositories tab
  repositories: {
    title: "Repositories",
    description:
      "Git repositories associated with this workspace. Agents use these to clone and work on code.",
    urlPlaceholder: "https://git.example.com/org/repo.git",
    descriptionPlaceholder: "Description (e.g. Go backend + Next.js frontend)",
    save: "Save",
    saving: "Saving...",
    saved: "Repositories saved",
    saveFailed: "Failed to save repositories",
    addRepo: "Add repository",
    repoUrl: "Repository URL",
    repoBranch: "Default branch",
    connectFailed: "Failed to connect repository",
    readOnlyHint: "Only admins and owners can manage repositories.",
  },
} as const;

export default settings;
