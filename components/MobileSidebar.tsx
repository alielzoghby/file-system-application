"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { Button } from "./ui/Button";

export function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        icon={<Menu size={16} />}
        onClick={() => setOpen(true)}
        className="lg:hidden"
        aria-label="Open sidebar"
      />

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-64 z-50">
            <div className="h-full bg-zinc-900 flex flex-col">
              <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800">
                <span className="text-sm font-medium text-zinc-300">Explorer</span>
                <Button
                  variant="ghost"
                  size="xs"
                  icon={<X size={14} />}
                  onClick={() => setOpen(false)}
                />
              </div>
              <div className="flex-1 overflow-hidden" onClick={() => setOpen(false)}>
                <Sidebar />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
