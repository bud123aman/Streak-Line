import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { TopNav } from "@/components/TopNav";
import { BillingClient } from "./BillingClient";

export default async function BillingPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen">
      <TopNav userName={user.name} plan={user.plan} />
      <div className="mx-auto max-w-xl px-6 py-10">
        <h1 className="font-display text-4xl font-semibold text-chalk-50">Billing</h1>
        <BillingClient plan={user.plan} subscriptionStatus={user.subscriptionStatus} />
      </div>
    </main>
  );
}
