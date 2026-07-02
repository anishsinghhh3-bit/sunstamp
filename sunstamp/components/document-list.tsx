"use client";

import { FileText, ExternalLink, Trash2 } from "lucide-react";
import { deleteDocument } from "@/app/actions/documents";

const FILE_TYPE_LABELS: Record<string, string> = {
  plan_set: "Plan Set",
  structural_calc: "Structural Calc",
  line_diagram: "Single-Line Diagram",
  other: "Other",
};

type DocumentItem = {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
};

export function DocumentList({
  documents,
  projectId,
}: {
  documents: DocumentItem[];
  projectId: string;
}) {
  if (documents.length === 0) {
    return (
      <p className="mt-2 text-sm text-neutral-500">No files uploaded yet.</p>
    );
  }

  return (
    <ul className="mt-3 divide-y">
      {documents.map((doc) => (
        <li key={doc.id} className="flex items-center justify-between py-2">
          <a
            href={doc.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-neutral-700 hover:text-amber-600"
          >
            <FileText className="h-4 w-4 text-neutral-400" />
            {doc.fileName}
            <span className="text-xs text-neutral-400">
              ({FILE_TYPE_LABELS[doc.fileType] || doc.fileType})
            </span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <button
            onClick={() => {
              if (confirm("Delete this file?")) {
                deleteDocument(doc.id, projectId);
              }
            }}
            className="text-neutral-400 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </li>
      ))}
    </ul>
  );
}
