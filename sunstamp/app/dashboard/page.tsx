import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Sun, Plus, FolderKanban, Clock, CheckCircle2, Building2, CreditCard } from "lucide-react";
import { getProjects } from "@/app/actions/projects";
import { getBillingInfo } from "@/app/actions/billing";
import { StatusBadge } from "@/components/status-badge";
import { StatCard } from "@/components/stat-card";

export default async function DashboardPage() {
  const projects = await getProjects();
  const billing = await getBillingInfo();
  const isSubscribed =
    billing.subscriptionStatus === "trialing" ||
    billing.subscriptionStatus === "active";

  const activeCount = projects.filter(
    (p) => !["APPROVED", "INSTALLED", "CLOSED"].includes(p.status)
  ).length;
  const inReviewCount = projects.filter((p) => p.status === "IN_REVIEW").length;
  const approvedCount = projects.filter(
    (p) => p.status === "APPROVED" || p.status === "INSTALLED"
  ).length;

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-lg">
          <Sun className="h-5 w-5 text-amber-500" />
          SunStamp
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard/ahj"
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900"
          >
            <Building2 className="h-4 w-4" />
            AHJ Database
          </Link>
          <Link
            href="/dashboard/billing"
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900"
          >
            <CreditCard className="h-4 w-4" />
            Billing
          </Link>
          <UserButton />
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-6">
        {!isSubscribed && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
            <p className="text-sm text-amber-800">
              You&apos;re not subscribed yet — start your 14-day free trial to unlock SunStamp Pro.
            </p>
            <Link
              href="/dashboard/billing"
              className="rounded-lg bg-amber-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-amber-600"
            >
              Start trial
            </Link>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">Projects</h2>
            <p className="mt-1 text-sm text-neutral-500">
              Every residential job and its permit status, in one place.
            </p>
          </div>
          <Link
            href="/dashboard/projects/new"
            className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-amber-600"
          >
            <Plus className="h-4 w-4" />
            New Project
          </Link>
        </div>

        {/* Stats row */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Active Projects" value={activeCount} icon={FolderKanban} />
          <StatCard label="In Review" value={inReviewCount} icon={Clock} />
          <StatCard label="Approved / Installed" value={approvedCount} icon={CheckCircle2} />
        </div>

        {/* Project table */}
        <div className="mt-8 overflow-hidden rounded-xl border bg-white">
          {projects.length === 0 ? (
            <div className="p-12 text-center">
              <FolderKanban className="mx-auto h-10 w-10 text-neutral-300" />
              <p className="mt-4 text-neutral-500">
                No projects yet. Create your first one to get started.
              </p>
              <Link
                href="/dashboard/projects/new"
                className="mt-4 inline-block rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600"
              >
                New Project
              </Link>
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-neutral-50 text-neutral-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Address</th>
                  <th className="px-4 py-3 font-medium">System Size</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Permits</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr
                    key={project.id}
                    className="border-b last:border-0 hover:bg-neutral-50"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/dashboard/projects/${project.id}`}
                        className="font-medium text-neutral-900 hover:underline"
                      >
                        {project.customerName}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-neutral-600">
                      {project.address}, {project.city}, {project.state}{" "}
                      {project.zipCode}
                    </td>
                    <td className="px-4 py-3 text-neutral-600">
                      {project.systemSizeKw ? `${project.systemSizeKw} kW` : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={project.status} />
                    </td>
                    <td className="px-4 py-3 text-neutral-600">
                      {project.permits.length}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
