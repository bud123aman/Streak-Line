"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="text-chalk-400 hover:text-coral-500"
    >
      Sign out
    </button>
  );
}
