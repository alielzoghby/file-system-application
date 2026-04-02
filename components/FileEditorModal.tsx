"use client";
import React, { useState, useEffect } from "react";
import { Save, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { updateFileContent } from "@/lib/fileSystemSlice";
import { selectAllNodes } from "@/lib/selectors";
import { Modal } from "./ui/Modal";
import { Button } from "./ui/Button";
import { FileIcon } from "./FileIcon";
import { isTextFile } from "@/lib/fileUtils";
import { cn } from "@/lib/utils";

interface FileEditorModalProps {
  fileId: string | null;
  onClose: () => void;
}

export function FileEditorModal({ fileId, onClose }: FileEditorModalProps) {
  const dispatch = useAppDispatch();
  const allNodes = useAppSelector(selectAllNodes);

  const file = fileId ? allNodes[fileId] : null;
  const [content, setContent] = useState("");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (file) {
      setContent(file.content ?? "");
      setDirty(false);
    }
  }, [file]);

  const handleSave = () => {
    if (!fileId) return;
    dispatch(updateFileContent({ id: fileId, content }));
    setDirty(false);
    onClose();
  };

  const handleClose = () => {
    if (dirty && !confirm("You have unsaved changes. Discard?")) return;
    onClose();
  };

  if (!file) return null;

  const canEdit = isTextFile(file.extension);

  return (
    <Modal
      open={!!fileId}
      onClose={handleClose}
      title=""
      size="lg"
      className="!max-w-2xl"
    >
      {/* Custom header */}
      <div className="-mx-5 -mt-4 px-5 py-3 border-b border-zinc-700/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileIcon type="file" extension={file.extension} size={16} />
          <span className="text-sm font-medium text-zinc-100">{file.name}</span>
          {dirty && (
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" title="Unsaved changes" />
          )}
        </div>
        <div className="flex items-center gap-1.5">
          {canEdit && (
            <Button
              variant="primary"
              size="sm"
              icon={<Save size={13} />}
              onClick={handleSave}
              disabled={!dirty}
            >
              Save
            </Button>
          )}
          <Button variant="ghost" size="sm" icon={<X size={13} />} onClick={handleClose} />
        </div>
      </div>

      <div className="-mx-5 -mb-4">
        {canEdit ? (
          <textarea
            value={content}
            onChange={(e) => { setContent(e.target.value); setDirty(true); }}
            className={cn(
              "w-full min-h-80 max-h-[60vh] p-4 bg-zinc-950 text-sm font-mono text-zinc-200",
              "resize-none border-none outline-none",
              "placeholder:text-zinc-600"
            )}
            placeholder="Start typing..."
            spellCheck={false}
            aria-label={`Edit ${file.name}`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-48 gap-3 text-zinc-500">
            <FileIcon type="file" extension={file.extension} size={40} />
            <p className="text-sm">Preview not available for .{file.extension} files</p>
          </div>
        )}
      </div>
    </Modal>
  );
}
