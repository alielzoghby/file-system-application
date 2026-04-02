export const FILE_ICONS: Record<string, string> = {
  pdf: "📄",
  doc: "📝",
  docx: "📝",
  xls: "📊",
  xlsx: "📊",
  ppt: "📊",
  pptx: "📊",
  txt: "📃",
  md: "📃",
  png: "🖼️",
  jpg: "🖼️",
  jpeg: "🖼️",
  gif: "🖼️",
  svg: "🖼️",
  webp: "🖼️",
  mp4: "🎬",
  mp3: "🎵",
  wav: "🎵",
  zip: "📦",
  rar: "📦",
  tar: "📦",
  gz: "📦",
  ts: "⚡",
  tsx: "⚡",
  js: "⚡",
  jsx: "⚡",
  json: "📋",
  css: "🎨",
  html: "🌐",
  py: "🐍",
  go: "🔵",
  rs: "🦀",
  java: "☕",
  sh: "💻",
  env: "🔒",
};

export const FILE_COLORS: Record<string, string> = {
  pdf: "text-red-500",
  doc: "text-blue-600",
  docx: "text-blue-600",
  xls: "text-green-600",
  xlsx: "text-green-600",
  png: "text-purple-500",
  jpg: "text-purple-500",
  jpeg: "text-purple-500",
  gif: "text-purple-500",
  svg: "text-pink-500",
  ts: "text-blue-500",
  tsx: "text-cyan-500",
  js: "text-yellow-500",
  jsx: "text-yellow-400",
  json: "text-orange-500",
  css: "text-pink-500",
  html: "text-orange-600",
  py: "text-yellow-600",
  md: "text-gray-500",
  txt: "text-gray-400",
};

export function getFileIcon(extension?: string): string {
  if (!extension) return "📄";
  return FILE_ICONS[extension.toLowerCase()] ?? "📄";
}

export function getFileColor(extension?: string): string {
  if (!extension) return "text-gray-400";
  return FILE_COLORS[extension.toLowerCase()] ?? "text-gray-400";
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function isTextFile(extension?: string): boolean {
  const textExts = ["txt", "md", "ts", "tsx", "js", "jsx", "json", "css", "html", "py", "go", "rs", "java", "sh", "env", "yaml", "yml", "toml", "xml", "csv"];
  return textExts.includes((extension ?? "").toLowerCase());
}
