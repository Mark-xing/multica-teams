/**
 * `editor` namespace — Simplified Chinese.
 * 编辑器气泡菜单、链接悬浮卡、附件操作、文件拖入提示、占位文本。
 */

const editor = {
  titleAriaFallback: "标题",

  placeholders: {
    addDescription: "添加描述…",
    titleEmpty: "无标题",
    writeReply: "写一条回复…",
    writeComment: "发表评论…",
  },

  toolbar: {
    bold: "加粗",
    italic: "斜体",
    strikethrough: "删除线",
    code: "代码",
    link: "链接",
    quote: "引用",
    list: "列表",
    bulletList: "无序列表",
    orderedList: "有序列表",
    heading: "标题",
    heading1: "一级标题",
    heading2: "二级标题",
    heading3: "三级标题",
    normalText: "正文",
    text: "正文",
    mention: "提及",
    issue: "Issue",
    image: "图片",
    attachment: "附件",
  },

  link: {
    urlLabel: "网址",
    urlPlaceholder: "https://...",
    apply: "应用",
    remove: "移除",
    cancel: "取消",
  },

  linkHover: {
    copyLink: "复制链接",
    openLink: "打开链接",
    copied: "已复制链接",
    copyFailed: "无法复制链接",
  },

  attachment: {
    viewImage: "查看图片",
    download: "下载",
    copyLink: "复制链接",
    delete: "删除",
    copied: "已复制链接",
    copyFailed: "无法复制",
  },

  code: {
    copy: "复制代码",
    copied: "已复制",
  },

  bubble: {
    createSubIssue: "从选区创建子任务",
    subIssueCreated: "已创建 {{identifier}}",
    subIssueFailed: "创建子任务失败",
  },

  drop: {
    title: "将文件拖入此处",
    description: "文件将作为附件上传到当前内容。",
    invalidType: "不支持该文件类型。",
  },

  mention: {
    allMembers: "全部成员",
    members: "成员",
    issues: "任务",
    other: "其他",
    users: "用户",
    noResults: "无结果",
    agent: "智能体",
  },

  upload: {
    uploading: "上传中…",
    failed: "上传失败",
    succeeded: "已上传",
  },
} as const;

export default editor;
