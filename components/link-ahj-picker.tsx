"use client";

import { useState, useTransition } from "react";
import { Search } from "lucide-react";
import { searchAHJs, linkProjectToAHJ } from "@/app/actions/ahj";
import { AHJ } from "@prisma/client";

export function LinkAHJPicker({ projectId }: { projectId: string }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AHJ[]>([]);
  const [isPending, startTransition] = useTransition();

  async function handleSearch(value: string) {
    setQuery(value);
    if (value.trim().length < 2) {
      setResults([]);
      return;
    }
    const data = await searchAHJs(value);
    setResults(data);
  }

  return (
    <div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search for the city/county AHJ..."
          className="w-full rounded-lg border border-neutral-300 py-2 pl-9 pr-3 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
        />
      </div>

      {results.length > 0 && (
        <ul className="mt-2 max-h-48 divide-y overflow-y-auto rounded-lg border">
          {results.map((ahj) => (
            <li key={ahj.id}>
              <button
                disabled={isPending}
                onClick={() =>
                  startTransition(() => linkProjectToAHJ(projectId, ahj.id))
                }
                className="w-full px-3 py-2 text-left text-sm hover:bg-amber-50 disabled:opacity-50"
              >
                <span className="font-medium text-neutral-900">
                  {ahj.name}
                </span>
                <span className="ml-1 text-neutral-500">
                  ({ahj.state})
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
