"use server";

import { prisma } from "@/lib/prisma";
import { getOrCreateInstaller } from "@/lib/get-installer";
import { revalidatePath } from "next/cache";

// Called after a file has already been uploaded to Cloudinary (via the
// /api/upload route). This just saves the reference in our database.
export async function createDocument({
  projectId,
  permitId,
  fileName,
  fileUrl,
  fileType,
}: {
  projectId: string;
  permitId?: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
}) {
  const installer = await getOrCreateInstaller();

  // Verify the project belongs to this installer before attaching a file.
  const project = await prisma.project.findFirst({
    where: { id: projectId, installerId: installer.id },
  });
  if (!project) throw new Error("Project not found");

  await prisma.document.create({
    data: { projectId, permitId, fileName, fileUrl, fileType },
  });

  revalidatePath(`/dashboard/projects/${projectId}`);
}

export async function deleteDocument(documentId: string, projectId: string) {
  const installer = await getOrCreateInstaller();

  await prisma.document.deleteMany({
    where: { id: documentId, project: { installerId: installer.id } },
  });

  revalidatePath(`/dashboard/projects/${projectId}`);
}
