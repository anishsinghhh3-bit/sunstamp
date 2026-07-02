import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  // We don't throw here so the app can still build/run before you've set
  // up Stripe — but any billing action will fail with a clear message.
  console.warn("STRIPE_SECRET_KEY is not set. Billing features will fail.");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2026-06-24.dahlia",
});
