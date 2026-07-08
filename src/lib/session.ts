import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

/** Returns the full DB user record for the current session, or null if unauthenticated. */
export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;
  const userId = (session.user as { id?: string }).id;
  if (!userId) return null;

  return prisma.user.findUnique({ where: { id: userId } });
}

export const FREE_TIER_SOLO_HABIT_LIMIT = 3;

/**
 * Server-side plan gate. Always call this in API routes before allowing
 * team creation/joining — never rely on the frontend hiding a button.
 */
export function isPro(user: { plan: string; subscriptionStatus?: string | null }): boolean {
  return user.plan === "pro" && user.subscriptionStatus !== "canceled";
}
