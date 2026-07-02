"use client";

import { ProjectStatus } from "@prisma/client";
import { updateProjectStatus } from "@/app/actions/projects";
import { STATUS_LABELS } from "@/components/status-badge";
import { useTransition } from "react";

export function StatusSelect({
  projectId,
  currentStatus,
}: {
  projectId: string;
  currentStatus: ProjectStatus;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      defaultValue={currentStatus}
      disabled={isPending}
      onChange={(e) => {
        const newStatus = e.target.value as ProjectStatus;
        startTransition(() => {
          updateProjectStatus(projectId, newStatus);
        });
      }}
      className="rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:opacity-50"
    >
      {Object.entries(STATUS_LABELS).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
