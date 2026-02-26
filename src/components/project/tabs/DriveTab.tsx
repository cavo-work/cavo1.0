import { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Image,
  FolderOpen,
  Download,
  ExternalLink,
  Upload,
  ArrowLeft,
  Trash2,
  File,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface DriveTabProps {
  projectId?: string;
  driveFolderUrl?: string | null;
}

const DEFAULT_FOLDERS = ["Reports", "Audit Exports", "Client Assets"];
const BUCKET = "project-files";

function getFileIcon(name: string) {
  const ext = name.split(".").pop()?.toLowerCase() || "";
  if (["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext)) return Image;
  if (["pdf", "doc", "docx", "txt", "csv", "xlsx"].includes(ext)) return FileText;
  return File;
}

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

// Demo files shown when using slug-based demo projects
const demoFiles = [
  { name: "Korta_Jan2026_Report.pdf", folder: "Reports", type: "PDF", size: "1.2 MB", modified: "2 Feb 2026", url: "https://drive.google.com/file/d/demo-korta-jan-report/view" },
  { name: "Korta_Dec2025_Report.pdf", folder: "Reports", type: "PDF", size: "1.1 MB", modified: "3 Jan 2026", url: "https://drive.google.com/file/d/demo-korta-dec-report/view" },
  { name: "audit_export_18feb.csv", folder: "Audit Exports", type: "CSV", size: "45 KB", modified: "18 Feb 2026", url: "https://docs.google.com/spreadsheets/d/demo-audit-export/edit" },
  { name: "homepage_hero_original.jpg", folder: "Client Assets", type: "Image", size: "3.2 MB", modified: "10 Jan 2026", url: "https://drive.google.com/file/d/demo-hero-original/view" },
  { name: "homepage_hero_optimised.webp", folder: "Client Assets", type: "Image", size: "195 KB", modified: "20 Feb 2026", url: "https://drive.google.com/file/d/demo-hero-optimised/view" },
  { name: "keyword_research_q1.xlsx", folder: "Audit Exports", type: "Spreadsheet", size: "89 KB", modified: "15 Jan 2026", url: "https://docs.google.com/spreadsheets/d/demo-keyword-research/edit" },
  { name: "competitor_analysis.pdf", folder: "Reports", type: "PDF", size: "2.4 MB", modified: "12 Jan 2026", url: "https://drive.google.com/file/d/demo-competitor-analysis/view" },
];

interface StorageFile {
  name: string;
  id: string | null;
  created_at: string;
  metadata: Record<string, unknown> | null;
}

function isRealProjectId(id?: string) {
  return id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

export function DriveTab({ projectId, driveFolderUrl }: DriveTabProps) {
  const [currentFolder, setCurrentFolder] = useState<string | null>(null);
  const [files, setFiles] = useState<StorageFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const isReal = isRealProjectId(projectId);

  const loadFiles = useCallback(async () => {
    if (!projectId || !isReal) return;
    setLoading(true);
    const folderPath = currentFolder ? `${projectId}/${currentFolder}` : projectId;
    const { data, error } = await supabase.storage.from(BUCKET).list(folderPath, {
      sortBy: { column: "created_at", order: "desc" },
    });
    if (error) {
      toast.error("Failed to load files");
      setLoading(false);
      return;
    }
    const filtered = (data || []).filter(
      (f) => f.name !== ".keep" && f.name !== ".emptyFolderPlaceholder"
    );
    setFiles(filtered as unknown as StorageFile[]);
    setLoading(false);
  }, [projectId, currentFolder, isReal]);

  useEffect(() => {
    if (isReal) loadFiles();
  }, [loadFiles, isReal]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || !projectId || !isReal) return;
    setUploading(true);
    const folder = currentFolder || "Client Assets";
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      const path = `${projectId}/${folder}/${file.name}`;
      const { error } = await supabase.storage.from(BUCKET).upload(path, file, { upsert: true });
      if (error) toast.error(`Failed to upload ${file.name}`);
    }
    toast.success(`${fileList.length} file(s) uploaded`);
    setUploading(false);
    e.target.value = "";
    loadFiles();
  };

  const getPublicUrl = (fileName: string) => {
    const folder = currentFolder ? `${projectId}/${currentFolder}` : projectId;
    const { data } = supabase.storage.from(BUCKET).getPublicUrl(`${folder}/${fileName}`);
    return data.publicUrl;
  };

  const handleDownload = (fileName: string) => {
    const url = getPublicUrl(fileName);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.target = "_blank";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDelete = async (fileName: string) => {
    if (!projectId || !isReal) return;
    const folder = currentFolder ? `${projectId}/${currentFolder}` : projectId;
    const { error } = await supabase.storage.from(BUCKET).remove([`${folder}/${fileName}`]);
    if (error) {
      toast.error("Failed to delete file");
    } else {
      toast.success("File deleted");
      loadFiles();
    }
  };

  // Get demo files for a specific folder or all
  const getDemoFiles = (folder?: string | null) => {
    const list = folder ? demoFiles.filter((f) => f.folder === folder) : demoFiles;
    return list;
  };

  // ─── Inside a folder ───
  if (currentFolder) {
    const folderFiles = isReal ? files : getDemoFiles(currentFolder).map((f) => ({
      name: f.name, id: f.name, created_at: "", metadata: null,
    }));
    const demoLookup = Object.fromEntries(demoFiles.map((f) => [f.name, f]));

    return (
      <div className="max-w-[1200px] mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentFolder(null)} className="text-zinc-400 hover:text-zinc-600 transition-colors">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="text-[13px] text-zinc-400 cursor-pointer hover:text-zinc-500" onClick={() => setCurrentFolder(null)}>Drive</span>
            <span className="text-zinc-300">/</span>
            <span className="text-[13px] font-semibold text-zinc-500">{currentFolder}</span>
          </div>
          {isReal && (
            <label>
              <input type="file" multiple className="hidden" onChange={handleUpload} disabled={uploading} />
              <Button size="sm" className="h-8 bg-coral hover:bg-coral-light text-white text-[13px] gap-1.5 cursor-pointer" asChild>
                <span><Upload className="h-3.5 w-3.5" /> {uploading ? "Uploading…" : "Upload"}</span>
              </Button>
            </label>
          )}
        </div>

        <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-[13px] text-zinc-400">Loading files…</div>
          ) : folderFiles.length === 0 ? (
            <div className="p-8 text-center">
              <FolderOpen className="h-8 w-8 text-zinc-300 mx-auto mb-2" />
              <p className="text-[13px] text-zinc-400">This folder is empty</p>
              <p className="text-[12px] text-zinc-300 mt-1">Upload files using the button above</p>
            </div>
          ) : (
            <div className="divide-y divide-[#f4f4f4]">
              {folderFiles.map((f) => {
                const Icon = getFileIcon(f.name);
                const demo = demoLookup[f.name];
                const size = isReal
                  ? (f.metadata as Record<string, unknown>)?.size ? formatBytes(Number((f.metadata as Record<string, unknown>).size)) : ""
                  : demo?.size || "";
                const date = isReal
                  ? f.created_at ? new Date(f.created_at).toLocaleDateString("en-IE", { day: "numeric", month: "short", year: "numeric" }) : ""
                  : demo?.modified || "";
                const url = isReal ? getPublicUrl(f.name) : (demoLookup[f.name]?.url || "#");

                return (
                  <div key={f.name} className="p-3.5 px-5 hover:bg-zinc-50/50 transition-colors flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-4 w-4 text-zinc-400" />
                    </div>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-0 group"
                      onClick={(e) => { if (!isReal && !demoLookup[f.name]?.url) e.preventDefault(); }}
                    >
                      <h4 className="text-[13px] font-medium text-zinc-500 truncate group-hover:text-coral transition-colors">{f.name}</h4>
                      <p className="text-[11px] text-zinc-400">{size}{size && date ? " · " : ""}{date}</p>
                    </a>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <a href={url} target="_blank" rel="noopener noreferrer"
                        className="p-1.5 rounded-md text-zinc-300 hover:text-coral hover:bg-zinc-50 transition-colors"
                        title="Open in new tab"
                        onClick={(e) => { if (!isReal && !demoLookup[f.name]?.url) e.preventDefault(); }}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      {isReal && (
                        <>
                          <button onClick={() => handleDownload(f.name)} className="p-1.5 rounded-md text-zinc-300 hover:text-coral hover:bg-zinc-50 transition-colors" title="Download">
                            <Download className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => handleDelete(f.name)} className="p-1.5 rounded-md text-zinc-300 hover:text-red-500 hover:bg-zinc-50 transition-colors" title="Delete">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    );
  }

  // ─── Root view: folders + recent files ───
  const allFiles = isReal ? files : demoFiles.map((f) => ({
    name: f.name, id: f.name, created_at: "", metadata: null, _demo: f,
  }));
  const demoLookup = Object.fromEntries(demoFiles.map((f) => [f.name, f]));

  return (
    <div className="max-w-[1200px] mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-[13px] font-semibold text-zinc-500">Project files</h3>
          {driveFolderUrl && (
            <a
              href={driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-zinc-400 hover:text-coral transition-colors flex items-center gap-1"
            >
              <ExternalLink className="h-3 w-3" />
              Open in Google Drive
            </a>
          )}
        </div>
        {isReal && (
          <label>
            <input type="file" multiple className="hidden" onChange={handleUpload} disabled={uploading} />
            <Button size="sm" variant="outline" className="h-8 text-[13px] text-zinc-500 border-zinc-200 gap-1.5 cursor-pointer" asChild>
              <span><Upload className="h-3.5 w-3.5" /> {uploading ? "Uploading…" : "Upload files"}</span>
            </Button>
          </label>
        )}
      </div>

      {/* Folders grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {DEFAULT_FOLDERS.map((f) => {
          const count = isReal ? 0 : getDemoFiles(f).length;
          return (
            <Card key={f} onClick={() => setCurrentFolder(f)}
              className="shadow-sm border-[#f4f4f4] hover:shadow-md hover:border-zinc-200 transition-all cursor-pointer">
              <div className="p-4 px-5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-coral/10 flex items-center justify-center flex-shrink-0">
                  <FolderOpen className="h-4 w-4 text-coral" />
                </div>
                <div>
                  <h4 className="text-[13px] font-semibold text-zinc-500">{f}</h4>
                  <p className="text-[12px] text-zinc-400">{count > 0 ? `${count} items` : "Click to browse"}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent files */}
      <Card className="shadow-sm border-[#f4f4f4] overflow-hidden">
        <div className="p-4 border-b border-[#f4f4f4]">
          <h3 className="text-[13px] font-semibold text-zinc-500">Recent files</h3>
        </div>
        {loading ? (
          <div className="p-8 text-center text-[13px] text-zinc-400">Loading…</div>
        ) : allFiles.length === 0 ? (
          <div className="p-6 text-center text-[13px] text-zinc-400">No files yet</div>
        ) : (
          <div className="divide-y divide-[#f4f4f4]">
            {(isReal ? allFiles : demoFiles).map((f) => {
              const fileName = "name" in f ? f.name : "";
              const Icon = getFileIcon(fileName);
              const demo = demoLookup[fileName];
              const size = isReal
                ? ""
                : demo?.size || "";
              const date = isReal ? "" : demo?.modified || "";
              const folder = demo?.folder || "";
              const url = isReal ? getPublicUrl(fileName) : demo?.url || "#";

              return (
                <a
                  key={fileName}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 px-5 hover:bg-zinc-50/50 cursor-pointer transition-colors flex items-center gap-3 no-underline"
                  onClick={(e) => { if (!isReal && !demo?.url) e.preventDefault(); }}
                >
                  <div className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-4 w-4 text-zinc-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[13px] font-medium text-zinc-500 truncate">{fileName}</h4>
                    <p className="text-[11px] text-zinc-400">
                      {folder}{folder && size ? " · " : ""}{size}{(folder || size) && date ? " · " : ""}{date}
                    </p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-300 hover:text-coral transition-colors flex-shrink-0" />
                </a>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
