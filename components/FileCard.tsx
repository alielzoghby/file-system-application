"use client";
import React, { useState, useRef, useEffect } from "react";
import { MoreVertical, Pencil, Trash2, FolderOpen, FileEdit } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  selectNode, navigateTo, deleteNodes, startRename,
  renameNode, cancelRename
} from "@/lib/fileSystemSlice";
import { selectSelectedIds, selectRenamingId } from "@/lib/selectors";
import { FileNode } from "@/lib/fileSystemSlice";
import { FileIcon } from "./FileIcon";
import { ContextMenu, ContextMenuItem } from "./ui/ContextMenu";
import { formatDate } from "@/lib/fileUtils";
import { cn } from "@/lib/utils";

interface FileCardProps {
  node: FileNode;
  view: "grid" | "list";
  onOpenEditor: (id: string) => void;
}

export function FileCard({ node, view, onOpenEditor }: FileCardProps) {
  const dispatch = useAppDispatch();
  const selectedIds = useAppSelector(selectSelectedIds);
  const renamingId = useAppSelector(selectRenamingId);

  const isSelected = selectedIds.includes(node.id);
  const isRenaming = renamingId === node.id;

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [renameValue, setRenameValue] = useState(node.name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isRenaming) {
      setRenameValue(node.name);
      setTimeout(() => inputRef.current?.select(), 50);
    }
  }, [isRenaming, node.name]);

  const handleClick = (e: React.MouseEvent) => {
    if (isRenaming) return;
    dispatch(selectNode({ id: node.id, multi: e.ctrlKey || e.metaKey }));
  };

  const handleDoubleClick = () => {
    if (node.type === "directory") {
      dispatch(navigateTo(node.id));
    } else {
      onOpenEditor(node.id);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isSelected) dispatch(selectNode({ id: node.id, multi: false }));
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleRenameSubmit = () => {
    if (renameValue.trim() && renameValue !== node.name) {
      dispatch(renameNode({ id: node.id, name: renameValue.trim() }));
    } else {
      dispatch(cancelRename());
    }
  };

  const menuItems: ContextMenuItem[] = [
    ...(node.type === "directory"
      ? [{ label: "Open", icon: <FolderOpen size={13} />, onClick: () => dispatch(navigateTo(node.id)) }]
      : [{ label: "Edit", icon: <FileEdit size={13} />, onClick: () => onOpenEditor(node.id) }]),
    {
      label: "Rename",
      icon: <Pencil size={13} />,
      onClick: () => dispatch(startRename(node.id)),
    },
    {
      label: "Delete",
      icon: <Trash2 size={13} />,
      onClick: () => dispatch(deleteNodes([node.id])),
      danger: true,
      separator: true,
    },
  ];

  if (view === "list") {
    return (
      <>
        <div
          className={cn(
            "group flex items-center gap-3 px-4 py-2 cursor-pointer select-none transition-colors rounded-sm",
            isSelected ? "bg-violet-600/20 text-violet-200" : "hover:bg-zinc-800/60 text-zinc-300"
          )}
          onClick={handleClick}
          onDoubleClick={handleDoubleClick}
          onContextMenu={handleContextMenu}
          role="row"
          aria-selected={isSelected}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleDoubleClick();
            if (e.key === "F2") dispatch(startRename(node.id));
          }}
        >
          <FileIcon type={node.type} extension={node.extension} size={16} />

          {isRenaming ? (
            <input
              ref={inputRef}
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onBlur={handleRenameSubmit}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleRenameSubmit();
                if (e.key === "Escape") dispatch(cancelRename());
                e.stopPropagation();
              }}
              className="flex-1 bg-zinc-700 border border-violet-500 rounded px-1.5 py-0.5 text-sm text-zinc-100 outline-none"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <span className="flex-1 text-sm font-medium truncate">{node.name}</span>
          )}

          <span className="text-xs text-zinc-500 w-28 text-right shrink-0 hidden sm:block">
            {formatDate(node.updatedAt)}
          </span>

          {node.extension && (
            <span className="text-xs text-zinc-600 uppercase w-12 text-right shrink-0 hidden md:block">
              {node.extension}
            </span>
          )}

          <button
            className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-zinc-600 transition-all"
            onClick={(e) => { e.stopPropagation(); setContextMenu({ x: e.clientX, y: e.clientY }); }}
            aria-label="More options"
          >
            <MoreVertical size={13} className="text-zinc-400" />
          </button>
        </div>

        {contextMenu && (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            items={menuItems}
            onClose={() => setContextMenu(null)}
          />
        )}
      </>
    );
  }

  // Grid view
  return (
    <>
      <div
        className={cn(
          "group relative flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer select-none transition-all duration-150 border",
          isSelected
            ? "bg-violet-600/20 border-violet-500/50 text-violet-200"
            : "hover:bg-zinc-800/80 border-transparent hover:border-zinc-700/60 text-zinc-300"
        )}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onContextMenu={handleContextMenu}
        role="gridcell"
        aria-selected={isSelected}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleDoubleClick();
          if (e.key === "F2") dispatch(startRename(node.id));
        }}
      >
        <button
          className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-zinc-600 transition-all"
          onClick={(e) => { e.stopPropagation(); setContextMenu({ x: e.clientX, y: e.clientY }); }}
          aria-label="More options"
        >
          <MoreVertical size={12} className="text-zinc-400" />
        </button>

        <div className="mt-1">
          <FileIcon type={node.type} extension={node.extension} size={32} />
        </div>

        {isRenaming ? (
          <input
            ref={inputRef}
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onBlur={handleRenameSubmit}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRenameSubmit();
              if (e.key === "Escape") dispatch(cancelRename());
              e.stopPropagation();
            }}
            className="w-full bg-zinc-700 border border-violet-500 rounded px-1.5 py-0.5 text-xs text-center text-zinc-100 outline-none"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className="text-xs font-medium text-center truncate w-full px-1 leading-tight">
            {node.name}
          </span>
        )}
      </div>

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={menuItems}
          onClose={() => setContextMenu(null)}
        />
      )}
    </>
  );
}
