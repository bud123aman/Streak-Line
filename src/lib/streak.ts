/**
 * Streak calculation.
 *
 * Rules (deliberately explicit, per the design in conversation):
 * 1. A check-in is stored as a "YYYY-MM-DD" string, computed from the
 *    client's declared timezone at the moment of check-in — never from
 *    server UTC truncation. This avoids the classic bug where a user's
 *    "today" silently lands on the wrong calendar day server-side.
 * 2. Streak length is COMPUTED ON READ from the set of check-in dates,
 *    never stored as a mutable counter. A stored counter can drift out
 *    of sync with reality if a write is missed or double-applied; a
 *    computed value can't.
 * 3. Current streak = the number of consecutive calendar days, ending
 *    at either today or yesterday, with a check-in. If the most recent
 *    check-in is older than yesterday, the streak is broken (0).
 */

export function todayInTimezone(timeZone: string, now: Date = new Date()): string {
  // Formats "now" as YYYY-MM-DD in the given IANA timezone.
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now); // en-CA locale gives YYYY-MM-DD directly
}

function parseDateOnly(dateStr: string): Date {
  // Parse as UTC midnight to do safe day-difference arithmetic,
  // independent of the server's local timezone.
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function daysBetween(a: string, b: string): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((parseDateOnly(a).getTime() - parseDateOnly(b).getTime()) / msPerDay);
}

/**
 * Computes the current streak given a habit's check-in dates (any order,
 * duplicates allowed) and "today" as seen by the requesting user's timezone.
 */
export function computeCurrentStreak(checkInDates: string[], today: string): number {
  if (checkInDates.length === 0) return 0;

  const uniqueSorted = Array.from(new Set(checkInDates)).sort((a, b) =>
    a < b ? 1 : a > b ? -1 : 0
  ); // descending

  const mostRecent = uniqueSorted[0];
  const gapFromToday = daysBetween(today, mostRecent);

  // Streak is broken if the most recent check-in isn't today or yesterday.
  if (gapFromToday > 1) return 0;

  let streak = 1;
  for (let i = 0; i < uniqueSorted.length - 1; i++) {
    const gap = daysBetween(uniqueSorted[i], uniqueSorted[i + 1]);
    if (gap === 1) {
      streak++;
    } else if (gap === 0) {
      continue; // shouldn't happen post-dedupe, but guard anyway
    } else {
      break;
    }
  }
  return streak;
}

/** Longest streak ever achieved, for display alongside the current one. */
export function computeLongestStreak(checkInDates: string[]): number {
  if (checkInDates.length === 0) return 0;
  const uniqueSorted = Array.from(new Set(checkInDates)).sort(); // ascending

  let longest = 1;
  let current = 1;
  for (let i = 1; i < uniqueSorted.length; i++) {
    const gap = daysBetween(uniqueSorted[i], uniqueSorted[i - 1]);
    if (gap === 1) {
      current++;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }
  return longest;
}

/** Builds the last N days as YYYY-MM-DD strings ending at `today`, for the ledger UI. */
export function lastNDays(today: string, n: number): string[] {
  const base = parseDateOnly(today);
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setUTCDate(d.getUTCDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}
