import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { todayInTimezone } from "@/lib/streak";

const checkinSchema = z.object({
  timeZone: z.string().default("UTC"),
});

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const parsed = checkinSchema.safeParse(body);
  const timeZone = parsed.success ? parsed.data.timeZone : "UTC";

  const habit = await prisma.habit.findUnique({ where: { id: params.id } });
  if (!habit || habit.userId !== user.id) {
    return NextResponse.json({ error: "Habit not found" }, { status: 404 });
  }

  const today = todayInTimezone(timeZone);

  // Unique constraint on (habitId, userId, checkInDate) makes this idempotent —
  // checking in twice in one day is a no-op, not a duplicate row or an error.
  const checkIn = await prisma.checkIn.upsert({
    where: {
      habitId_userId_checkInDate: {
        habitId: habit.id,
        userId: user.id,
        checkInDate: today,
      },
    },
    update: {},
    create: {
      habitId: habit.id,
      userId: user.id,
      checkInDate: today,
    },
  });

  return NextResponse.json({ checkIn });
}
