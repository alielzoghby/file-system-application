"use client";
import React from "react";
import { ChevronRight, Home } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { navigateTo } from "@/lib/fileSystemSlice";
import { selectBreadcrumbs } from "@/lib/selectors";
import { cn } from "@/lib/utils";

export function Breadcrumbs() {
  const dispatch = useAppDispatch();
  const crumbs = useAppSelector(selectBreadcrumbs);

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-0.5 overflow-x-auto scrollbar-none"
    >
      {crumbs.map((node, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <React.Fragment key={node.id}>
            {i === 0 ? (
              <button
                onClick={() => dispatch(navigateTo(node.id))}
                className={cn(
                  "flex items-center gap-1 px-1.5 py-0.5 rounded text-xs transition-colors",
                  isLast
                    ? "text-zinc-100 font-medium cursor-default"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700/60"
                )}
                aria-current={isLast ? "page" : undefined}
              >
                <Home size={12} />
                <span>{node.name}</span>
              </button>
            ) : (
              <button
                onClick={() => !isLast && dispatch(navigateTo(node.id))}
                className={cn(
                  "px-1.5 py-0.5 rounded text-xs transition-colors whitespace-nowrap",
                  isLast
                    ? "text-zinc-100 font-medium cursor-default"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700/60"
                )}
                aria-current={isLast ? "page" : undefined}
              >
                {node.name}
              </button>
            )}
            {!isLast && (
              <ChevronRight size={12} className="text-zinc-600 shrink-0" />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
