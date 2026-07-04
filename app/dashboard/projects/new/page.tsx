import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createProject } from "@/app/actions/projects";
import { requireActiveSubscription } from "@/lib/require-subscription";

export default async function NewProjectPage() {
  await requireActiveSubscription();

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

      <main className="mx-auto max-w-xl p-6">
        <h2 className="text-2xl font-bold text-neutral-900">New Project</h2>
        <p className="mt-1 text-sm text-neutral-500">
          Enter the customer and job site details. You can attach permit
          documents after creating the project.
        </p>

        <form action={createProject} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700">
              Customer Name
            </label>
            <input
              name="customerName"
              required
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              placeholder="Jane Smith"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700">
              Street Address
            </label>
            <input
              name="address"
              required
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              placeholder="123 Main St"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                City
              </label>
              <input
                name="city"
                required
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                placeholder="Austin"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                State
              </label>
              <input
                name="state"
                required
                maxLength={2}
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm uppercase focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                placeholder="TX"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                Zip Code
              </label>
              <input
                name="zipCode"
                required
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                placeholder="78701"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700">
              System Size (kW) — optional
            </label>
            <input
              name="systemSizeKw"
              type="number"
              step="0.1"
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              placeholder="7.5"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-amber-600"
          >
            Create Project
          </button>
        </form>
      </main>
    </div>
  );
}
