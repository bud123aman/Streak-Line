import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  // Fail loudly at startup rather than on first checkout attempt.
  console.warn("STRIPE_SECRET_KEY is not set — Stripe features will not work.");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "sk_test_placeholder", {
  apiVersion: "2024-06-20",
});
