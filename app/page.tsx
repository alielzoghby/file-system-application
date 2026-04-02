"use client";
import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Toolbar } from "@/components/Toolbar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FileGrid } from "@/components/FileGrid";
import { StatusBar } from "@/components/StatusBar";
import { MobileSidebar } from "@/components/MobileSidebar";
import { HardDrive } from "lucide-react";

export default function Home() {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-zinc-950">
      {/* Title bar */}
      <header className="h-11 flex items-center gap-3 px-4 border-b border-zinc-800 bg-zinc-900 shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
        </div>
        <div className="flex items-center gap-2 flex-1">
          <MobileSidebar />
          <div className="flex items-center gap-1.5">
            <HardDrive size={14} className="text-violet-400" />
            <span className="text-sm font-semibold text-zinc-200">File Explorer</span>
          </div>
          <div className="hidden sm:flex flex-1 max-w-sm mx-4">
            <Breadcrumbs />
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — hidden on mobile */}
        <div className="hidden lg:flex">
          <Sidebar />
        </div>

        {/* Content area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Mobile breadcrumbs */}
          <div className="sm:hidden flex items-center px-4 py-2 border-b border-zinc-800 bg-zinc-900/60">
            <Breadcrumbs />
          </div>

          <Toolbar />

          <FileGrid />

          <StatusBar />
        </main>
      </div>
    </div>
  );
}
