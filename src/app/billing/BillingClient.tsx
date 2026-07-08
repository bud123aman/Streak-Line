"use client";

import { useState } from "react";
import { CreditCard, Crown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function BillingClient({
  plan,
  subscriptionStatus,
}: {
  plan: string;
  subscriptionStatus: string | null;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUpgrade() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/stripe/checkout", { method: "POST" });
    const data = await res.json();
    if (!res.ok || !data.url) {
      setError(data.error ?? "Couldn't start checkout. Try again.");
      setLoading(false);
      return;
    }
    window.location.href = data.url;
  }

  async function handleManage() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/stripe/portal", { method: "POST" });
    const data = await res.json();
    if (!res.ok || !data.url) {
      setError(data.error ?? "Couldn't open billing portal.");
      setLoading(false);
      return;
    }
    window.location.href = data.url;
  }

  const isPro = plan === "pro";

  return (
    <Card className={`mt-8 p-7 ${isPro ? "gradient-border" : ""}`} glow={isPro ? "brass" : "none"}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${isPro ? "bg-brass-500/10" : "bg-pine-700"}`}>
            {isPro ? <Crown className="h-5 w-5 text-brass-500" /> : <CreditCard className="h-5 w-5 text-chalk-400" />}
          </div>
          <div>
            <p className="text-sm text-chalk-400">Current plan</p>
            <p className="font-display text-2xl font-semibold capitalize text-chalk-50">{plan}</p>
          </div>
        </div>
        <span className="rounded-full border border-brass-500/40 bg-brass-500/5 px-3 py-1 font-mono text-xs uppercase text-brass-400">
          {subscriptionStatus ?? "no subscription"}
        </span>
      </div>

      {error && (
        <p role="alert" className="mt-5 rounded-lg bg-coral-500/10 px-3.5 py-2.5 text-sm text-coral-500">
          {error}
        </p>
      )}

      <div className="mt-7">
        {!isPro ? (
          <Button onClick={handleUpgrade} disabled={loading} className="w-full">
            {loading ? "Redirecting…" : "Upgrade to Pro — $8/mo"}
          </Button>
        ) : (
          <Button onClick={handleManage} disabled={loading} variant="secondary" className="w-full">
            {loading ? "Redirecting…" : "Manage subscription"}
          </Button>
        )}
      </div>
      <p className="mt-3 text-center text-xs text-chalk-500">
        Payments are processed by Stripe in test mode. No real charges.
      </p>
    </Card>
  );
}
