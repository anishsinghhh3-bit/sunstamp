"use client";

import { useState, useRef } from "react";
import { Upload, Loader2 } from "lucide-react";
import { createDocument } from "@/app/actions/documents";

const FILE_TYPES = [
  { value: "plan_set", label: "Plan Set" },
  { value: "structural_calc", label: "Structural Calc" },
  { value: "line_diagram", label: "Single-Line Diagram" },
  { value: "other", label: "Other" },
];

export function DocumentUpload({
  projectId,
  permitId,
}: {
  projectId: string;
  permitId?: string;
}) {
  const [isUploading, setIsUploading] = useState(false);
  const [fileType, setFileType] = useState("plan_set");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      await createDocument({
        projectId,
        permitId,
        fileName: data.fileName,
        fileUrl: data.url,
        fileType,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={fileType}
        onChange={(e) => setFileType(e.target.value)}
        disabled={isUploading}
        className="rounded-lg border border-neutral-300 px-2.5 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
      >
        {FILE_TYPES.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>

      <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50">
        {isUploading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Upload className="h-4 w-4" />
        )}
        {isUploading ? "Uploading..." : "Upload file"}
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.png,.jpg,.jpeg"
          onChange={handleFileChange}
          disabled={isUploading}
          className="hidden"
        />
      </label>

      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
