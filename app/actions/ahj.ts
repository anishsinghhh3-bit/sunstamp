"use server";

import { prisma } from "@/lib/prisma";
import { getOrCreateInstaller } from "@/lib/get-installer";
import { revalidatePath } from "next/cache";

// Searches AHJs by city/county name or state. Empty query returns everything
// (capped at 50 so the page stays fast — real pagination comes later).
export async function searchAHJs(query: string) {
  if (!query.trim()) {
    return prisma.aHJ.findMany({ orderBy: { name: "asc" }, take: 50 });
  }

  return prisma.aHJ.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { county: { contains: query, mode: "insensitive" } },
        { state: { contains: query, mode: "insensitive" } },
      ],
    },
    orderBy: { name: "asc" },
    take: 50,
  });
}

export async function getAHJ(id: string) {
  return prisma.aHJ.findUnique({ where: { id } });
}

// Links an AHJ to a project. Called from the project detail page.
export async function linkProjectToAHJ(projectId: string, ahjId: string) {
  const installer = await getOrCreateInstaller();

  await prisma.project.updateMany({
    where: { id: projectId, installerId: installer.id },
    data: { ahjId },
  });

  revalidatePath(`/dashboard/projects/${projectId}`);
}
