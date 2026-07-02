"use server";

import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { getOrCreateInstaller } from "@/lib/get-installer";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// Creates a Stripe Checkout session for the SunStamp subscription and
// redirects the user to Stripe's hosted payment page. Includes a 14-day
// free trial so installers can try it before being charged.
export async function createCheckoutSession() {
  const installer = await getOrCreateInstaller();
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress;

  if (!process.env.STRIPE_PRICE_ID) {
    throw new Error(
      "STRIPE_PRICE_ID is not set. Create a Price in your Stripe dashboard and add it to .env"
    );
  }

  // Reuse the existing Stripe customer if we've already created one for
  // this installer, otherwise let Checkout create a new one.
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: installer.stripeCustomerId || undefined,
    customer_email: installer.stripeCustomerId ? undefined : email,
    line_items: [{ price: process.env.STRIPE_PRICE_ID, quantity: 1 }],
    subscription_data: { trial_period_days: 14 },
    success_url: `${APP_URL}/dashboard/billing?success=true`,
    cancel_url: `${APP_URL}/dashboard/billing?canceled=true`,
    metadata: { installerId: installer.id },
  });

  if (!session.url) throw new Error("Failed to create checkout session");

  redirect(session.url);
}

// Redirects the user to Stripe's hosted billing portal, where they can
// update their card, view invoices, or cancel — Stripe handles all of it,
// we don't build any of that UI ourselves.
export async function createPortalSession() {
  const installer = await getOrCreateInstaller();

  if (!installer.stripeCustomerId) {
    throw new Error("No billing account found. Subscribe first.");
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: installer.stripeCustomerId,
    return_url: `${APP_URL}/dashboard/billing`,
  });

  redirect(session.url);
}

// Returns the current installer's billing info for display on the billing page.
export async function getBillingInfo() {
  const installer = await getOrCreateInstaller();
  return {
    subscriptionStatus: installer.subscriptionStatus,
    hasStripeCustomer: !!installer.stripeCustomerId,
  };
}
