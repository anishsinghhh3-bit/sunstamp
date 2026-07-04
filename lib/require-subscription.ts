import { redirect } from "next/navigation";
import { getOrCreateInstaller } from "@/lib/get-installer";

// Call this at the top of any dashboard page that should be locked behind
// a paid subscription. If the installer hasn't subscribed (or their trial
// / subscription has lapsed), they're redirected to the billing page
// instead of seeing the page's real content.
//
// Deliberately NOT called on the billing page itself — that would create
// a redirect loop (can't pay if you can't reach the page that lets you pay).
export async function requireActiveSubscription() {
  const installer = await getOrCreateInstaller();

  const isActive =
    installer.subscriptionStatus === "trialing" ||
    installer.subscriptionStatus === "active";

  if (!isActive) {
    redirect("/dashboard/billing?required=true");
  }

  return installer;
}
