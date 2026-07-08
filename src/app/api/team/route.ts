import { NextResponse } from "next/server";
import { z } from "zod";
import { customAlphabet } from "nanoid";
import { prisma } from "@/lib/db";
import { getCurrentUser, isPro } from "@/lib/session";
import { computeCurrentStreak, todayInTimezone } from "@/lib/streak";

// Avoids ambiguous characters (0/O, 1/I) so invite codes are easy to read aloud/type.
const nanoid = customAlphabet("ABCDEFGHJKMNPQRSTUVWXYZ23456789", 7);

const createTeamSchema = z.object({
  name: z.string().trim().min(1, "Give the team a name").max(80),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  // Server-side gate: creating a team is a Pro feature. The frontend also
  // hides this behind an upgrade prompt, but that's UX, not enforcement —
  // this check is the actual enforcement.
  if (!isPro(user)) {
    return NextResponse.json(
      { error: "Creating a team requires the Pro plan. Upgrade to unlock teams and leaderboards." },
      { status: 403 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = createTeamSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }

  const team = await prisma.team.create({
    data: {
      name: parsed.data.name,
      ownerId: user.id,
      inviteCode: nanoid(),
      members: { create: { userId: user.id, role: "owner" } },
    },
  });

  return NextResponse.json({ team });
}

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const url = new URL(req.url);
  const timeZone = url.searchParams.get("tz") ?? "UTC";
  const today = todayInTimezone(timeZone);

  const membership = await prisma.teamMembership.findFirst({
    where: { userId: user.id },
    include: {
      team: {
        include: {
          members: { include: { user: true } },
        },
      },
    },
  });

  if (!membership) return NextResponse.json({ team: null });

  const team = membership.team;

  // Leaderboard: current streak per member, summed across their habits
  // that belong to this team.
  const leaderboard = await Promise.all(
    team.members.map(async (m: (typeof team.members)[number]) => {
      const habits = await prisma.habit.findMany({
        where: { userId: m.userId, teamId: team.id, archivedAt: null },
        include: { checkIns: { where: { userId: m.userId } } },
      });
      const totalStreak = habits.reduce(
        (sum: number, h: (typeof habits)[number]) =>
          sum + computeCurrentStreak(h.checkIns.map((c: (typeof h.checkIns)[number]) => c.checkInDate), today),
        0
      );
      return {
        userId: m.userId,
        name: m.user.name,
        role: m.role,
        totalStreak,
        habitCount: habits.length,
      };
    })
  );

  leaderboard.sort((a, b) => b.totalStreak - a.totalStreak);

  return NextResponse.json({
    team: { id: team.id, name: team.name, inviteCode: team.inviteCode },
    leaderboard,
  });
}
