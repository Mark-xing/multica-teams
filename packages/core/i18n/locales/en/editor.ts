/**
 * `editor` namespace — English.
 *
 * Source: `packages/views/editor/{bubble-menu,link-hover-card,
 * file-drop-overlay,content-editor,readonly-content,title-editor}.tsx`.
 * Covers the Tiptap bubble-menu toolbar (formatting / heading / lists /
 * link / quote), link hover card actions, image-attachment buttons,
 * file-drop overlay copy, and editor placeholder defaults.
 */

const editor = {
  // Title editor aria-label fallback when no placeholder provided
  titleAriaFallback: "Title",

  // Default placeholder used by content-editor.tsx callers that don't
  // provide a custom one.
  placeholders: {
    addDescription: "Add description...",
    titleEmpty: "Untitled",
    writeReply: "Write a reply...",
    writeComment: "Leave a comment...",
  },

  // Bubble-menu toolbar tooltips & buttons
  toolbar: {
    bold: "Bold",
    italic: "Italic",
    strikethrough: "Strikethrough",
    code: "Code",
    link: "Link",
    quote: "Quote",
    list: "List",
    bulletList: "Bullet list",
    orderedList: "Ordered list",
    heading: "Heading",
    heading1: "Heading 1",
    heading2: "Heading 2",
    heading3: "Heading 3",
    normalText: "Normal Text",
    text: "Text",
    mention: "Mention",
    issue: "Issue",
    image: "Image",
    attachment: "Attachment",
  },

  // Link editor (popover for setting/editing URLs)
  link: {
    urlLabel: "URL",
    urlPlaceholder: "https://...",
    apply: "Apply",
    remove: "Remove",
    cancel: "Cancel",
  },

  // Hover card on existing links
  linkHover: {
    copyLink: "Copy link",
    openLink: "Open link",
    copied: "Link copied",
    copyFailed: "Failed to copy link",
  },

  // Image / attachment context-menu titles
  attachment: {
    viewImage: "View image",
    download: "Download",
    copyLink: "Copy link",
    delete: "Delete",
    copied: "Link copied",
    copyFailed: "Failed to copy",
  },

  // Code block actions
  code: {
    copy: "Copy code",
    copied: "Copied",
  },

  // Bubble-menu sub-issue creation actions
  bubble: {
    createSubIssue: "Create sub-issue from selection",
    subIssueCreated: "Created {{identifier}}",
    subIssueFailed: "Failed to create sub-issue",
  },

  // File-drop overlay
  drop: {
    title: "Drop files here",
    description: "Files will be attached to the current item.",
    invalidType: "This file type is not supported.",
  },

  // Mention picker
  mention: {
    allMembers: "All members",
    members: "Members",
    issues: "Issues",
    other: "Other",
    users: "Users",
    noResults: "No results",
    agent: "Agent",
  },

  // Generic upload toasts
  upload: {
    uploading: "Uploading...",
    failed: "Upload failed",
    succeeded: "Uploaded",
  },
} as const;

export default editor;
