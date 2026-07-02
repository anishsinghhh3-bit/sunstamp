import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

// Every signed-in user belongs to an "Installer" (their solar company).
// Since we're not using Clerk Organizations yet (that's a later upgrade),
// we treat each individual Clerk user as their own Installer for now.
// This function finds that Installer row, or creates it on first login.
export async function getOrCreateInstaller() {
  const { userId } = await auth();
  if (!userId) throw new Error("Not signed in");

  let installer = await prisma.installer.findUnique({
    where: { clerkOrgId: userId },
  });

  if (!installer) {
    const user = await currentUser();
    installer = await prisma.installer.create({
      data: {
        clerkOrgId: userId,
        name:
          user?.firstName && user?.lastName
            ? `${user.firstName} ${user.lastName}'s Company`
            : "My Solar Company",
        state: "TX", // default — user can change this later in settings
      },
    });
  }

  return installer;
}
