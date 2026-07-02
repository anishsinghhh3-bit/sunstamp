import { ProjectStatus } from "@prisma/client";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  NOT_STARTED: "bg-neutral-100 text-neutral-700",
  PERMIT_PREP: "bg-blue-100 text-blue-700",
  SUBMITTED: "bg-indigo-100 text-indigo-700",
  IN_REVIEW: "bg-amber-100 text-amber-700",
  REJECTED: "bg-red-100 text-red-700",
  APPROVED: "bg-green-100 text-green-700",
  INSTALLED: "bg-emerald-100 text-emerald-700",
  CLOSED: "bg-neutral-200 text-neutral-600",
};

const STATUS_LABELS: Record<ProjectStatus, string> = {
  NOT_STARTED: "Not Started",
  PERMIT_PREP: "Permit Prep",
  SUBMITTED: "Submitted",
  IN_REVIEW: "In Review",
  REJECTED: "Rejected",
  APPROVED: "Approved",
  INSTALLED: "Installed",
  CLOSED: "Closed",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

export { STATUS_LABELS };
