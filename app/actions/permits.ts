"use server";

import { prisma } from "@/lib/prisma";
import { getOrCreateInstaller } from "@/lib/get-installer";
import { requireActiveSubscription } from "@/lib/require-subscription";
import { revalidatePath } from "next/cache";
import { PermitStatus } from "@prisma/client";
import { currentUser } from "@clerk/nextjs/server";
import { sendPermitStatusEmail } from "@/lib/send-email";

// Adds a new permit (Building, Electrical, Fire, etc.) to a project.
// Ownership is enforced by checking the project belongs to this installer
// before creating the permit.
export async function createPermit(projectId: string, permitType: string) {
  const installer = await requireActiveSubscription();

  const project = await prisma.project.findFirst({
    where: { id: projectId, installerId: installer.id },
  });
  if (!project) throw new Error("Project not found");

  await prisma.permit.create({
    data: { projectId, permitType },
  });

  revalidatePath(`/dashboard/projects/${projectId}`);
}

export async function updatePermitStatus(
  permitId: string,
  status: PermitStatus,
  projectId: string,
  rejectionReason?: string
) {
  const installer = await getOrCreateInstaller();

  // Verify ownership through the project relation before updating.
  // We also pull the project here so we have customerName/address on hand
  // for the notification email below, without a second round trip.
  const permit = await prisma.permit.findFirst({
    where: { id: permitId, project: { installerId: installer.id } },
    include: { project: true },
  });
  if (!permit) throw new Error("Permit not found");

  const data: {
    status: PermitStatus;
    submittedAt?: Date;
    approvedAt?: Date;
    rejectionReason?: string | null;
  } = { status };

  if (status === "SUBMITTED") data.submittedAt = new Date();
  if (status === "APPROVED") data.approvedAt = new Date();
  if (status === "REJECTED") data.rejectionReason = rejectionReason || null;

  await prisma.permit.update({ where: { id: permitId }, data });

  // Notify the signed-in user by email for the two statuses that actually
  // require action or unblock next steps. Draft/Submitted/In-review don't
  // need an email — they'd just be noise.
  if (status === "APPROVED" || status === "REJECTED") {
    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress;

    if (email) {
      await sendPermitStatusEmail({
        to: email,
        status,
        customerName: permit.project.customerName,
        address: `${permit.project.address}, ${permit.project.city}, ${permit.project.state}`,
        permitType: permit.permitType,
        rejectionReason,
      });
    }
  }

  revalidatePath(`/dashboard/projects/${projectId}`);
}
