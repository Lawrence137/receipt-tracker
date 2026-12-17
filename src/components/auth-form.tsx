"use client";

import Link from "next/link";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8">
        <Link href="/" className="text-xl font-bold text-emerald-700">Risiti</Link>
        <h1 className="mt-4 text-2xl font-semibold">
          {isSignup ? "Create your account" : "Welcome back"}
        </h1>

        <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-4">
          {isSignup && (
            <div>
              <label className="text-sm font-medium" htmlFor="name">Name</label>
              <input id="name" type="text" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
            </div>
          )}
          <div>
            <label className="text-sm font-medium" htmlFor="email">Email</label>
            <input id="email" type="email" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="password">Password</label>
            <input id="password" type="password" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-emerald-600 py-2.5 font-medium text-white hover:bg-emerald-700">
            {isSignup ? "Sign up" : "Log in"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          {isSignup ? "Already have an account? " : "New here? "}
          <Link href={isSignup ? "/login" : "/signup"} className="font-medium text-emerald-700">
            {isSignup ? "Log in" : "Sign up"}
          </Link>
        </p>
      </div>
    </div>
  );
}