import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser, FREE_TIER_SOLO_HABIT_LIMIT, isPro } from "@/lib/session";
import { computeCurrentStreak, computeLongestStreak, lastNDays, todayInTimezone } from "@/lib/streak";

const createHabitSchema = z.object({
  title: z.string().trim().min(1, "Give the habit a name").max(120),
  timeZone: z.string().default("UTC"),
});

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const url = new URL(req.url);
  const timeZone = url.searchParams.get("tz") ?? "UTC";
  const today = todayInTimezone(timeZone);

  const habits = await prisma.habit.findMany({
    where: { userId: user.id, archivedAt: null },
    include: { checkIns: { where: { userId: user.id } } },
    orderBy: { createdAt: "asc" },
  });

  const result = habits.map((h: (typeof habits)[number]) => {
    const dates = h.checkIns.map((c: (typeof h.checkIns)[number]) => c.checkInDate);
    return {
      id: h.id,
      title: h.title,
      teamId: h.teamId,
      currentStreak: computeCurrentStreak(dates, today),
      longestStreak: computeLongestStreak(dates),
      checkedInToday: dates.includes(today),
      ledger: lastNDays(today, 14).map((d) => ({ date: d, filled: dates.includes(d) })),
    };
  });

  return NextResponse.json({ habits: result, today });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = createHabitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }

  // Server-side plan enforcement — never trust the client for this.
  if (!isPro(user)) {
    const activeCount = await prisma.habit.count({
      where: { userId: user.id, archivedAt: null },
    });
    if (activeCount >= FREE_TIER_SOLO_HABIT_LIMIT) {
      return NextResponse.json(
        {
          error: `Free plan is capped at ${FREE_TIER_SOLO_HABIT_LIMIT} active habits. Upgrade to Pro for unlimited habits and team leaderboards.`,
        },
        { status: 403 }
      );
    }
  }

  const habit = await prisma.habit.create({
    data: { title: parsed.data.title, userId: user.id },
  });

  return NextResponse.json({ habit }, { status: 201 });
}
