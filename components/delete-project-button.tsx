"use client";

import { deleteProject } from "@/app/actions/projects";
import { Trash2 } from "lucide-react";

export function DeleteProjectButton({ projectId }: { projectId: string }) {
  return (
    <button
      onClick={() => {
        if (confirm("Delete this project? This cannot be undone.")) {
          deleteProject(projectId);
        }
      }}
      className="flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
    >
      <Trash2 className="h-4 w-4" />
      Delete
    </button>
  );
}
