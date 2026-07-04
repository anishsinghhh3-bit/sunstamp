import Link from "next/link";
import { ArrowLeft, CreditCard, CheckCircle2 } from "lucide-react";
import { getBillingInfo, createCheckoutSession, createPortalSession } from "@/app/actions/billing";

const STATUS_LABELS: Record<string, string> = {
  trialing: "Free Trial",
  active: "Active",
  past_due: "Payment Failed",
  canceled: "Canceled",
};

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; canceled?: string; required?: string }>;
}) {
  const { success, canceled, required } = await searchParams;
  const billing = await getBillingInfo();
  const isSubscribed =
    billing.subscriptionStatus === "trialing" ||
    billing.subscriptionStatus === "active";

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
        <div className="flex items-center gap-2">
          <CreditCard className="h-6 w-6 text-amber-500" />
          <h2 className="text-2xl font-bold text-neutral-900">Billing</h2>
        </div>

        {required === "true" && (
          <p className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Your free trial has ended (or you haven&apos;t subscribed yet) — subscribe to keep using SunStamp.
          </p>
        )}
        {success === "true" && (
          <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
            Subscription started! Your 14-day free trial has begun.
          </p>
        )}
        {canceled === "true" && (
          <p className="mt-4 rounded-lg bg-neutral-100 px-4 py-3 text-sm text-neutral-600">
            Checkout canceled — no charge was made.
          </p>
        )}

        <div className="mt-6 rounded-xl border bg-white p-6">
          {isSubscribed ? (
            <>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span className="font-medium text-neutral-900">
                  {STATUS_LABELS[billing.subscriptionStatus || ""] ||
                    billing.subscriptionStatus}
                </span>
              </div>
              <p className="mt-2 text-sm text-neutral-500">
                SunStamp Pro — $499/month
              </p>
              <form action={createPortalSession}>
                <button
                  type="submit"
                  className="mt-4 rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50"
                >
                  Manage billing / cancel
                </button>
              </form>
            </>
          ) : (
            <>
              <h3 className="font-medium text-neutral-900">SunStamp Pro</h3>
              <p className="mt-1 text-3xl font-bold text-neutral-900">
                $499
                <span className="text-base font-normal text-neutral-500">
                  /month
                </span>
              </p>
              <ul className="mt-4 space-y-2 text-sm text-neutral-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500" />
                  Unlimited projects and permits
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500" />
                  Full AHJ requirements database
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500" />
                  Document storage & email notifications
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500" />
                  14-day free trial, cancel anytime
                </li>
              </ul>
              <form action={createCheckoutSession}>
                <button
                  type="submit"
                  className="mt-5 w-full rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-amber-600"
                >
                  Start free trial
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
