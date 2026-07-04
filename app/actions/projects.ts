"use server";

import { prisma } from "@/lib/prisma";
import { getOrCreateInstaller } from "@/lib/get-installer";
import { requireActiveSubscription } from "@/lib/require-subscription";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ProjectStatus } from "@prisma/client";

// Creates a new project. Called from the "New Project" form.
export async function createProject(formData: FormData) {
  // Gate the action itself, not just the page — someone could otherwise
  // call this server action directly and bypass a page-level check.
  const installer = await requireActiveSubscription();

  const customerName = formData.get("customerName") as string;
  const address = formData.get("address") as string;
  const city = formData.get("city") as string;
  const state = formData.get("state") as string;
  const zipCode = formData.get("zipCode") as string;
  const systemSizeKw = formData.get("systemSizeKw") as string;

  if (!customerName || !address || !city || !state || !zipCode) {
    throw new Error("Missing required fields");
  }

  const project = await prisma.project.create({
    data: {
      installerId: installer.id,
      customerName,
      address,
      city,
      state,
      zipCode,
      systemSizeKw: systemSizeKw ? parseFloat(systemSizeKw) : null,
    },
  });

  revalidatePath("/dashboard");
  redirect(`/dashboard/projects/${project.id}`);
}

// Returns every project belonging to the signed-in installer, newest first.
export async function getProjects() {
  const installer = await getOrCreateInstaller();

  return prisma.project.findMany({
    where: { installerId: installer.id },
    orderBy: { createdAt: "desc" },
    include: { permits: true, ahj: true },
  });
}

// Returns a single project (only if it belongs to the signed-in installer).
export async function getProject(id: string) {
  const installer = await getOrCreateInstaller();

  return prisma.project.findFirst({
    where: { id, installerId: installer.id },
    include: { permits: true, documents: true, ahj: true },
  });
}

// Updates just the status of a project (used by the status dropdown).
export async function updateProjectStatus(id: string, status: ProjectStatus) {
  const installer = await getOrCreateInstaller();

  await prisma.project.updateMany({
    where: { id, installerId: installer.id },
    data: { status },
  });

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/projects/${id}`);
}

// Deletes a project (only if it belongs to the signed-in installer).
export async function deleteProject(id: string) {
  const installer = await getOrCreateInstaller();

  await prisma.project.deleteMany({
    where: { id, installerId: installer.id },
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
