import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";
import { searchAHJs } from "@/app/actions/ahj";
import { requireActiveSubscription } from "@/lib/require-subscription";
import { AHJSearch } from "@/components/ahj-search";

export default async function AHJDatabasePage() {
  await requireActiveSubscription();

  const initialResults = await searchAHJs("");

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b bg-white px-6 py-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>
      </header>

      <main className="mx-auto max-w-3xl p-6">
        <div className="flex items-center gap-2">
          <Building2 className="h-6 w-6 text-amber-500" />
          <h2 className="text-2xl font-bold text-neutral-900">
            AHJ Database
          </h2>
        </div>
        <p className="mt-1 text-sm text-neutral-500">
          Search permitting requirements for any Authority Having
          Jurisdiction. This database grows every time you add a new AHJ.
        </p>

        <div className="mt-6">
          <AHJSearch initialResults={initialResults} />
        </div>
      </main>
    </div>
  );
}
