"use client";

import { useEffect, useState, FormEvent } from "react";
import { Flame, Plus, Trophy } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

type LedgerDay = { date: string; filled: boolean };
type Habit = {
  id: string;
  title: string;
  currentStreak: number;
  longestStreak: number;
  checkedInToday: boolean;
  ledger: LedgerDay[];
};

function getTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

export function DashboardClient({ plan }: { plan: string }) {
  const [habits, setHabits] = useState<Habit[] | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const tz = getTimeZone();

  async function load() {
    const res = await fetch(`/api/habits?tz=${encodeURIComponent(tz)}`);
    const data = await res.json();
    setHabits(data.habits ?? []);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleAddHabit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!newTitle.trim()) return;
    setSubmitting(true);

    const res = await fetch("/api/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, timeZone: tz }),
    });
    const data = await res.json();
    setSubmitting(false);

    if (!res.ok) {
      setError(data.error ?? "Couldn't create habit.");
      return;
    }

    setNewTitle("");
    load();
  }

  async function handleCheckIn(habitId: string) {
    setHabits((prev) =>
      prev
        ? prev.map((h) =>
            h.id === habitId
              ? {
                  ...h,
                  checkedInToday: true,
                  currentStreak: h.checkedInToday ? h.currentStreak : h.currentStreak + 1,
                  ledger: h.ledger.map((d, i) =>
                    i === h.ledger.length - 1 ? { ...d, filled: true } : d
                  ),
                }
              : h
          )
        : prev
    );

    const res = await fetch(`/api/habits/${habitId}/checkin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ timeZone: tz }),
    });

    if (!res.ok) {
      load();
      return;
    }
    load();
  }

  if (habits === null) {
    return (
      <div className="mt-10 space-y-4">
        {[0, 1].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-xl border border-pine-700 bg-pine-800/40" />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-10 space-y-5">
      {habits.length === 0 && (
        <Card className="p-10 text-center">
          <Trophy className="mx-auto h-8 w-8 text-chalk-600" />
          <p className="mt-3 text-chalk-300">No habits yet. Add your first one below.</p>
        </Card>
      )}

      {habits.map((habit) => (
        <Card key={habit.id} hoverable className="p-6">
          <div className="flex items-start justify-between">
            <h3 className="font-display text-xl font-semibold text-chalk-50">{habit.title}</h3>
            <div className="flex items-center gap-5 text-right">
              <div>
                <p className="scoreboard-num flex items-center gap-1.5 font-mono text-2xl font-semibold text-brass-400">
                  <Flame className="h-5 w-5" /> {habit.currentStreak}
                </p>
                <p className="text-xs text-chalk-500">day streak</p>
              </div>
              <div>
                <p className="scoreboard-num font-mono text-2xl font-semibold text-chalk-300">
                  {habit.longestStreak}
                </p>
                <p className="text-xs text-chalk-500">best</p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex gap-1.5">
            {habit.ledger.map((day) => (
              <div
                key={day.date}
                title={day.date}
                className={`ledger-cell ${day.filled ? "ledger-cell--filled" : ""}`}
              />
            ))}
          </div>

          <Button
            onClick={() => handleCheckIn(habit.id)}
            disabled={habit.checkedInToday}
            className="mt-5"
            variant={habit.checkedInToday ? "secondary" : "primary"}
          >
            {habit.checkedInToday ? "Checked in for today ✓" : "Check in today"}
          </Button>
        </Card>
      ))}

      <Card className="p-6">
        <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-chalk-50">
          <Plus className="h-4 w-4 text-brass-500" /> Add a habit
        </h3>
        <form onSubmit={handleAddHabit} className="mt-4 flex gap-3">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="e.g. Morning run"
            className="flex-1 rounded-lg border border-pine-600 bg-pine-900 px-3.5 py-2.5 text-chalk-50 outline-none transition-colors focus:border-brass-500"
          />
          <Button type="submit" disabled={submitting}>
            {submitting ? "Adding…" : "Add"}
          </Button>
        </form>
        {error && (
          <p role="alert" className="mt-3 rounded-lg bg-coral-500/10 px-3.5 py-2.5 text-sm text-coral-500">
            {error}{" "}
            {plan === "free" && (
              <a href="/billing" className="underline">
                Upgrade to Pro
              </a>
            )}
          </p>
        )}
      </Card>
    </div>
  );
}
