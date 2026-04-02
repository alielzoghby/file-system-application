"use client";
import React from "react";
import { ChevronRight, ChevronDown, HardDrive } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { navigateTo, toggleExpanded } from "@/lib/fileSystemSlice";
import { selectAllNodes, selectCurrentDirId, selectExpandedIds } from "@/lib/selectors";
import { ROOT_DIRECTORY_ID } from "@/lib/fileSystemSlice";
import { FileIcon } from "./FileIcon";
import { cn } from "@/lib/utils";

interface TreeNodeProps {
  id: string;
  depth: number;
}

function TreeNode({ id, depth }: TreeNodeProps) {
  const dispatch = useAppDispatch();
  const nodes = useAppSelector(selectAllNodes);
  const currentDirId = useAppSelector(selectCurrentDirId);
  const expandedIds = useAppSelector(selectExpandedIds);

  const node = nodes[id];
  if (!node || node.type !== "directory") return null;

  const isExpanded = expandedIds.includes(id);
  const isActive = currentDirId === id;
  const children = Object.values(nodes).filter(
    (n) => n.parentId === id && n.type === "directory"
  );

  return (
    <div>
      <div
        className={cn(
          "group flex items-center gap-1 py-1 pr-2 rounded-md cursor-pointer select-none transition-colors duration-100",
          isActive
            ? "bg-violet-600/30 text-violet-300"
            : "hover:bg-zinc-700/50 text-zinc-400 hover:text-zinc-200"
        )}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
        onClick={() => dispatch(navigateTo(id))}
      >
        <button
          className="shrink-0 p-0.5 rounded hover:bg-zinc-600/60 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            dispatch(toggleExpanded(id));
          }}
          aria-label={isExpanded ? "Collapse" : "Expand"}
        >
          {children.length > 0 ? (
            isExpanded ? (
              <ChevronDown size={12} className="text-zinc-500" />
            ) : (
              <ChevronRight size={12} className="text-zinc-500" />
            )
          ) : (
            <span className="w-3 h-3 block" />
          )}
        </button>

        <FileIcon type="directory" open={isExpanded && isActive} size={14} />

        <span className="text-xs font-medium truncate flex-1">{node.name}</span>

        {/* file count badge */}
        {(() => {
          const count = Object.values(nodes).filter((n) => n.parentId === id).length;
          return count > 0 ? (
            <span className="text-xs text-zinc-600 group-hover:text-zinc-500 shrink-0">
              {count}
            </span>
          ) : null;
        })()}
      </div>

      {isExpanded && children.map((child) => (
        <TreeNode key={child.id} id={child.id} depth={depth + 1} />
      ))}
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="w-56 flex-shrink-0 bg-zinc-900 border-r border-zinc-800 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-3 py-3 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-zinc-400">
          <HardDrive size={14} />
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Explorer
          </span>
        </div>
      </div>

      {/* Tree */}
      <div className="flex-1 overflow-y-auto py-2 px-1.5 scrollbar-thin">
        <TreeNode id={ROOT_DIRECTORY_ID} depth={0} />
      </div>

      {/* Footer */}
      <div className="px-3 py-2 border-t border-zinc-800">
        <p className="text-xs text-zinc-600">Browser File System</p>
      </div>
    </aside>
  );
}
