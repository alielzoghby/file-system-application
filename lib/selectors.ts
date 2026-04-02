import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "./store";
import { FileNode } from "./fileSystemSlice";

export const selectAllNodes = (state: RootState) => state.fileSystem.nodes;
export const selectCurrentDirId = (state: RootState) => state.fileSystem.currentDirectoryId;
export const selectSelectedIds = (state: RootState) => state.fileSystem.selectedIds;
export const selectExpandedIds = (state: RootState) => state.fileSystem.expandedIds;
export const selectSearchQuery = (state: RootState) => state.fileSystem.searchQuery;
export const selectView = (state: RootState) => state.fileSystem.view;
export const selectSortBy = (state: RootState) => state.fileSystem.sortBy;
export const selectSortOrder = (state: RootState) => state.fileSystem.sortOrder;
export const selectRenamingId = (state: RootState) => state.fileSystem.renamingId;

export const selectCurrentDirChildren = createSelector(
  selectAllNodes,
  selectCurrentDirId,
  selectSearchQuery,
  selectSortBy,
  selectSortOrder,
  (nodes, currentDirId, query, sortBy, sortOrder) => {
    let children: FileNode[];

    if (query.trim()) {
      children = Object.values(nodes).filter(
        (n) =>
          n.type === "file" &&
          n.name.toLowerCase().includes(query.toLowerCase())
      );
    } else {
      children = Object.values(nodes).filter((n) => n.parentId === currentDirId);
    }

    children.sort((a, b) => {
      // Directories first
      if (a.type !== b.type) return a.type === "directory" ? -1 : 1;

      let cmp = 0;
      if (sortBy === "name") cmp = a.name.localeCompare(b.name);
      else if (sortBy === "date") cmp = a.updatedAt - b.updatedAt;
      else if (sortBy === "type") cmp = (a.extension || "").localeCompare(b.extension || "");

      return sortOrder === "asc" ? cmp : -cmp;
    });

    return children;
  }
);

export const selectBreadcrumbs = createSelector(
  selectAllNodes,
  selectCurrentDirId,
  (nodes, currentDirId) => {
    const crumbs: FileNode[] = [];
    let id: string | null = currentDirId;

    while (id) {
      const node = nodes[id];
      if (!node) break;
      crumbs.unshift(node);
      id = node.parentId;
    }

    return crumbs;
  }
);

export const selectTreeNodes = createSelector(selectAllNodes, (nodes) =>
  Object.values(nodes).filter((n) => n.type === "directory")
);
