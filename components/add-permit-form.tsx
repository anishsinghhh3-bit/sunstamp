"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { createPermit } from "@/app/actions/permits";

const PERMIT_TYPES = ["Building", "Electrical", "Fire", "Mechanical"];

export function AddPermitForm({ projectId }: { projectId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1.5 text-sm font-medium text-amber-600 hover:underline"
      >
        <Plus className="h-3.5 w-3.5" />
        Add permit
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {PERMIT_TYPES.map((type) => (
        <button
          key={type}
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await createPermit(projectId, type);
              setIsOpen(false);
            })
          }
          className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm hover:border-amber-400 hover:bg-amber-50 disabled:opacity-50"
        >
          {type}
        </button>
      ))}
      <button
        onClick={() => setIsOpen(false)}
        className="text-sm text-neutral-400 hover:text-neutral-600"
      >
        Cancel
      </button>
    </div>
  );
}
