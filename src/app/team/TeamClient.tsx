"use client";

import { useEffect, useState, FormEvent } from "react";
import { Trophy, Users, KeyRound } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

type LeaderboardEntry = {
  userId: string;
  name: string;
  role: string;
  totalStreak: number;
  habitCount: number;
};
type TeamData = { id: string; name: string; inviteCode: string } | null;

function getTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const medalColor = ["text-brass-400", "text-chalk-300", "text-brass-700"];

export function TeamClient({ plan, currentUserId }: { plan: string; currentUserId: string }) {
  const [team, setTeam] = useState<TeamData>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [teamName, setTeamName] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const tz = getTimeZone();

  async function load() {
    setLoading(true);
    const res = await fetch(`/api/team?tz=${encodeURIComponent(tz)}`);
    const data = await res.json();
    setTeam(data.team);
    setLeaderboard(data.leaderboard ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/team", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: teamName }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error);
      return;
    }
    load();
  }

  async function handleJoin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/team/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inviteCode }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error);
      return;
    }
    load();
  }

  if (loading) {
    return <div className="mt-10 h-64 animate-pulse rounded-xl border border-pine-700 bg-pine-800/40" />;
  }

  if (plan !== "pro" && !team) {
    return (
      <Card className="mt-10 p-10 text-center">
        <Trophy className="mx-auto h-9 w-9 text-brass-500" />
        <p className="mt-4 font-display text-xl font-semibold text-chalk-50">Teams are a Pro feature</p>
        <p className="mt-2 text-sm text-chalk-400">
          Upgrade to create or join a team and see the live leaderboard.
        </p>
        <a href="/billing" className="mt-6 inline-block">
          <Button>Upgrade to Pro</Button>
        </a>
      </Card>
    );
  }

  if (!team) {
    return (
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-chalk-50">
            <Users className="h-4 w-4 text-brass-500" /> Create a team
          </h3>
          <form onSubmit={handleCreate} className="mt-4 space-y-3">
            <input
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Team name"
              className="w-full rounded-lg border border-pine-600 bg-pine-900 px-3.5 py-2.5 text-chalk-50 outline-none transition-colors focus:border-brass-500"
            />
            <Button type="submit" className="w-full">
              Create team
            </Button>
          </form>
        </Card>
        <Card className="p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-chalk-50">
            <KeyRound className="h-4 w-4 text-moss-400" /> Join a team
          </h3>
          <form onSubmit={handleJoin} className="mt-4 space-y-3">
            <input
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              placeholder="Invite code"
              className="w-full rounded-lg border border-pine-600 bg-pine-900 px-3.5 py-2.5 text-chalk-50 outline-none transition-colors focus:border-brass-500"
            />
            <Button type="submit" variant="secondary" className="w-full">
              Join team
            </Button>
          </form>
        </Card>
        {error && (
          <p role="alert" className="col-span-full rounded-lg bg-coral-500/10 px-3.5 py-2.5 text-sm text-coral-500">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mt-10">
      <Card className="mb-6 flex items-center justify-between p-5">
        <div>
          <p className="font-display text-lg font-semibold text-chalk-50">{team.name}</p>
          <p className="text-sm text-chalk-400">
            Invite code: <span className="font-mono text-brass-500">{team.inviteCode}</span>
          </p>
        </div>
        <Trophy className="h-6 w-6 text-brass-500" />
      </Card>

      <Card className="divide-y divide-pine-700">
        {leaderboard.map((entry, i) => (
          <div
            key={entry.userId}
            className={`flex items-center justify-between px-5 py-4 ${
              entry.userId === currentUserId ? "bg-brass-500/[0.06]" : ""
            }`}
          >
            <div className="flex items-center gap-3.5">
              <span
                className={`w-6 text-center font-mono text-sm ${
                  i < 3 ? `${medalColor[i]} font-semibold` : "text-chalk-500"
                }`}
              >
                {i + 1}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pine-700 font-mono text-xs text-chalk-200">
                {initials(entry.name)}
              </span>
              <span
                className={`text-sm ${
                  entry.userId === currentUserId ? "font-semibold text-brass-400" : "text-chalk-100"
                }`}
              >
                {entry.name}
                {entry.userId === currentUserId && " (you)"}
              </span>
            </div>
            <span className="scoreboard-num font-mono text-lg text-chalk-50">{entry.totalStreak}d</span>
          </div>
        ))}
      </Card>
    </div>
  );
}
