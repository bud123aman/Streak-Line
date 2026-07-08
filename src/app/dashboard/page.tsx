import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { DashboardClient } from "./DashboardClient";
import { TopNav } from "@/components/TopNav";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen">
      <TopNav userName={user.name} plan={user.plan} />
      <div className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="font-display text-4xl font-semibold text-chalk-50">Today&apos;s ledger</h1>
        <p className="mt-1.5 text-chalk-400">Check in once per habit, per day.</p>
        <DashboardClient plan={user.plan} />
      </div>
    </main>
  );
}
