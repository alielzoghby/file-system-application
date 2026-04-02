"use client";
import React from "react";
import { useAppSelector } from "@/lib/hooks";
import {
  selectCurrentDirChildren, selectSelectedIds,
  selectAllNodes, selectCurrentDirId, selectSearchQuery
} from "@/lib/selectors";

export function StatusBar() {
  const children = useAppSelector(selectCurrentDirChildren);
  const selectedIds = useAppSelector(selectSelectedIds);
  const allNodes = useAppSelector(selectAllNodes);
  const currentDirId = useAppSelector(selectCurrentDirId);
  const searchQuery = useAppSelector(selectSearchQuery);

  const dirs = children.filter((n) => n.type === "directory").length;
  const files = children.filter((n) => n.type === "file").length;
  const total = Object.keys(allNodes).length - 1; // excluding root

  return (
    <div className="h-7 flex items-center justify-between px-4 border-t border-zinc-800 bg-zinc-900 text-xs text-zinc-500 shrink-0">
      <div className="flex items-center gap-3">
        {searchQuery ? (
          <span>{children.length} result(s) for &ldquo;{searchQuery}&rdquo;</span>
        ) : (
          <>
            <span>{dirs} folder{dirs !== 1 ? "s" : ""}</span>
            <span className="text-zinc-700">•</span>
            <span>{files} file{files !== 1 ? "s" : ""}</span>
          </>
        )}
        {selectedIds.length > 0 && (
          <>
            <span className="text-zinc-700">•</span>
            <span className="text-violet-400">{selectedIds.length} selected</span>
          </>
        )}
      </div>
      <div>
        <span>{total} total items</span>
      </div>
    </div>
  );
}
