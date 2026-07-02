/*
  Warnings:

  - A unique constraint covering the columns `[stripeCustomerId]` on the table `Installer` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[stripeSubscriptionId]` on the table `Installer` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Installer" ADD COLUMN     "stripeCustomerId" TEXT,
ADD COLUMN     "stripeSubscriptionId" TEXT,
ADD COLUMN     "subscriptionStatus" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Installer_stripeCustomerId_key" ON "Installer"("stripeCustomerId");

-- CreateIndex
CREATE UNIQUE INDEX "Installer_stripeSubscriptionId_key" ON "Installer"("stripeSubscriptionId");
