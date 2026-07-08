import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser, isPro } from "@/lib/session";

const joinSchema = z.object({
  inviteCode: z.string().trim().min(1, "Enter an invite code"),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  if (!isPro(user)) {
    return NextResponse.json(
      { error: "Joining a team requires the Pro plan." },
      { status: 403 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = joinSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }

  const team = await prisma.team.findUnique({
    where: { inviteCode: parsed.data.inviteCode.toUpperCase() },
  });
  if (!team) {
    return NextResponse.json({ error: "No team found with that invite code" }, { status: 404 });
  }

  const existing = await prisma.teamMembership.findUnique({
    where: { teamId_userId: { teamId: team.id, userId: user.id } },
  });
  if (existing) {
    return NextResponse.json({ error: "You're already on this team" }, { status: 409 });
  }

  await prisma.teamMembership.create({
    data: { teamId: team.id, userId: user.id, role: "member" },
  });

  return NextResponse.json({ team: { id: team.id, name: team.name } });
}
