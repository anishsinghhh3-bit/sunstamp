import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Zap } from "lucide-react";
import { getProject } from "@/app/actions/projects";
import { requireActiveSubscription } from "@/lib/require-subscription";
import { StatusSelect } from "@/components/status-select";
import { DeleteProjectButton } from "@/components/delete-project-button";
import { LinkAHJPicker } from "@/components/link-ahj-picker";
import { AddPermitForm } from "@/components/add-permit-form";
import { PermitCard } from "@/components/permit-card";
import { DocumentUpload } from "@/components/document-upload";
import { DocumentList } from "@/components/document-list";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireActiveSubscription();
  const project = await getProject(id);

  if (!project) notFound();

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
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">
              {project.customerName}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
              <MapPin className="h-4 w-4" />
              {project.address}, {project.city}, {project.state}{" "}
              {project.zipCode}
            </p>
            {project.systemSizeKw && (
              <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                <Zap className="h-4 w-4" />
                {project.systemSizeKw} kW system
              </p>
            )}
          </div>
          <DeleteProjectButton projectId={project.id} />
        </div>

        {/* Status control */}
        <div className="mt-6 rounded-xl border bg-white p-5">
          <label className="block text-sm font-medium text-neutral-700">
            Project Status
          </label>
          <div className="mt-2">
            <StatusSelect projectId={project.id} currentStatus={project.status} />
          </div>
        </div>

        {/* AHJ info */}
        <div className="mt-4 rounded-xl border bg-white p-5">
          <h3 className="font-medium text-neutral-900">
            Authority Having Jurisdiction
          </h3>
          {project.ahj ? (
            <div className="mt-2 text-sm text-neutral-600">
              <Link
                href={`/dashboard/ahj/${project.ahj.id}`}
                className="font-medium text-neutral-900 hover:underline"
              >
                {project.ahj.name}
              </Link>
              {project.ahj.turnaroundDays && (
                <p>Typical turnaround: {project.ahj.turnaroundDays} days</p>
              )}
            </div>
          ) : (
            <>
              <p className="mt-2 text-sm text-neutral-500">
                No AHJ linked yet. Search below to attach the permitting
                office for this job.
              </p>
              <div className="mt-3">
                <LinkAHJPicker projectId={project.id} />
              </div>
            </>
          )}
        </div>

        {/* Permits */}
        <div className="mt-4 rounded-xl border bg-white p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-neutral-900">Permits</h3>
            <AddPermitForm projectId={project.id} />
          </div>
          {project.permits.length === 0 ? (
            <p className="mt-2 text-sm text-neutral-500">
              No permits added yet.
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {project.permits.map((permit) => (
                <PermitCard
                  key={permit.id}
                  permit={permit}
                  projectId={project.id}
                  documents={project.documents}
                />
              ))}
            </div>
          )}
        </div>

        {/* General project documents (not tied to a specific permit) */}
        <div className="mt-4 rounded-xl border bg-white p-5">
          <h3 className="font-medium text-neutral-900">
            Other Project Files
          </h3>
          <p className="mt-1 text-xs text-neutral-500">
            Site photos, contracts, or anything not tied to a specific
            permit.
          </p>
          <div className="mt-3">
            <DocumentUpload projectId={project.id} />
            <DocumentList
              documents={project.documents.filter((d) => !d.permitId)}
              projectId={project.id}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
