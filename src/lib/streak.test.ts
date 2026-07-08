import { describe, it, expect } from "vitest";
import { computeCurrentStreak, computeLongestStreak, lastNDays, todayInTimezone } from "./streak";

describe("computeCurrentStreak", () => {
  it("returns 0 for no check-ins", () => {
    expect(computeCurrentStreak([], "2026-07-08")).toBe(0);
  });

  it("returns 1 for a single check-in today", () => {
    expect(computeCurrentStreak(["2026-07-08"], "2026-07-08")).toBe(1);
  });

  it("counts consecutive days correctly", () => {
    const dates = ["2026-07-05", "2026-07-06", "2026-07-07", "2026-07-08"];
    expect(computeCurrentStreak(dates, "2026-07-08")).toBe(4);
  });

  it("does not break the streak if today hasn't been checked in yet but yesterday was", () => {
    const dates = ["2026-07-06", "2026-07-07"];
    expect(computeCurrentStreak(dates, "2026-07-08")).toBe(2);
  });

  it("breaks the streak on a gap of 2+ days", () => {
    const dates = ["2026-07-01", "2026-07-02", "2026-07-05"];
    expect(computeCurrentStreak(dates, "2026-07-08")).toBe(0);
  });

  it("is idempotent to duplicate same-day check-ins", () => {
    const dates = ["2026-07-08", "2026-07-08", "2026-07-07"];
    expect(computeCurrentStreak(dates, "2026-07-08")).toBe(2);
  });

  it("handles unordered input", () => {
    const dates = ["2026-07-07", "2026-07-05", "2026-07-06"];
    expect(computeCurrentStreak(dates, "2026-07-07")).toBe(3);
  });

  it("handles a streak spanning a month boundary", () => {
    const dates = ["2026-06-29", "2026-06-30", "2026-07-01", "2026-07-02"];
    expect(computeCurrentStreak(dates, "2026-07-02")).toBe(4);
  });
});

describe("computeLongestStreak", () => {
  it("finds the longest run even if it's not the current one", () => {
    const dates = [
      "2026-07-01", "2026-07-02", "2026-07-03", "2026-07-04", "2026-07-05", // 5-day run
      "2026-07-08", // isolated, current streak of 1
    ];
    expect(computeLongestStreak(dates)).toBe(5);
  });
});

describe("lastNDays", () => {
  it("returns N days ending at the given date, ascending", () => {
    const days = lastNDays("2026-07-08", 5);
    expect(days).toEqual([
      "2026-07-04",
      "2026-07-05",
      "2026-07-06",
      "2026-07-07",
      "2026-07-08",
    ]);
  });
});

describe("todayInTimezone", () => {
  it("computes the correct calendar date for a timezone ahead of UTC", () => {
    // 2026-07-08 23:30 UTC is already 2026-07-09 in IST (UTC+5:30)
    const now = new Date("2026-07-08T23:30:00Z");
    expect(todayInTimezone("Asia/Kolkata", now)).toBe("2026-07-09");
    expect(todayInTimezone("UTC", now)).toBe("2026-07-08");
  });
});
