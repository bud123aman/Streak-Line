import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { TopNav } from "@/components/TopNav";
import { TeamClient } from "./TeamClient";

export default async function TeamPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen">
      <TopNav userName={user.name} plan={user.plan} />
      <div className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="font-display text-4xl font-semibold text-chalk-50">Team leaderboard</h1>
        <p className="mt-1.5 text-chalk-400">Ranked by total current streak days.</p>
        <TeamClient plan={user.plan} currentUserId={user.id} />
      </div>
    </main>
  );
}
