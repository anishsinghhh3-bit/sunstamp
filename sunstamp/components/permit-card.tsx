"use client";

import { useTransition } from "react";
import { PermitStatus } from "@prisma/client";
import { updatePermitStatus } from "@/app/actions/permits";
import { DocumentUpload } from "@/components/document-upload";
import { DocumentList } from "@/components/document-list";

const STATUS_OPTIONS: { value: PermitStatus; label: string }[] = [
  { value: "DRAFT", label: "Draft" },
  { value: "SUBMITTED", label: "Submitted" },
  { value: "REJECTED", label: "Rejected" },
  { value: "APPROVED", label: "Approved" },
];

type PermitItem = {
  id: string;
  permitType: string;
  status: PermitStatus;
  rejectionReason?: string | null;
};

type DocumentItem = {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  permitId: string | null;
};

export function PermitCard({
  permit,
  projectId,
  documents,
}: {
  permit: PermitItem;
  projectId: string;
  documents: DocumentItem[];
}) {
  const [isPending, startTransition] = useTransition();
  const permitDocs = documents.filter((d) => d.permitId === permit.id);

  function handleStatusChange(newStatus: PermitStatus) {
    let reason: string | undefined;

    if (newStatus === "REJECTED") {
      reason = window.prompt("Why was this permit rejected? (optional)") || undefined;
    }

    startTransition(() =>
      updatePermitStatus(permit.id, newStatus, projectId, reason)
    );
  }

  return (
    <div className="rounded-lg border border-neutral-200 p-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-neutral-900">
          {permit.permitType}
        </span>
        <select
          defaultValue={permit.status}
          disabled={isPending}
          onChange={(e) => handleStatusChange(e.target.value as PermitStatus)}
          className="rounded-lg border border-neutral-300 px-2 py-1 text-xs focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:opacity-50"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {permit.status === "REJECTED" && permit.rejectionReason && (
        <p className="mt-2 rounded-md bg-red-50 px-2 py-1.5 text-xs text-red-700">
          {permit.rejectionReason}
        </p>
      )}

      <div className="mt-2">
        <DocumentUpload projectId={projectId} permitId={permit.id} />
        <DocumentList documents={permitDocs} projectId={projectId} />
      </div>
    </div>
  );
}
