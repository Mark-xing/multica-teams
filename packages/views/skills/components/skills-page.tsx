"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useDefaultLayout } from "react-resizable-panels";
import {
  Sparkles,
  Plus,
  Trash2,
  Save,
  AlertCircle,
  Download,
  FolderUp,
  FileText,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import type { Skill, CreateSkillRequest, UpdateSkillRequest } from "@multica/core/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@multica/ui/components/ui/dialog";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@multica/ui/components/ui/resizable";
import { Tooltip, TooltipTrigger, TooltipContent } from "@multica/ui/components/ui/tooltip";
import { Badge } from "@multica/ui/components/ui/badge";
import { Button } from "@multica/ui/components/ui/button";
import { Input } from "@multica/ui/components/ui/input";
import { Label } from "@multica/ui/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@multica/ui/components/ui/tabs";
import { toast } from "sonner";
import { Skeleton } from "@multica/ui/components/ui/skeleton";
import { api } from "@multica/core/api";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useWorkspaceId } from "@multica/core/hooks";
import { useT } from "@multica/core/i18n";
import { skillListOptions, workspaceKeys } from "@multica/core/workspace/queries";
import JSZip from "jszip";

import { PageHeader } from "../../layout/page-header";
import { FileTree } from "./file-tree";
import { FileViewer } from "./file-viewer";

// ---------------------------------------------------------------------------
// Helpers: read folder entries from drag-and-drop or file input
// ---------------------------------------------------------------------------

/**
 * Sanitize a string into a safe filename — strip path separators, control
 * chars, and trailing dots/spaces (Windows quirks). Falls back to "skill"
 * if the result is empty.
 */
function safeFilename(name: string): string {
  const cleaned = name
    .replace(/[\\/:*?"<>|\x00-\x1f]/g, "_")
    .replace(/[. ]+$/, "")
    .trim();
  return cleaned || "skill";
}

/**
 * Trigger a browser download for an in-memory blob. Cleans up the object
 * URL on next tick to avoid leaking when the user keeps the page open.
 */
function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

/** Parse YAML frontmatter from a SKILL.md file. */
function parseFrontmatter(content: string): { name: string; description: string } {
  const result = { name: "", description: "" };
  if (!content.startsWith("---")) return result;
  const end = content.indexOf("---", 3);
  if (end < 0) return result;
  const fm = content.slice(3, end);
  for (const line of fm.split("\n")) {
    const trimmed = line.trim();
    if (trimmed.startsWith("name:")) {
      result.name = trimmed.slice(5).trim().replace(/^["']|["']$/g, "");
    } else if (trimmed.startsWith("description:")) {
      result.description = trimmed.slice(12).trim().replace(/^["']|["']$/g, "");
    }
  }
  return result;
}

/** Known binary file extensions to skip (not exhaustive but covers common cases). */
const BINARY_EXTENSIONS = new Set([
  "png", "jpg", "jpeg", "gif", "bmp", "ico", "webp", "avif", "svg",
  "mp3", "mp4", "wav", "ogg", "webm", "mov", "avi",
  "zip", "gz", "tar", "bz2", "7z", "rar",
  "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx",
  "woff", "woff2", "ttf", "otf", "eot",
  "exe", "dll", "so", "dylib", "o", "a",
  "pyc", "pyo", "class", "jar",
  "sqlite", "db", "sqlite3",
  "bin", "dat",
]);

/** Check if a filename has a known binary extension. */
function isBinaryFile(name: string): boolean {
  const dot = name.lastIndexOf(".");
  if (dot < 0) return false;
  return BINARY_EXTENSIONS.has(name.slice(dot + 1).toLowerCase());
}

/** Check if string content contains null bytes (binary indicator). */
function containsNullBytes(content: string): boolean {
  return content.includes("\0");
}

/** Recursively read all files from a DataTransferItem (webkitGetAsEntry). */
async function readEntryRecursive(
  entry: FileSystemEntry,
  basePath: string,
): Promise<{ path: string; content: string }[]> {
  // Skip hidden files/dirs (.DS_Store, .git, etc.) and OS junk.
  if (entry.name.startsWith(".") || entry.name === "__MACOSX" || entry.name === "Thumbs.db") {
    return [];
  }
  if (entry.isFile) {
    // Skip known binary files by extension.
    if (isBinaryFile(entry.name)) return [];
    const file = await new Promise<File>((resolve, reject) => {
      (entry as FileSystemFileEntry).file(resolve, reject);
    });
    // Skip large files (> 512KB likely not a skill text file).
    if (file.size > 512 * 1024) return [];
    const content = await file.text();
    // Skip if content contains null bytes (binary data that slipped through).
    if (containsNullBytes(content)) return [];
    const relPath = basePath ? `${basePath}/${entry.name}` : entry.name;
    return [{ path: relPath, content }];
  }
  if (entry.isDirectory) {
    const dirReader = (entry as FileSystemDirectoryEntry).createReader();
    const entries = await new Promise<FileSystemEntry[]>((resolve, reject) => {
      const all: FileSystemEntry[] = [];
      const readBatch = () => {
        dirReader.readEntries((batch) => {
          if (batch.length === 0) { resolve(all); return; }
          all.push(...batch);
          readBatch();
        }, reject);
      };
      readBatch();
    });
    const subPath = basePath ? `${basePath}/${entry.name}` : entry.name;
    const results: { path: string; content: string }[] = [];
    for (const child of entries) {
      results.push(...(await readEntryRecursive(child, subPath)));
    }
    return results;
  }
  return [];
}

/** Read files from an <input type="file" webkitdirectory> event. */
async function readInputFiles(fileList: FileList): Promise<{ path: string; content: string }[]> {
  const results: { path: string; content: string }[] = [];
  for (const file of Array.from(fileList)) {
    const name = file.name;
    // Skip hidden, binary, large files.
    if (name.startsWith(".") || isBinaryFile(name) || file.size > 512 * 1024) continue;
    const content = await file.text();
    if (containsNullBytes(content)) continue;
    results.push({ path: file.webkitRelativePath || name, content });
  }
  return results;
}

/** Parsed skill folder data. */
interface ParsedSkillFolder {
  name: string;
  description: string;
  content: string; // SKILL.md body
  files: { path: string; content: string }[]; // supporting files
  folderName: string;
  totalFiles: number;
}

/** Parse a flat list of files (with paths) into a skill structure. */
function parseSkillFolder(rawFiles: { path: string; content: string }[]): ParsedSkillFolder | null {
  if (rawFiles.length === 0) return null;

  // Detect common prefix (the folder name).
  const firstSlash = rawFiles[0]!.path.indexOf("/");
  const folderPrefix = firstSlash > 0 ? rawFiles[0]!.path.slice(0, firstSlash + 1) : "";
  const folderName = folderPrefix ? folderPrefix.replace(/\/$/, "") : "skill";

  // Strip the folder prefix from all paths.
  const files = rawFiles.map((f) => ({
    path: folderPrefix ? f.path.slice(folderPrefix.length) : f.path,
    content: f.content,
  }));

  // Find SKILL.md (case-insensitive).
  const skillMdIdx = files.findIndex((f) => f.path.toLowerCase() === "skill.md");
  const skillMd = skillMdIdx >= 0 ? files[skillMdIdx]! : null;

  // Parse frontmatter for name and description.
  const fm = skillMd ? parseFrontmatter(skillMd.content) : { name: "", description: "" };

  // Supporting files = everything except SKILL.md, LICENSE, and OS junk.
  const supportingFiles = files.filter(
    (f) => {
      const lower = f.path.toLowerCase();
      const name = lower.split("/").pop() ?? "";
      // Skip SKILL.md itself, license files, and OS/IDE junk.
      if (lower === "skill.md" || lower === "license" || lower === "license.txt" || lower === "license.md") return false;
      if (name.startsWith(".")) return false; // .DS_Store, .git, .gitignore, etc.
      if (lower.includes("__macosx")) return false;
      if (name === "thumbs.db" || name === "desktop.ini") return false;
      return true;
    },
  );

  return {
    name: fm.name || folderName,
    description: fm.description,
    content: skillMd?.content ?? "",
    files: supportingFiles,
    folderName,
    totalFiles: rawFiles.length,
  };
}

// ---------------------------------------------------------------------------
// Create Skill Dialog
// ---------------------------------------------------------------------------

function CreateSkillDialog({
  onClose,
  onCreate,
  onImport,
}: {
  onClose: () => void;
  onCreate: (data: CreateSkillRequest) => Promise<void>;
  onImport: (url: string) => Promise<void>;
}) {
  const { t } = useT("common");
  const [tab, setTab] = useState<"create" | "import" | "upload">("create");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [importUrl, setImportUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [importError, setImportError] = useState("");

  // Upload state
  const [dragOver, setDragOver] = useState(false);
  const [parsedSkill, setParsedSkill] = useState<ParsedSkillFolder | null>(null);
  const [uploadError, setUploadError] = useState("");
  const folderInputRef = useRef<HTMLInputElement>(null);

  const detectedSource = (() => {
    const url = importUrl.trim().toLowerCase();
    if (url.includes("clawhub.ai")) return "clawhub" as const;
    if (url.includes("skills.sh")) return "skills.sh" as const;
    return null;
  })();

  const handleCreate = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      await onCreate({ name: name.trim(), description: description.trim() });
      onClose();
    } catch {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    if (!importUrl.trim()) return;
    setLoading(true);
    setImportError("");
    try {
      await onImport(importUrl.trim());
      onClose();
    } catch (err) {
      setImportError(err instanceof Error ? err.message : t("skills.importFailed"));
      setLoading(false);
    }
  };

  // --- Upload handlers ---

  const processFiles = useCallback(async (rawFiles: { path: string; content: string }[]) => {
    setUploadError("");
    const parsed = parseSkillFolder(rawFiles);
    if (!parsed) {
      setUploadError(t("skills.parseFolderError"));
      return;
    }
    setParsedSkill(parsed);
  }, [t]);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    setUploadError("");
    setParsedSkill(null);

    const items = e.dataTransfer.items;
    if (!items || items.length === 0) return;

    try {
      const allFiles: { path: string; content: string }[] = [];
      for (let i = 0; i < items.length; i++) {
        const entry = items[i]?.webkitGetAsEntry?.();
        if (entry) {
          allFiles.push(...(await readEntryRecursive(entry, "")));
        }
      }
      await processFiles(allFiles);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : t("skills.failedToReadFolder"));
    }
  }, [processFiles, t]);

  const handleFolderInput = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setParsedSkill(null);
    setUploadError("");
    try {
      const files = await readInputFiles(e.target.files);
      await processFiles(files);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : t("skills.failedToReadFolder"));
    }
    // Reset input so the same folder can be re-selected.
    e.target.value = "";
  }, [processFiles, t]);

  const handleUploadSubmit = async () => {
    if (!parsedSkill) return;
    setLoading(true);
    setUploadError("");
    try {
      await onCreate({
        name: parsedSkill.name,
        description: parsedSkill.description,
        content: parsedSkill.content,
        files: parsedSkill.files,
      });
      onClose();
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : t("skills.uploadFailed"));
      setLoading(false);
    }
  };

  return (
    <Dialog open onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("skills.addWorkspaceSkill")}</DialogTitle>
          <DialogDescription>
            {t("skills.addWorkspaceSkillDescription")}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={tab} onValueChange={(v) => setTab(v as "create" | "import" | "upload")}>
          <TabsList className="w-full">
            <TabsTrigger value="create" className="flex-1">
              <Plus className="mr-1.5 h-3 w-3" />
              {t("skills.tabCreate")}
            </TabsTrigger>
            <TabsTrigger value="import" className="flex-1">
              <Download className="mr-1.5 h-3 w-3" />
              {t("skills.tabImport")}
            </TabsTrigger>
            <TabsTrigger value="upload" className="flex-1">
              <FolderUp className="mr-1.5 h-3 w-3" />
              {t("skills.tabUpload")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="space-y-4 mt-4 min-h-[180px]">
            <div>
              <Label className="text-xs text-muted-foreground">{t("skills.nameLabel")}</Label>
              <Input
                autoFocus
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("skills.namePlaceholder")}
                className="mt-1"
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">{t("skills.descriptionLabel")}</Label>
              <Input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t("skills.descriptionPlaceholder")}
                className="mt-1"
              />
            </div>
          </TabsContent>

          <TabsContent value="import" className="space-y-4 mt-4 min-h-[180px]">
            <div>
              <Label className="text-xs text-muted-foreground">{t("skills.skillUrlLabel")}</Label>
              <Input
                autoFocus
                type="text"
                value={importUrl}
                onChange={(e) => { setImportUrl(e.target.value); setImportError(""); }}
                placeholder={t("skills.skillUrlPlaceholder")}
                className="mt-1"
                onKeyDown={(e) => e.key === "Enter" && handleImport()}
              />
            </div>

            {/* Supported sources — highlight on detection */}
            <div>
              <p className="text-xs text-muted-foreground mb-2">{t("skills.supportedSources")}</p>
              <div className="grid grid-cols-2 gap-2">
                <div className={`rounded-lg border px-3 py-2.5 transition-colors ${
                  detectedSource === "clawhub"
                    ? "border-primary bg-primary/5"
                    : ""
                }`}>
                  <div className="text-xs font-medium">ClawHub</div>
                  <div className="mt-0.5 truncate text-[11px] text-muted-foreground font-mono">
                    clawhub.ai/owner/skill
                  </div>
                </div>
                <div className={`rounded-lg border px-3 py-2.5 transition-colors ${
                  detectedSource === "skills.sh"
                    ? "border-primary bg-primary/5"
                    : ""
                }`}>
                  <div className="text-xs font-medium">Skills.sh</div>
                  <div className="mt-0.5 truncate text-[11px] text-muted-foreground font-mono">
                    skills.sh/owner/repo/skill
                  </div>
                </div>
              </div>
            </div>

            {importError && (
              <div className="flex items-center gap-2 rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {importError}
              </div>
            )}
          </TabsContent>

          <TabsContent value="upload" className="space-y-4 mt-4 min-h-[180px]">
            {/* Hidden folder input */}
            <input
              ref={folderInputRef}
              type="file"
              className="hidden"
              {...{ webkitdirectory: "", directory: "" } as React.InputHTMLAttributes<HTMLInputElement>}
              onChange={handleFolderInput}
            />

            {!parsedSkill ? (
              /* Drop zone */
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => folderInputRef.current?.click()}
                className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-8 cursor-pointer transition-colors ${
                  dragOver
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground/40 hover:bg-muted/30"
                }`}
              >
                <FolderUp className={`h-8 w-8 ${dragOver ? "text-primary" : "text-muted-foreground/40"}`} />
                <p className="mt-3 text-sm font-medium text-foreground">
                  {dragOver ? t("skills.dropFolderHere") : t("skills.dragDropFolder")}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t("skills.clickToBrowse")}
                </p>
              </div>
            ) : (
              /* Parsed skill preview */
              <div className="space-y-3">
                <div className="flex items-start gap-3 rounded-lg border bg-muted/30 px-3 py-3 overflow-hidden">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <div className="text-sm font-medium truncate">{parsedSkill.name}</div>
                    {parsedSkill.description && (
                      <div className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                        {parsedSkill.description}
                      </div>
                    )}
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        SKILL.md {parsedSkill.content ? "✓" : t("skills.skillMdMissing")}
                      </span>
                      {parsedSkill.files.length > 0 && (
                        <span>{t("skills.extraFiles", { count: parsedSkill.files.length })}</span>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => { setParsedSkill(null); setUploadError(""); }}
                    className="text-muted-foreground shrink-0"
                  >
                    {t("skills.change")}
                  </Button>
                </div>

                {/* File list preview */}
                {parsedSkill.files.length > 0 && (
                  <div className="max-h-28 overflow-y-auto rounded-md border bg-background p-2">
                    <div className="text-[11px] font-medium text-muted-foreground mb-1 px-1">
                      {t("skills.supportingFiles")}
                    </div>
                    {parsedSkill.files.map((f) => (
                      <div key={f.path} className="flex items-center gap-1.5 px-1 py-0.5 text-xs text-muted-foreground">
                        <FileText className="h-3 w-3 shrink-0 opacity-50" />
                        <span className="truncate font-mono text-[11px]">{f.path}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {uploadError && (
              <div className="flex items-center gap-2 rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {uploadError}
              </div>
            )}
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>{t("actions.cancel")}</Button>
          {tab === "create" ? (
            <Button onClick={handleCreate} disabled={loading || !name.trim()}>
              {loading ? t("skills.creating") : t("actions.create")}
            </Button>
          ) : tab === "import" ? (
            <Button onClick={handleImport} disabled={loading || !importUrl.trim()}>
              {loading ? (
                detectedSource === "clawhub"
                  ? t("skills.importingFromClawhub")
                  : detectedSource === "skills.sh"
                    ? t("skills.importingFromSkillsSh")
                    : t("skills.importing")
              ) : (
                <>
                  <Download className="mr-1.5 h-3 w-3" />
                  {t("skills.tabImport")}
                </>
              )}
            </Button>
          ) : (
            <Button onClick={handleUploadSubmit} disabled={loading || !parsedSkill}>
              {loading ? (
                <>
                  <Loader2 className="mr-1.5 h-3 w-3 animate-spin" />
                  {t("skills.uploading")}
                </>
              ) : (
                <>
                  <FolderUp className="mr-1.5 h-3 w-3" />
                  {t("skills.uploadSkill")}
                </>
              )}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Skill List Item
// ---------------------------------------------------------------------------

function SkillListItem({
  skill,
  isSelected,
  onClick,
}: {
  skill: Skill;
  isSelected: boolean;
  onClick: () => void;
}) {
  const { t } = useT("common");
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
        isSelected ? "bg-accent" : "hover:bg-accent/50"
      }`}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Sparkles className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">{skill.name}</div>
        {skill.description && (
          <div className="mt-0.5 truncate text-xs text-muted-foreground">
            {skill.description}
          </div>
        )}
      </div>
      {(skill.files?.length ?? 0) > 0 && (
        <Badge variant="secondary">
          {t("skills.fileCount", { count: skill.files.length })}
        </Badge>
      )}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Helpers: virtual file list for the tree
// ---------------------------------------------------------------------------

const SKILL_MD = "SKILL.md";

/** Merge skill.content (as SKILL.md) + skill.files into a single map */
function buildFileMap(
  content: string,
  files: { path: string; content: string }[],
): Map<string, string> {
  const map = new Map<string, string>();
  map.set(SKILL_MD, content);
  for (const f of files) {
    if (f.path.trim()) map.set(f.path, f.content);
  }
  return map;
}

// ---------------------------------------------------------------------------
// Add File Dialog
// ---------------------------------------------------------------------------

function AddFileDialog({
  existingPaths,
  onClose,
  onAdd,
}: {
  existingPaths: string[];
  onClose: () => void;
  onAdd: (path: string) => void;
}) {
  const { t } = useT("common");
  const [path, setPath] = useState("");
  const duplicate = existingPaths.includes(path.trim());

  return (
    <Dialog open onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="max-w-sm" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle className="text-sm font-semibold">{t("skills.addFile")}</DialogTitle>
          <DialogDescription className="text-xs">
            {t("skills.addFileDescription")}
          </DialogDescription>
        </DialogHeader>
        <div>
          <Label className="text-xs text-muted-foreground">{t("skills.filePathLabel")}</Label>
          <Input
            autoFocus
            type="text"
            value={path}
            onChange={(e) => setPath(e.target.value)}
            placeholder={t("skills.filePathPlaceholder")}
            className="mt-1 font-mono text-sm"
            onKeyDown={(e) => {
              if (e.key === "Enter" && path.trim() && !duplicate) {
                onAdd(path.trim());
                onClose();
              }
            }}
          />
          {duplicate && (
            <p className="mt-1 text-xs text-destructive">{t("skills.fileAlreadyExists")}</p>
          )}
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>{t("actions.cancel")}</Button>
          <Button
            disabled={!path.trim() || duplicate}
            onClick={() => { onAdd(path.trim()); onClose(); }}
          >
            {t("actions.add")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Skill Detail — file-browser layout
// ---------------------------------------------------------------------------

function SkillDetail({
  skill,
  onUpdate,
  onDelete,
}: {
  skill: Skill;
  onUpdate: (id: string, data: UpdateSkillRequest) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const { t } = useT("common");
  const qc = useQueryClient();
  const wsId = useWorkspaceId();
  const [name, setName] = useState(skill.name);
  const [description, setDescription] = useState(skill.description);
  const [content, setContent] = useState(skill.content);
  const [files, setFiles] = useState<{ path: string; content: string }[]>(
    (skill.files ?? []).map((f) => ({ path: f.path, content: f.content })),
  );
  const [selectedPath, setSelectedPath] = useState(SKILL_MD);
  const [saving, setSaving] = useState(false);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [showAddFile, setShowAddFile] = useState(false);

  // Sync basic fields from store updates
  useEffect(() => {
    setName(skill.name);
    setDescription(skill.description);
    setContent(skill.content);
  }, [skill.id, skill.name, skill.description, skill.content]);

  // Fetch full skill (with files) on selection change
  useEffect(() => {
    setSelectedPath(SKILL_MD);
    setLoadingFiles(true);
    api.getSkill(skill.id).then((full) => {
      qc.invalidateQueries({ queryKey: workspaceKeys.skills(wsId) });
      setFiles((full.files ?? []).map((f) => ({ path: f.path, content: f.content })));
    }).catch((e) => {
      toast.error(e instanceof Error ? e.message : t("skills.failedToLoadFiles"));
    }).finally(() => setLoadingFiles(false));
  }, [skill.id, qc, wsId, t]);

  // Build the virtual file map
  const fileMap = useMemo(() => buildFileMap(content, files), [content, files]);
  const filePaths = useMemo(() => Array.from(fileMap.keys()), [fileMap]);
  const selectedContent = fileMap.get(selectedPath) ?? "";

  const isDirty =
    name !== skill.name ||
    description !== skill.description ||
    content !== skill.content ||
    JSON.stringify(files) !==
      JSON.stringify((skill.files ?? []).map((f) => ({ path: f.path, content: f.content })));

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(skill.id, {
        name: name.trim(),
        description: description.trim(),
        content,
        files: files.filter((f) => f.path.trim()),
      });
    } catch {
      // toast handled by parent
    } finally {
      setSaving(false);
    }
  };

  const handleFileContentChange = (newContent: string) => {
    if (selectedPath === SKILL_MD) {
      setContent(newContent);
    } else {
      setFiles((prev) =>
        prev.map((f) =>
          f.path === selectedPath ? { ...f, content: newContent } : f,
        ),
      );
    }
  };

  const handleAddFile = (path: string) => {
    setFiles((prev) => [...prev, { path, content: "" }]);
    setSelectedPath(path);
  };

  const handleDeleteFile = () => {
    if (selectedPath === SKILL_MD) return;
    setFiles((prev) => prev.filter((f) => f.path !== selectedPath));
    setSelectedPath(SKILL_MD);
  };

  /**
   * Download the current skill as a folder bundle. Uses the same content
   * the user is editing (not the persisted server copy), so unsaved local
   * edits are included — matches what the user sees in the file tree.
   *
   * - Single file (just SKILL.md, no auxiliary files): downloads SKILL.md
   *   directly so the user can drop it into any text editor without
   *   unzipping.
   * - Multiple files: zips everything (SKILL.md at the root + every entry
   *   in `files` at its declared path) and downloads `<skill-name>.zip`.
   *
   * Generates the bundle entirely client-side — no extra round-trip to
   * the server, and the user keeps any in-flight edits.
   */
  const handleDownload = async () => {
    const safeName = safeFilename(name);
    try {
      const aux = files.filter((f) => f.path.trim());
      if (aux.length === 0) {
        downloadBlob(new Blob([content], { type: "text/markdown" }), `${safeName}.md`);
      } else {
        const zip = new JSZip();
        zip.file(SKILL_MD, content);
        for (const f of aux) zip.file(f.path, f.content);
        const blob = await zip.generateAsync({ type: "blob" });
        downloadBlob(blob, `${safeName}.zip`);
      }
      toast.success(t("skills.downloaded"));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t("skills.downloadFailed"));
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
            <Sparkles className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="grid grid-cols-2 gap-3 flex-1 min-w-0">
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-8 text-sm font-medium"
              placeholder={t("skills.skillNamePlaceholder")}
            />
            <Input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="h-8 text-sm"
              placeholder={t("skills.skillDescriptionPlaceholder")}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 ml-3">
          {isDirty && (
            <Button onClick={handleSave} disabled={saving || !name.trim()} size="xs">
              <Save className="h-3 w-3" />
              {saving ? t("skills.saving") : t("actions.save")}
            </Button>
          )}
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={handleDownload}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Download className="h-3 w-3" />
                </Button>
              }
            />
            <TooltipContent>{t("skills.downloadSkill")}</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => setConfirmDelete(true)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              }
            />
            <TooltipContent>{t("skills.deleteSkill")}</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* File browser: tree + viewer */}
      <div className="flex flex-1 min-h-0">
        {/* File tree */}
        <div className="w-52 shrink-0 border-r flex flex-col">
          <div className="flex h-10 items-center justify-between border-b px-3">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t("skills.filesLabel")}
            </span>
            <div className="flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setShowAddFile(true)}
                      className="text-muted-foreground"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                  }
                />
                <TooltipContent>{t("skills.addFileTooltip")}</TooltipContent>
              </Tooltip>
              {selectedPath !== SKILL_MD && (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={handleDeleteFile}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    }
                  />
                  <TooltipContent>{t("skills.deleteFile")}</TooltipContent>
                </Tooltip>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {loadingFiles ? (
              <div className="p-3 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ) : (
              <FileTree
                filePaths={filePaths}
                selectedPath={selectedPath}
                onSelect={setSelectedPath}
              />
            )}
          </div>
        </div>

        {/* File viewer */}
        <div className="flex-1 min-w-0">
          {loadingFiles ? (
            <div className="p-4 space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
          <FileViewer
            key={selectedPath}
            path={selectedPath}
            content={selectedContent}
            onChange={handleFileContentChange}
          />
          )}
        </div>
      </div>

      {/* Add file dialog */}
      {showAddFile && (
        <AddFileDialog
          existingPaths={filePaths}
          onClose={() => setShowAddFile(false)}
          onAdd={handleAddFile}
        />
      )}

      {/* Delete Confirmation */}
      {confirmDelete && (
        <Dialog open onOpenChange={(v) => { if (!v) setConfirmDelete(false); }}>
          <DialogContent className="max-w-sm" showCloseButton={false}>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                <AlertCircle className="h-5 w-5 text-destructive" />
              </div>
              <DialogHeader className="flex-1 gap-1">
                <DialogTitle className="text-sm font-semibold">{t("skills.deleteSkillTitle")}</DialogTitle>
                <DialogDescription className="text-xs">
                  {t("skills.deleteSkillDescription", { name: skill.name })}
                </DialogDescription>
              </DialogHeader>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
                {t("actions.cancel")}
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  setConfirmDelete(false);
                  onDelete(skill.id);
                }}
              >
                {t("actions.delete")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function SkillsPage() {
  const { t } = useT("common");
  const qc = useQueryClient();
  const wsId = useWorkspaceId();
  const { data: skills = [], isLoading } = useQuery(skillListOptions(wsId));
  const [selectedId, setSelectedId] = useState<string>("");
  const [showCreate, setShowCreate] = useState(false);
  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: "multica_skills_layout",
  });

  useEffect(() => {
    if (skills.length > 0 && !selectedId) {
      setSelectedId(skills[0]!.id);
    }
  }, [skills, selectedId]);

  const handleCreate = async (data: CreateSkillRequest) => {
    const skill = await api.createSkill(data);
    qc.invalidateQueries({ queryKey: workspaceKeys.skills(wsId) });
    setSelectedId(skill.id);
    toast.success(t("skills.skillCreated"));
  };

  const handleImport = async (url: string) => {
    const skill = await api.importSkill({ url });
    qc.invalidateQueries({ queryKey: workspaceKeys.skills(wsId) });
    setSelectedId(skill.id);
    toast.success(t("skills.skillImported"));
  };

  const handleUpdate = async (id: string, data: UpdateSkillRequest) => {
    try {
      await api.updateSkill(id, data);
      qc.invalidateQueries({ queryKey: workspaceKeys.skills(wsId) });
      toast.success(t("skills.skillSaved"));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t("skills.failedToSaveSkill"));
      throw e;
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteSkill(id);
      if (selectedId === id) {
        const remaining = skills.filter((s) => s.id !== id);
        setSelectedId(remaining[0]?.id ?? "");
      }
      qc.invalidateQueries({ queryKey: workspaceKeys.skills(wsId) });
      toast.success(t("skills.skillDeleted"));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t("skills.failedToDeleteSkill"));
    }
  };

  const selected = skills.find((s) => s.id === selectedId) ?? null;

  if (isLoading) {
    return (
      <div className="flex flex-1 min-h-0">
        {/* List skeleton */}
        <div className="w-72 border-r">
          <div className="flex h-12 items-center justify-between border-b px-4">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-6 w-6 rounded" />
          </div>
          <div className="divide-y">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3">
                <Skeleton className="h-8 w-8 rounded-lg" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-3 w-40" />
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Detail skeleton */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-3 border-b px-4 py-3">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-8 w-56" />
          </div>
          <div className="flex flex-1 min-h-0">
            <div className="w-52 border-r p-3 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="flex-1 p-4 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="flex-1 min-h-0"
      defaultLayout={defaultLayout}
      onLayoutChanged={onLayoutChanged}
    >
      <ResizablePanel id="list" defaultSize={280} minSize={240} maxSize={400} groupResizeBehavior="preserve-pixel-size">
        {/* Left column — skill list */}
        <div className="overflow-y-auto h-full border-r">
          <PageHeader className="justify-between">
            <h1 className="text-sm font-semibold">{t("skills.title")}</h1>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setShowCreate(true)}
                  >
                    <Plus className="h-4 w-4 text-muted-foreground" />
                  </Button>
                }
              />
              <TooltipContent side="bottom">{t("skills.createSkillTooltip")}</TooltipContent>
            </Tooltip>
          </PageHeader>
          {skills.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-12">
              <Sparkles className="h-8 w-8 text-muted-foreground/40" />
              <p className="mt-3 text-sm text-muted-foreground">{t("skills.noWorkspaceSkills")}</p>
              <p className="mt-1 text-xs text-muted-foreground text-center max-w-[280px]">
                {t("skills.noWorkspaceSkillsDescription")}
              </p>
              <Button
                onClick={() => setShowCreate(true)}
                size="xs"
                className="mt-3"
              >
                <Plus className="h-3 w-3" />
                {t("skills.createSkill")}
              </Button>
            </div>
          ) : (
            <div className="divide-y">
              {skills.map((skill) => (
                <SkillListItem
                  key={skill.id}
                  skill={skill}
                  isSelected={skill.id === selectedId}
                  onClick={() => setSelectedId(skill.id)}
                />
              ))}
            </div>
          )}
        </div>
      </ResizablePanel>

      <ResizableHandle />

      <ResizablePanel id="detail" minSize="50%">
        {/* Right column — skill detail */}
        <div className="flex-1 overflow-hidden h-full">
          {selected ? (
            <SkillDetail
              key={selected.id}
              skill={selected}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
              <Sparkles className="h-10 w-10 text-muted-foreground/30" />
              <p className="mt-3 text-sm">{t("skills.selectSkillToView")}</p>
              <p className="mt-1 text-xs text-center max-w-[260px]">
                {t("skills.workspaceSkillsSupplement")}
              </p>
              <Button
                onClick={() => setShowCreate(true)}
                size="xs"
                className="mt-3"
              >
                <Plus className="h-3 w-3" />
                {t("skills.createSkill")}
              </Button>
            </div>
          )}
        </div>
      </ResizablePanel>

      {showCreate && (
        <CreateSkillDialog
          onClose={() => setShowCreate(false)}
          onCreate={handleCreate}
          onImport={handleImport}
        />
      )}
    </ResizablePanelGroup>
  );
}
