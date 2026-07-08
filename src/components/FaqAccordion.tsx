"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/Card";

const FAQS = [
  {
    q: "What happens if I miss a day?",
    a: "Your streak resets to zero for that habit, but your full history stays on record — nothing is deleted. You start climbing again from day one, and your longest streak is always saved for reference.",
  },
  {
    q: "How does the free plan work?",
    a: "Free gives you up to 3 personal habits with full streak tracking and a 14-day ledger view, forever — no trial countdown, no card required.",
  },
  {
    q: "Can my whole team join one crew?",
    a: "Yes — on the Pro plan you can create a team and share a single invite code. Anyone who joins shows up on the live leaderboard, ranked by total current streak.",
  },
  {
    q: "Is my check-in data actually private?",
    a: "All habit and check-in data is scoped per-user and enforced server-side, not just hidden in the interface. Payment data never touches our servers directly — it's handled by Stripe.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, i) => {
        const open = openIndex === i;
        return (
          <Card
            key={item.q}
            glow={open ? "cyan" : "none"}
            className="overflow-hidden transition-all duration-300"
          >
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              className="flex w-full items-center justify-between px-6 py-5 text-left"
              aria-expanded={open}
            >
              <span className="font-display text-sm font-medium tracking-wide text-chalk-50 sm:text-base">
                {item.q}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-neon-cyan transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-sm leading-relaxed text-chalk-300">{item.a}</p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
