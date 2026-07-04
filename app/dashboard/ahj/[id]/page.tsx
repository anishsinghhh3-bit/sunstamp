import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  ExternalLink,
} from "lucide-react";
import { getAHJ } from "@/app/actions/ahj";
import { requireActiveSubscription } from "@/lib/require-subscription";

export default async function AHJDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireActiveSubscription();
  const ahj = await getAHJ(id);

  if (!ahj) notFound();

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b bg-white px-6 py-4">
        <Link
          href="/dashboard/ahj"
          className="flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to AHJ database
        </Link>
      </header>

      <main className="mx-auto max-w-2xl p-6">
        <h2 className="text-2xl font-bold text-neutral-900">{ahj.name}</h2>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
          <MapPin className="h-4 w-4" />
          {ahj.county ? `${ahj.county} County, ` : ""}
          {ahj.state}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl border bg-white p-4">
            <p className="flex items-center gap-1.5 text-xs text-neutral-400">
              <Clock className="h-3.5 w-3.5" />
              Typical Turnaround
            </p>
            <p className="mt-1 text-lg font-semibold text-neutral-900">
              {ahj.turnaroundDays ? `${ahj.turnaroundDays} days` : "Unknown"}
            </p>
          </div>
          <div className="rounded-xl border bg-white p-4">
            <p className="text-xs text-neutral-400">Submission Method</p>
            <p className="mt-1 text-sm font-medium text-neutral-900">
              {ahj.submissionMethod || "Unknown"}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border bg-white p-5">
          <h3 className="font-medium text-neutral-900">Requirements</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              {ahj.usesSolarApp ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : (
                <XCircle className="h-4 w-4 text-neutral-300" />
              )}
              SolarAPP+ instant approval available
            </li>
            <li className="flex items-center gap-2">
              {ahj.requiresStructuralCalc ? (
                <CheckCircle2 className="h-4 w-4 text-amber-500" />
              ) : (
                <XCircle className="h-4 w-4 text-neutral-300" />
              )}
              Structural load calculations required
            </li>
            <li className="flex items-center gap-2">
              {ahj.requiresFireSetback ? (
                <CheckCircle2 className="h-4 w-4 text-amber-500" />
              ) : (
                <XCircle className="h-4 w-4 text-neutral-300" />
              )}
              Fire setback compliance required
            </li>
          </ul>
        </div>

        {ahj.notes && (
          <div className="mt-4 rounded-xl border bg-white p-5">
            <h3 className="font-medium text-neutral-900">Notes</h3>
            <p className="mt-2 text-sm text-neutral-600">{ahj.notes}</p>
          </div>
        )}

        {ahj.portalUrl && (
          <a
            href={ahj.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center gap-1.5 text-sm font-medium text-amber-600 hover:underline"
          >
            Visit submission portal
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </main>
    </div>
  );
}
