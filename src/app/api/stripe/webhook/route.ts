import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/db";

// Stripe webhooks need the raw body to verify the signature — Next.js's
// default body parsing would break this, so this route must NOT use
// req.json() before verification.
export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET as string
    );
  } catch (err) {
    console.error("Stripe webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Idempotency: Stripe can and does deliver the same event more than once.
  // Record processed event IDs and skip anything we've already handled,
  // so retries never double-apply a plan upgrade/downgrade.
  const already = await prisma.processedStripeEvent.findUnique({ where: { id: event.id } });
  if (already) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.client_reference_id;
        const subscriptionId =
          typeof session.subscription === "string" ? session.subscription : session.subscription?.id;

        if (userId) {
          await prisma.user.update({
            where: { id: userId },
            data: {
              plan: "pro",
              stripeSubscriptionId: subscriptionId ?? null,
              subscriptionStatus: "active",
            },
          });
        } else {
          console.error("checkout.session.completed with no client_reference_id", session.id);
        }
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = typeof invoice.customer === "string" ? invoice.customer : invoice.customer?.id;
        if (customerId) {
          await prisma.user.updateMany({
            where: { stripeCustomerId: customerId },
            data: { subscriptionStatus: "active" },
          });
        }
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = typeof invoice.customer === "string" ? invoice.customer : invoice.customer?.id;
        if (customerId) {
          await prisma.user.updateMany({
            where: { stripeCustomerId: customerId },
            data: { subscriptionStatus: "past_due" },
          });
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId =
          typeof subscription.customer === "string" ? subscription.customer : subscription.customer?.id;
        if (customerId) {
          await prisma.user.updateMany({
            where: { stripeCustomerId: customerId },
            data: { plan: "free", subscriptionStatus: "canceled" },
          });
        }
        break;
      }

      default:
        // Unhandled event types are fine to ignore, but log for visibility.
        console.log(`Unhandled Stripe event type: ${event.type}`);
    }

    await prisma.processedStripeEvent.create({ data: { id: event.id } });
    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Error processing Stripe webhook:", err);
    // Return 500 so Stripe retries — the idempotency check above makes
    // retries safe.
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
