import React from "react";
import {
  Folder, FolderOpen, FileText, FileCode, FileImage, FileArchive,
  File, Music, Video, FileJson, FileType
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FileIconProps {
  type: "file" | "directory";
  extension?: string;
  open?: boolean;
  size?: number;
  className?: string;
}

const codeExts = ["ts", "tsx", "js", "jsx", "py", "go", "rs", "java", "sh", "html", "css"];
const imageExts = ["png", "jpg", "jpeg", "gif", "svg", "webp", "ico"];
const archiveExts = ["zip", "rar", "tar", "gz", "7z"];
const audioExts = ["mp3", "wav", "ogg", "flac"];
const videoExts = ["mp4", "mov", "avi", "mkv", "webm"];
const textExts = ["txt", "md", "log", "csv"];
const jsonExts = ["json", "yaml", "yml", "toml"];

export function FileIcon({ type, extension, open, size = 16, className }: FileIconProps) {
  if (type === "directory") {
    const Icon = open ? FolderOpen : Folder;
    return <Icon size={size} className={cn("text-amber-400", className)} />;
  }

  const ext = (extension ?? "").toLowerCase();
  const iconClass = cn("shrink-0", className);

  if (codeExts.includes(ext)) return <FileCode size={size} className={cn("text-blue-400", iconClass)} />;
  if (imageExts.includes(ext)) return <FileImage size={size} className={cn("text-purple-400", iconClass)} />;
  if (archiveExts.includes(ext)) return <FileArchive size={size} className={cn("text-orange-400", iconClass)} />;
  if (audioExts.includes(ext)) return <Music size={size} className={cn("text-pink-400", iconClass)} />;
  if (videoExts.includes(ext)) return <Video size={size} className={cn("text-cyan-400", iconClass)} />;
  if (textExts.includes(ext)) return <FileText size={size} className={cn("text-zinc-400", iconClass)} />;
  if (jsonExts.includes(ext)) return <FileJson size={size} className={cn("text-yellow-400", iconClass)} />;
  if (ext === "pdf") return <FileType size={size} className={cn("text-red-400", iconClass)} />;

  return <File size={size} className={cn("text-zinc-500", iconClass)} />;
}
