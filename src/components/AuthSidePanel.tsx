import { Flame } from "lucide-react";

const rows = [
  { name: "You", fill: 0.86 },
  { name: "Teammate", fill: 0.64 },
  { name: "Teammate", fill: 0.43 },
];

export function AuthSidePanel() {
  return (
    <div className="relative hidden overflow-hidden border-r border-pine-700 bg-pine-950 md:flex md:w-[42%] md:flex-col md:justify-between md:p-10">
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brass-500/10 blur-3xl" />
      <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-moss-500/10 blur-3xl" />

      <span className="relative z-10 flex items-center gap-2 font-display text-xl font-bold tracking-wide text-chalk-50">
        <Flame className="h-5 w-5 text-neon-cyan" />
        STREAK<span className="text-neon-cyan">LINE</span>
      </span>

      <div className="relative z-10">
        <p className="font-mono text-xs uppercase tracking-widest text-chalk-500">Team ledger preview</p>
        <div className="mt-4 space-y-4 rounded-xl border border-pine-600 bg-pine-800/60 p-5 shadow-card">
          {rows.map((row) => (
            <div key={row.name}>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-sm text-chalk-200">{row.name}</span>
                <span className="scoreboard-num font-mono text-sm text-brass-500">
                  {Math.round(row.fill * 14)}d
                </span>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 14 }).map((_, i) => (
                  <div
                    key={i}
                    className={`ledger-cell ledger-cell--sm ${
                      i < Math.round(row.fill * 14) ? "ledger-cell--filled" : ""
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-xs text-sm leading-relaxed text-chalk-400">
          &ldquo;The ledger doesn&apos;t lie&rdquo; — every day is either filled in or it isn&apos;t.
        </p>
      </div>
    </div>
  );
}
