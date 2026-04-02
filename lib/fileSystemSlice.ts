import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FileType = "file" | "directory";

export interface FileNode {
  id: string;
  name: string;
  type: FileType;
  parentId: string | null;
  content?: string;
  createdAt: number;
  updatedAt: number;
  extension?: string;
}

export interface FileSystemState {
  nodes: Record<string, FileNode>;
  currentDirectoryId: string | null;
  selectedIds: string[];
  expandedIds: string[];
  clipboardIds: string[];
  clipboardAction: "copy" | "cut" | null;
  searchQuery: string;
  view: "grid" | "list";
  sortBy: "name" | "date" | "type";
  sortOrder: "asc" | "desc";
  renamingId: string | null;
}

function makeId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

const ROOT_ID = "root";

const initialNodes: Record<string, FileNode> = {
  [ROOT_ID]: {
    id: ROOT_ID,
    name: "Root",
    type: "directory",
    parentId: null,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
};

// Seed some demo data
const seed = () => {
  const nodes: Record<string, FileNode> = { ...initialNodes };

  const dirs = [
    { id: "dir-docs", name: "Documents", parentId: ROOT_ID },
    { id: "dir-pics", name: "Pictures", parentId: ROOT_ID },
    { id: "dir-proj", name: "Projects", parentId: ROOT_ID },
    { id: "dir-proj-web", name: "Web App", parentId: "dir-proj" },
    { id: "dir-proj-api", name: "API", parentId: "dir-proj" },
  ];

  dirs.forEach((d) => {
    nodes[d.id] = {
      id: d.id,
      name: d.name,
      type: "directory",
      parentId: d.parentId,
      createdAt: Date.now() - Math.random() * 1e9,
      updatedAt: Date.now() - Math.random() * 1e6,
    };
  });

  const files = [
    { id: "f1", name: "README.md", parentId: ROOT_ID, content: "# Welcome\nThis is the root README." },
    { id: "f2", name: "resume.pdf", parentId: "dir-docs", content: "" },
    { id: "f3", name: "notes.txt", parentId: "dir-docs", content: "Some important notes." },
    { id: "f4", name: "photo.png", parentId: "dir-pics", content: "" },
    { id: "f5", name: "wallpaper.jpg", parentId: "dir-pics", content: "" },
    { id: "f6", name: "index.tsx", parentId: "dir-proj-web", content: "export default function App() { return <div>Hello</div>; }" },
    { id: "f7", name: "styles.css", parentId: "dir-proj-web", content: "body { margin: 0; }" },
    { id: "f8", name: "server.ts", parentId: "dir-proj-api", content: "import express from 'express';" },
    { id: "f9", name: "package.json", parentId: "dir-proj", content: '{"name":"project","version":"1.0.0"}' },
  ];

  files.forEach((f) => {
    const ext = f.name.includes(".") ? f.name.split(".").pop() : undefined;
    nodes[f.id] = {
      id: f.id,
      name: f.name,
      type: "file",
      parentId: f.parentId,
      content: f.content,
      extension: ext,
      createdAt: Date.now() - Math.random() * 1e9,
      updatedAt: Date.now() - Math.random() * 1e6,
    };
  });

  return nodes;
};

const initialState: FileSystemState = {
  nodes: seed(),
  currentDirectoryId: ROOT_ID,
  selectedIds: [],
  expandedIds: [ROOT_ID],
  clipboardIds: [],
  clipboardAction: null,
  searchQuery: "",
  view: "list",
  sortBy: "name",
  sortOrder: "asc",
  renamingId: null,
};

const fileSystemSlice = createSlice({
  name: "fileSystem",
  initialState,
  reducers: {
    navigateTo(state, action: PayloadAction<string>) {
      state.currentDirectoryId = action.payload;
      state.selectedIds = [];
      state.searchQuery = "";
    },

    toggleExpanded(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.expandedIds.includes(id)) {
        state.expandedIds = state.expandedIds.filter((x) => x !== id);
      } else {
        state.expandedIds.push(id);
      }
    },

    selectNode(state, action: PayloadAction<{ id: string; multi: boolean }>) {
      const { id, multi } = action.payload;
      if (multi) {
        if (state.selectedIds.includes(id)) {
          state.selectedIds = state.selectedIds.filter((x) => x !== id);
        } else {
          state.selectedIds.push(id);
        }
      } else {
        state.selectedIds = [id];
      }
    },

    clearSelection(state) {
      state.selectedIds = [];
    },

    createNode(state, action: PayloadAction<{ name: string; type: FileType; parentId: string }>) {
      const { name, type, parentId } = action.payload;
      const id = makeId();
      const ext = type === "file" && name.includes(".") ? name.split(".").pop() : undefined;
      state.nodes[id] = {
        id,
        name,
        type,
        parentId,
        content: type === "file" ? "" : undefined,
        extension: ext,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
    },

    deleteNodes(state, action: PayloadAction<string[]>) {
      const toDelete = new Set<string>();

      const collect = (id: string) => {
        toDelete.add(id);
        Object.values(state.nodes).forEach((n) => {
          if (n.parentId === id) collect(n.id);
        });
      };

      action.payload.forEach(collect);
      toDelete.forEach((id) => delete state.nodes[id]);
      state.selectedIds = state.selectedIds.filter((id) => !toDelete.has(id));

      if (state.currentDirectoryId && toDelete.has(state.currentDirectoryId)) {
        state.currentDirectoryId = ROOT_ID;
      }
    },

    renameNode(state, action: PayloadAction<{ id: string; name: string }>) {
      const { id, name } = action.payload;
      if (state.nodes[id]) {
        state.nodes[id].name = name;
        state.nodes[id].updatedAt = Date.now();
        if (state.nodes[id].type === "file" && name.includes(".")) {
          state.nodes[id].extension = name.split(".").pop();
        }
      }
      state.renamingId = null;
    },

    startRename(state, action: PayloadAction<string>) {
      state.renamingId = action.payload;
    },

    cancelRename(state) {
      state.renamingId = null;
    },

    updateFileContent(state, action: PayloadAction<{ id: string; content: string }>) {
      const { id, content } = action.payload;
      if (state.nodes[id]) {
        state.nodes[id].content = content;
        state.nodes[id].updatedAt = Date.now();
      }
    },

    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },

    setView(state, action: PayloadAction<"grid" | "list">) {
      state.view = action.payload;
    },

    setSortBy(state, action: PayloadAction<"name" | "date" | "type">) {
      if (state.sortBy === action.payload) {
        state.sortOrder = state.sortOrder === "asc" ? "desc" : "asc";
      } else {
        state.sortBy = action.payload;
        state.sortOrder = "asc";
      }
    },

    moveNodes(state, action: PayloadAction<{ ids: string[]; targetId: string }>) {
      const { ids, targetId } = action.payload;
      ids.forEach((id) => {
        if (state.nodes[id] && state.nodes[targetId]?.type === "directory") {
          state.nodes[id].parentId = targetId;
          state.nodes[id].updatedAt = Date.now();
        }
      });
      state.clipboardIds = [];
      state.clipboardAction = null;
    },
  },
});

export const {
  navigateTo,
  toggleExpanded,
  selectNode,
  clearSelection,
  createNode,
  deleteNodes,
  renameNode,
  startRename,
  cancelRename,
  updateFileContent,
  setSearchQuery,
  setView,
  setSortBy,
  moveNodes,
} = fileSystemSlice.actions;

export const ROOT_DIRECTORY_ID = ROOT_ID;
export default fileSystemSlice.reducer;
