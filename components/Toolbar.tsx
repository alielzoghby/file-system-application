"use client";
import React, { useState } from "react";
import {
  FolderPlus, FilePlus, Trash2, LayoutGrid, List,
  Search, ArrowUpDown, RefreshCw
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  createNode, deleteNodes, setView, setSortBy, setSearchQuery
} from "@/lib/fileSystemSlice";
import {
  selectCurrentDirId, selectSelectedIds, selectView,
  selectSortBy, selectSortOrder, selectSearchQuery
} from "@/lib/selectors";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Tooltip } from "./ui/Tooltip";
import { Modal } from "./ui/Modal";
import { cn } from "@/lib/utils";

export function Toolbar() {
  const dispatch = useAppDispatch();
  const currentDirId = useAppSelector(selectCurrentDirId);
  const selectedIds = useAppSelector(selectSelectedIds);
  const view = useAppSelector(selectView);
  const sortBy = useAppSelector(selectSortBy);
  const sortOrder = useAppSelector(selectSortOrder);
  const searchQuery = useAppSelector(selectSearchQuery);

  const [createModal, setCreateModal] = useState<"file" | "directory" | null>(null);
  const [newName, setNewName] = useState("");
  const [nameError, setNameError] = useState("");

  const handleCreate = () => {
    if (!newName.trim()) {
      setNameError("Name is required");
      return;
    }
    if (!currentDirId) return;
    dispatch(createNode({ name: newName.trim(), type: createModal!, parentId: currentDirId }));
    setCreateModal(null);
    setNewName("");
    setNameError("");
  };

  const handleDelete = () => {
    if (selectedIds.length === 0) return;
    if (confirm(`Delete ${selectedIds.length} item(s)?`)) {
      dispatch(deleteNodes(selectedIds));
    }
  };

  const sortLabels = { name: "Name", date: "Date", type: "Type" };

  return (
    <>
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-sm flex-wrap">
        {/* Left: actions */}
        <div className="flex items-center gap-1">
          <Tooltip content="New File" side="bottom">
            <Button
              variant="ghost"
              size="sm"
              icon={<FilePlus size={14} />}
              onClick={() => { setCreateModal("file"); setNewName(""); setNameError(""); }}
              aria-label="New file"
            >
              <span className="hidden sm:inline">File</span>
            </Button>
          </Tooltip>

          <Tooltip content="New Folder" side="bottom">
            <Button
              variant="ghost"
              size="sm"
              icon={<FolderPlus size={14} />}
              onClick={() => { setCreateModal("directory"); setNewName(""); setNameError(""); }}
              aria-label="New folder"
            >
              <span className="hidden sm:inline">Folder</span>
            </Button>
          </Tooltip>

          {selectedIds.length > 0 && (
            <>
              <div className="w-px h-4 bg-zinc-700 mx-0.5" />
              <Tooltip content={`Delete ${selectedIds.length} item(s)`} side="bottom">
                <Button
                  variant="danger"
                  size="sm"
                  icon={<Trash2 size={14} />}
                  onClick={handleDelete}
                  aria-label="Delete selected"
                >
                  <span className="hidden sm:inline">Delete ({selectedIds.length})</span>
                </Button>
              </Tooltip>
            </>
          )}
        </div>

        {/* Search */}
        <div className="flex-1 min-w-[140px] max-w-xs">
          <Input
            icon={<Search size={12} />}
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            aria-label="Search files"
          />
        </div>

        {/* Right: sort + view */}
        <div className="flex items-center gap-1 ml-auto">
          <div className="flex items-center gap-0.5 bg-zinc-800 rounded-md p-0.5">
            {(["name", "date", "type"] as const).map((s) => (
              <button
                key={s}
                onClick={() => dispatch(setSortBy(s))}
                className={cn(
                  "flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors",
                  sortBy === s
                    ? "bg-zinc-700 text-zinc-100"
                    : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {sortBy === s && (
                  <ArrowUpDown size={10} className={cn(sortOrder === "desc" && "rotate-180")} />
                )}
                {sortLabels[s]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-0.5 bg-zinc-800 rounded-md p-0.5">
            <Tooltip content="List view" side="bottom">
              <button
                onClick={() => dispatch(setView("list"))}
                className={cn(
                  "p-1.5 rounded transition-colors",
                  view === "list"
                    ? "bg-zinc-700 text-zinc-100"
                    : "text-zinc-500 hover:text-zinc-300"
                )}
                aria-label="List view"
              >
                <List size={14} />
              </button>
            </Tooltip>
            <Tooltip content="Grid view" side="bottom">
              <button
                onClick={() => dispatch(setView("grid"))}
                className={cn(
                  "p-1.5 rounded transition-colors",
                  view === "grid"
                    ? "bg-zinc-700 text-zinc-100"
                    : "text-zinc-500 hover:text-zinc-300"
                )}
                aria-label="Grid view"
              >
                <LayoutGrid size={14} />
              </button>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Create Modal */}
      <Modal
        open={!!createModal}
        onClose={() => setCreateModal(null)}
        title={createModal === "file" ? "New File" : "New Folder"}
        size="sm"
      >
        <div className="flex flex-col gap-3">
          <Input
            placeholder={createModal === "file" ? "filename.txt" : "folder-name"}
            value={newName}
            onChange={(e) => { setNewName(e.target.value); setNameError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            error={nameError}
            autoFocus
          />
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" size="sm" onClick={() => setCreateModal(null)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleCreate}>
              Create
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
