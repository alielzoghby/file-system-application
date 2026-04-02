"use client";
import React, { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
};

export function Modal({ open, onClose, title, children, className, size = "md" }: ModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={cn(
          "relative w-full bg-zinc-900 border border-zinc-700/80 rounded-xl shadow-2xl shadow-black/60",
          sizes[size],
          className
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-700/60">
          <h2 className="text-sm font-semibold text-zinc-100">{title}</h2>
          <Button variant="ghost" size="xs" icon={<X size={14} />} onClick={onClose} aria-label="Close modal" />
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
}
