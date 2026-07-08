"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AuthSidePanel } from "@/components/AuthSidePanel";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn("credentials", { email, password, redirect: false });

    if (result?.error) {
      setError("Incorrect email or password.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen">
      <AuthSidePanel />
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <Card className="w-full max-w-sm p-8 animate-fade-up">
          <h1 className="font-display text-3xl font-semibold text-chalk-50">Welcome back</h1>
          <p className="mt-1.5 text-sm text-chalk-400">Log in to check in on today&apos;s habits.</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm text-chalk-300">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-pine-600 bg-pine-900 px-3.5 py-2.5 text-chalk-50 outline-none transition-colors focus:border-brass-500"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm text-chalk-300">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-pine-600 bg-pine-900 px-3.5 py-2.5 text-chalk-50 outline-none transition-colors focus:border-brass-500"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-coral-500/10 px-3.5 py-2.5 text-sm text-coral-500">
                {error}
              </p>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Logging in…" : "Log in"}
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-chalk-400">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-brass-500 hover:underline">
              Sign up free
            </Link>
          </p>
        </Card>
      </div>
    </main>
  );
}
