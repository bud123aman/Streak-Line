"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Flame, ArrowRight, Users, ShieldCheck, Check, Activity, Radio,
  Satellite, Wifi, Rocket, Orbit,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TerminalBoot } from "@/components/effects/TerminalBoot";
import { OrbitalCore } from "@/components/effects/OrbitalCore";
import { RadarSweep } from "@/components/effects/RadarSweep";
import { Reveal } from "@/components/effects/Reveal";
import { StatCounter } from "@/components/effects/StatCounter";
import { FaqAccordion } from "@/components/FaqAccordion";

const heroLedger = [
  { name: "R. Iyer", fill: 0.93 },
  { name: "A. Chen", fill: 0.79 },
  { name: "M. Osei", fill: 0.5 },
];

function ledgerRow(fillRatio: number) {
  return Array.from({ length: 14 }).map((_, i) => {
    const filled = i < Math.round(fillRatio * 14);
    return <div key={i} className={`ledger-cell ledger-cell--sm ${filled ? "ledger-cell--filled" : ""}`} />;
  });
}

function Divider() {
  return (
    <div className="dot-divider py-2">
      <span /><span /><span />
    </div>
  );
}

export default function LandingPage() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    document.body.style.overflow = booting ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [booting]);

  return (
    <>
      <TerminalBoot onDone={() => setBooting(false)} />

      <main className="relative">
        {/* Nav */}
        <nav className="sticky top-0 z-30 border-b border-white/10 bg-black/70 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <span className="flex items-center gap-2 font-display text-xl font-bold tracking-widest text-chalk-50">
              <Flame className="h-5 w-5 text-neon-cyan" strokeWidth={2.25} />
              STREAK<span className="text-neon-cyan">LINE</span>
            </span>
            <div className="flex items-center gap-6 text-sm">
              <a href="#mission" className="hidden text-chalk-300 transition-colors hover:text-neon-cyan sm:inline">
                Mission
              </a>
              <a href="#pricing" className="hidden text-chalk-300 transition-colors hover:text-neon-cyan sm:inline">
                Pricing
              </a>
              <Link href="/login" className="text-chalk-300 transition-colors hover:text-neon-cyan">
                Log in
              </Link>
              <Link href="/signup">
                <Button>Launch free</Button>
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="instrument-grid relative mx-auto max-w-6xl px-6 pb-24 pt-16 md:pt-24">
          <div className="grid gap-16 md:grid-cols-[1.05fr_1fr] md:items-center">
            <Reveal>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 px-3 py-1 font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan animate-flicker" />
                Mission control // habit tracking
              </p>
              <h1
                data-text="SHOW UP. STAY IN ORBIT."
                className="glitch font-display text-5xl font-bold uppercase leading-[1.02] tracking-tight text-chalk-50 md:text-6xl"
              >
                Show up.
                <br />
                <span className="text-glow-cyan bg-gradient-to-b from-neon-cyan to-neon-violet bg-clip-text text-transparent">
                  Stay in orbit.
                </span>
              </h1>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-chalk-300">
                Streakline is a habit tracker built like a mission log: check in daily,
                watch your telemetry fill in, and keep your whole crew synced on one
                live orbital leaderboard.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/signup">
                  <Button className="px-6 py-3.5 text-base">
                    Launch free account <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#mission" className="text-sm text-chalk-500 transition-colors hover:text-chalk-300">
                  View mission brief ↓
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="relative flex items-center justify-center">
              <OrbitalCore />

              {/* Floating telemetry panels around the core */}
              <Card
                glow="cyan"
                className="absolute -left-4 top-2 hidden w-44 p-3 sm:block md:-left-10"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-chalk-500">Streak integrity</p>
                <p className="scoreboard-num font-mono text-lg font-semibold text-neon-cyan">98.4%</p>
              </Card>
              <Card
                glow="violet"
                className="absolute -right-4 bottom-6 hidden w-44 p-3 sm:block md:-right-10"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-chalk-500">Crew sync</p>
                <p className="font-mono text-sm font-semibold text-neon-violet">ACTIVE</p>
              </Card>
            </Reveal>
          </div>
        </section>

        <Divider />

        {/* Telemetry strip */}
        <section className="mx-auto max-w-6xl px-6 py-14">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="flex items-center gap-3 p-4">
                <Wifi className="h-5 w-5 text-neon-cyan" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-chalk-500">Check-in latency</p>
                  <p className="font-mono text-sm font-semibold text-chalk-50">0.2s</p>
                </div>
              </Card>
              <Card className="flex items-center gap-3 p-4">
                <Radio className="h-5 w-5 text-neon-violet" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-chalk-500">Crew activity</p>
                  <p className="font-mono text-sm font-semibold text-chalk-50">HIGH</p>
                </div>
              </Card>
              <Card className="flex items-center gap-3 p-4">
                <ShieldCheck className="h-5 w-5 text-moss-400" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-chalk-500">Data integrity</p>
                  <p className="font-mono text-sm font-semibold text-chalk-50">AES-256</p>
                </div>
              </Card>
              <Card className="flex items-center gap-3 p-4">
                <RadarSweep size={36} />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-chalk-500">Network</p>
                  <p className="font-mono text-sm font-semibold text-chalk-50">STABLE</p>
                </div>
              </Card>
            </div>
          </Reveal>
        </section>

        <Divider />

        {/* Features */}
        <section id="mission" className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan">Mission systems</p>
            <h2 className="mt-3 text-center font-display text-3xl font-bold text-chalk-50 md:text-4xl">
              Everything runs on one console
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Reveal delay={0}>
              <Card hoverable className="h-full p-7">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-neon-cyan/10">
                  <Flame className="h-5 w-5 text-neon-cyan" />
                </div>
                <h3 className="font-display text-xl font-semibold text-chalk-50">One tap to check in</h3>
                <p className="mt-2 text-sm leading-relaxed text-chalk-300">
                  No forms, no friction. Check in once a day and your streak updates instantly —
                  computed fresh every time, so it never drifts out of sync.
                </p>
              </Card>
            </Reveal>
            <Reveal delay={0.1}>
              <Card hoverable className="h-full p-7">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-neon-violet/10">
                  <Users className="h-5 w-5 text-neon-violet" />
                </div>
                <h3 className="font-display text-xl font-semibold text-chalk-50">A leaderboard that matters</h3>
                <p className="mt-2 text-sm leading-relaxed text-chalk-300">
                  Invite your crew with a single code. Everyone&apos;s current streak is ranked
                  in real time on one shared console.
                </p>
              </Card>
            </Reveal>
            <Reveal delay={0.2}>
              <Card hoverable className="h-full p-7">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-moss-500/10">
                  <ShieldCheck className="h-5 w-5 text-moss-400" />
                </div>
                <h3 className="font-display text-xl font-semibold text-chalk-50">The ledger doesn&apos;t lie</h3>
                <p className="mt-2 text-sm leading-relaxed text-chalk-300">
                  Every day is either filled in or it isn&apos;t. Your history is a real
                  per-user record, not a number that resets on refresh.
                </p>
              </Card>
            </Reveal>
          </div>
        </section>

        <Divider />

        {/* Timeline / mission phases */}
        <section className="mx-auto max-w-4xl px-6 py-20">
          <Reveal>
            <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-neon-violet">Onboarding sequence</p>
            <h2 className="mt-3 text-center font-display text-3xl font-bold text-chalk-50 md:text-4xl">
              Three phases to launch
            </h2>
          </Reveal>

          <div className="relative mt-14 space-y-10 border-l border-void-600 pl-10">
            {[
              { icon: Rocket, tag: "PHASE 01 · LAUNCH", title: "Create your account", body: "Sign up free — no card required. Your console is live in seconds." },
              { icon: Orbit, tag: "PHASE 02 · CALIBRATE", title: "Add your first habits", body: "Up to 3 on the free plan. Check in daily and watch your streak climb." },
              { icon: Satellite, tag: "PHASE 03 · SYNC", title: "Bring your crew aboard", body: "Upgrade to Pro, share one invite code, and track everyone on a live leaderboard." },
            ].map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <div className="relative">
                  <span className="absolute -left-[3.15rem] flex h-8 w-8 items-center justify-center rounded-full border border-neon-cyan/40 bg-black">
                    <step.icon className="h-4 w-4 text-neon-cyan" />
                  </span>
                  <p className="font-mono text-xs uppercase tracking-widest text-chalk-500">{step.tag}</p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-chalk-50">{step.title}</h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-chalk-300">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Divider />

        {/* Stats */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-3">
              <Card className="p-8 text-center">
                <p className="text-glow-cyan text-4xl font-bold text-neon-cyan">
                  <StatCounter target={12400} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-chalk-400">Check-ins logged</p>
              </Card>
              <Card className="p-8 text-center">
                <p className="text-4xl font-bold text-neon-violet">
                  <StatCounter target={3200} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-chalk-400">Active crews</p>
              </Card>
              <Card className="p-8 text-center">
                <p className="text-4xl font-bold text-moss-400">
                  <StatCounter target={98} suffix="%" />
                </p>
                <p className="mt-2 text-sm text-chalk-400">Uptime, last 90 days</p>
              </Card>
            </div>
          </Reveal>
        </section>

        <Divider />

        {/* Testimonials */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan">Field reports</p>
            <h2 className="mt-3 text-center font-display text-3xl font-bold text-chalk-50 md:text-4xl">
              From crews already in orbit
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { quote: "Our team's morning-run streak has survived three months of monsoon. The leaderboard is the only reason.", name: "Priya N.", role: "Engineering lead" },
              { quote: "The ledger view is what did it for me — seeing an actual filled-in row is so much more motivating than a percentage.", name: "Dev K.", role: "Product designer" },
              { quote: "Simple, fast, and the streak math never once felt wrong — which is rarer than it sounds in these apps.", name: "Alina R.", role: "Solo founder" },
            ].map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <Card hoverable className="h-full p-7">
                  <p className="text-sm leading-relaxed text-chalk-200">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-void-700 font-mono text-xs text-neon-cyan">
                      {t.name.split(" ").map((p) => p[0]).join("")}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-chalk-50">{t.name}</p>
                      <p className="text-xs text-chalk-500">{t.role}</p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        <Divider />

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-5xl px-6 py-20">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-bold text-chalk-50 md:text-4xl">Pricing</h2>
            <p className="mt-3 text-center text-chalk-400">Start solo. Upgrade when your crew&apos;s ready.</p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal>
              <Card className="h-full p-8">
                <p className="font-mono text-xs uppercase tracking-widest text-chalk-500">Starter</p>
                <p className="mt-3 font-display text-5xl font-bold text-chalk-50">Free</p>
                <ul className="mt-7 space-y-3.5 text-sm text-chalk-300">
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-chalk-500" /> Up to 3 personal habits</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-chalk-500" /> Daily check-ins &amp; streaks</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-chalk-500" /> 14-day ledger view</li>
                </ul>
                <Link href="/signup" className="mt-9 block">
                  <Button variant="secondary" className="w-full">Get started</Button>
                </Link>
              </Card>
            </Reveal>
            <Reveal delay={0.1}>
              <Card className="neon-border h-full p-8" glow="cyan">
                <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan">Pro</p>
                <p className="mt-3 font-display text-5xl font-bold text-chalk-50">
                  $8<span className="text-lg font-normal text-chalk-400">/mo</span>
                </p>
                <ul className="mt-7 space-y-3.5 text-sm text-chalk-200">
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-neon-cyan" /> Unlimited habits</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-neon-cyan" /> Create &amp; join crews</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-neon-cyan" /> Live orbital leaderboard</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-neon-cyan" /> Priority support</li>
                </ul>
                <Link href="/signup" className="mt-9 block">
                  <Button className="w-full">Upgrade to Pro</Button>
                </Link>
              </Card>
            </Reveal>
          </div>
        </section>

        <Divider />

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-6 py-20">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-bold text-chalk-50 md:text-4xl">
              Frequently asked
            </h2>
          </Reveal>
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </section>

        {/* Footer — control panel */}
        <footer className="instrument-grid border-t border-void-600 bg-black/60">
          <div className="mx-auto max-w-6xl px-6 py-10">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <span className="flex items-center gap-2 font-display text-lg font-bold text-chalk-50">
                <Flame className="h-4 w-4 text-neon-cyan" /> STREAKLINE
              </span>
              <div className="flex items-center gap-2 font-mono text-xs text-chalk-500">
                <span className="h-2 w-2 animate-blink rounded-full bg-moss-400" />
                ALL SYSTEMS NOMINAL
              </div>
              <div className="flex items-center gap-2">
                {["cyan", "violet", "moss", "brass"].map((c) => (
                  <span
                    key={c}
                    className={`h-2 w-2 rounded-full ${
                      c === "cyan" ? "bg-neon-cyan" : c === "violet" ? "bg-neon-violet" : c === "moss" ? "bg-moss-400" : "bg-brass-400"
                    } animate-flicker`}
                    style={{ animationDelay: `${Math.random() * 2}s` }}
                  />
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-center">
              <Activity className="h-3.5 w-3.5 text-chalk-600" />
              <p className="ml-2 font-mono text-xs text-chalk-600">
                Streakline · mission control for habits that matter
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
