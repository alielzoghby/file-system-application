"use client";
import React, { useState } from "react";
import { FolderOpen, Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { clearSelection } from "@/lib/fileSystemSlice";
import {
  selectCurrentDirChildren, selectView, selectSearchQuery,
  selectCurrentDirId, selectAllNodes
} from "@/lib/selectors";
import { FileCard } from "./FileCard";
import { FileEditorModal } from "./FileEditorModal";
import { cn } from "@/lib/utils";

export function FileGrid() {
  const dispatch = useAppDispatch();
  const children = useAppSelector(selectCurrentDirChildren);
  const view = useAppSelector(selectView);
  const searchQuery = useAppSelector(selectSearchQuery);
  const currentDirId = useAppSelector(selectCurrentDirId);
  const allNodes = useAppSelector(selectAllNodes);

  const [editingFileId, setEditingFileId] = useState<string | null>(null);

  const currentDir = currentDirId ? allNodes[currentDirId] : null;

  const handleBgClick = () => dispatch(clearSelection());

  return (
    <>
      <div
        className="flex-1 overflow-y-auto"
        onClick={handleBgClick}
      >
        {/* Column headers for list view */}
        {view === "list" && children.length > 0 && (
          <div className="flex items-center gap-3 px-4 py-1.5 border-b border-zinc-800/60 sticky top-0 bg-zinc-950/90 backdrop-blur-sm z-10">
            <span className="w-4 shrink-0" />
            <span className="flex-1 text-xs font-medium text-zinc-500 uppercase tracking-wider">Name</span>
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider w-28 text-right hidden sm:block">Modified</span>
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider w-12 text-right hidden md:block">Type</span>
            <span className="w-5 shrink-0" />
          </div>
        )}

        {children.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-zinc-600">
            {searchQuery ? (
              <>
                <Search size={40} strokeWidth={1} />
                <p className="text-sm">No files matching &ldquo;{searchQuery}&rdquo;</p>
              </>
            ) : (
              <>
                <FolderOpen size={40} strokeWidth={1} />
                <p className="text-sm">This folder is empty</p>
                <p className="text-xs text-zinc-700">Use the toolbar to create files or folders</p>
              </>
            )}
          </div>
        ) : (
          <div
            className={cn(
              view === "grid"
                ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-1 p-4"
                : "flex flex-col py-1"
            )}
            onClick={(e) => e.stopPropagation()}
            role={view === "grid" ? "grid" : "table"}
            aria-label={`Contents of ${currentDir?.name ?? "directory"}`}
          >
            {children.map((node) => (
              <FileCard
                key={node.id}
                node={node}
                view={view}
                onOpenEditor={(id) => setEditingFileId(id)}
              />
            ))}
          </div>
        )}
      </div>

      <FileEditorModal
        fileId={editingFileId}
        onClose={() => setEditingFileId(null)}
      />
    </>
  );
}
