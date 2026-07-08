import Link from "next/link";
import { Flame, ListChecks, Trophy, CreditCard } from "lucide-react";
import { SignOutButton } from "./SignOutButton";

export function TopNav({ userName, plan }: { userName: string; plan: string }) {
  return (
    <nav className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/dashboard" className="flex items-center gap-2 font-display text-lg font-bold tracking-wide text-chalk-50">
          <Flame className="h-5 w-5 text-neon-cyan" />
          STREAK<span className="text-neon-cyan">LINE</span>
        </Link>
        <div className="flex items-center gap-5 text-sm">
          <Link href="/dashboard" className="flex items-center gap-1.5 text-chalk-300 transition-colors hover:text-neon-cyan">
            <ListChecks className="h-4 w-4" /> <span className="hidden sm:inline">Habits</span>
          </Link>
          <Link href="/team" className="flex items-center gap-1.5 text-chalk-300 transition-colors hover:text-neon-cyan">
            <Trophy className="h-4 w-4" /> <span className="hidden sm:inline">Team</span>
          </Link>
          <Link href="/billing" className="flex items-center gap-1.5 text-chalk-300 transition-colors hover:text-neon-cyan">
            <CreditCard className="h-4 w-4" /> <span className="hidden sm:inline">Billing</span>
          </Link>
          <span className="rounded-full border border-brass-500/40 bg-brass-500/5 px-2.5 py-1 font-mono text-xs uppercase tracking-wide text-brass-400">
            {plan}
          </span>
          <span className="hidden text-chalk-500 md:inline">{userName}</span>
          <SignOutButton />
        </div>
      </div>
    </nav>
  );
}
