"use client";
import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ContextMenuItem {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  danger?: boolean;
  separator?: boolean;
  disabled?: boolean;
}

interface ContextMenuProps {
  x: number;
  y: number;
  items: ContextMenuItem[];
  onClose: () => void;
}

export function ContextMenu({ x, y, items, onClose }: ContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", keyHandler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", keyHandler);
    };
  }, [onClose]);

  // Adjust position to stay within viewport
  const style: React.CSSProperties = {
    position: "fixed",
    left: Math.min(x, window.innerWidth - 200),
    top: Math.min(y, window.innerHeight - items.length * 36 - 16),
    zIndex: 1000,
  };

  return (
    <div
      ref={ref}
      style={style}
      className="w-48 bg-zinc-800 border border-zinc-700/80 rounded-lg shadow-2xl shadow-black/50 py-1 overflow-hidden"
      role="menu"
    >
      {items.map((item, i) => (
        <React.Fragment key={i}>
          {item.separator && i > 0 && (
            <div className="my-1 border-t border-zinc-700/60" />
          )}
          <button
            className={cn(
              "w-full flex items-center gap-2.5 px-3 py-1.5 text-sm transition-colors",
              item.danger
                ? "text-red-400 hover:bg-red-500/10 hover:text-red-300"
                : "text-zinc-300 hover:bg-zinc-700/80 hover:text-zinc-100",
              item.disabled && "opacity-40 cursor-not-allowed pointer-events-none"
            )}
            onClick={() => {
              item.onClick();
              onClose();
            }}
            role="menuitem"
            disabled={item.disabled}
          >
            {item.icon && <span className="opacity-70">{item.icon}</span>}
            {item.label}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
}
