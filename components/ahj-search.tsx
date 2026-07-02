"use client";

import { useState, useEffect, useTransition } from "react";
import Link from "next/link";
import { Search, MapPin, CheckCircle2, XCircle } from "lucide-react";
import { searchAHJs } from "@/app/actions/ahj";
import { AHJ } from "@prisma/client";

export function AHJSearch({ initialResults }: { initialResults: AHJ[] }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AHJ[]>(initialResults);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const timeout = setTimeout(() => {
      startTransition(async () => {
        const data = await searchAHJs(query);
        setResults(data);
      });
    }, 250); // small debounce so we're not querying on every keystroke

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by city, county, or state..."
          className="w-full rounded-lg border border-neutral-300 py-2.5 pl-10 pr-4 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
        />
      </div>

      <div className={`mt-4 space-y-2 ${isPending ? "opacity-50" : ""}`}>
        {results.length === 0 ? (
          <p className="py-8 text-center text-sm text-neutral-500">
            No AHJs found matching &quot;{query}&quot;.
          </p>
        ) : (
          results.map((ahj) => (
            <Link
              key={ahj.id}
              href={`/dashboard/ahj/${ahj.id}`}
              className="flex items-center justify-between rounded-xl border bg-white p-4 hover:border-amber-300 hover:bg-amber-50/40"
            >
              <div>
                <p className="font-medium text-neutral-900">{ahj.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {ahj.county ? `${ahj.county} County, ` : ""}
                  {ahj.state}
                </p>
              </div>
              <div className="flex items-center gap-4 text-right">
                {ahj.turnaroundDays && (
                  <div>
                    <p className="text-xs text-neutral-400">Turnaround</p>
                    <p className="text-sm font-medium text-neutral-700">
                      {ahj.turnaroundDays} days
                    </p>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  {ahj.usesSolarApp ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-neutral-300" />
                  )}
                  <span className="text-xs text-neutral-400">SolarAPP+</span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
