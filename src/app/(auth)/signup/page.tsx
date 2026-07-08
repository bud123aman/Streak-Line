"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AuthSidePanel } from "@/components/AuthSidePanel";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Try again.");
        setLoading(false);
        return;
      }

      const signInResult = await signIn("credentials", { email, password, redirect: false });

      if (signInResult?.error) {
        setError("Account created, but sign-in failed. Try logging in.");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen">
      <AuthSidePanel />
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <Card className="w-full max-w-sm p-8 animate-fade-up">
          <h1 className="font-display text-3xl font-semibold text-chalk-50">Create your account</h1>
          <p className="mt-1.5 text-sm text-chalk-400">Free forever for up to 3 habits.</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm text-chalk-300">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-pine-600 bg-pine-900 px-3.5 py-2.5 text-chalk-50 outline-none transition-colors focus:border-brass-500"
              />
            </div>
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
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-pine-600 bg-pine-900 px-3.5 py-2.5 text-chalk-50 outline-none transition-colors focus:border-brass-500"
              />
              <p className="mt-1 text-xs text-chalk-500">At least 8 characters</p>
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-coral-500/10 px-3.5 py-2.5 text-sm text-coral-500">
                {error}
              </p>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Creating account…" : "Create account"}
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-chalk-400">
            Already have an account?{" "}
            <Link href="/login" className="text-brass-500 hover:underline">
              Log in
            </Link>
          </p>
        </Card>
      </div>
    </main>
  );
}
