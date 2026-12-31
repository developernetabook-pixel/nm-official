"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { DEMO_ACCOUNTS, writeSession, type Door } from "@/lib/auth";

const copy: Record<
  Door,
  { title: string; next: string; prompt: string; href: string; action: string }
> = {
  user: {
    title: "Log in to netamanch",
    next: "/users",
    prompt: "New here?",
    href: "/signup",
    action: "Create your account",
  },
  politician: {
    title: "Log in as politician",
    next: "/politicians/aarav-sharma",
    prompt: "New politician?",
    href: "/politicians/register",
    action: "Create a public profile",
  },
  party: {
    title: "Log in as political party",
    next: "/parties",
    prompt: "New political party?",
    href: "/parties",
    action: "Register your political party",
  },
};

export function HeroLoginForm({ door = "user" }: { door?: Door }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const active = copy[door];

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const address = email.trim() || DEMO_ACCOUNTS[door].email;
    if (!address || !password) {
      setError("Enter email and password.");
      return;
    }
    writeSession({
      door,
      email: address,
      name: DEMO_ACCOUNTS[door].name,
    });
    router.push(active.next);
  };

  return (
    <form onSubmit={onSubmit} className="w-full bg-transparent pt-1">
      <p className="text-sm font-semibold text-[#142033]">{active.title}</p>
      <div className="mt-3 grid gap-2.5">
        <label className="sr-only" htmlFor="hero-login-email">
          Email
        </label>
        <input
          id="hero-login-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          className="h-11 rounded-xl border border-[#d7dee8] bg-white px-3 text-sm text-[#142033] outline-none placeholder:text-[#8a97a6] focus:border-[#1f6feb]"
        />
        <div className="group relative">
          <label className="sr-only" htmlFor="hero-login-password">
            Password
          </label>
          <input
            id="hero-login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            className="h-11 w-full rounded-xl border border-[#d7dee8] bg-white px-3 pr-10 text-sm text-[#142033] outline-none placeholder:text-[#8a97a6] focus:border-[#1f6feb]"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "View password"}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setShowPassword((current) => !current)}
            className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#5b6b7c] opacity-0 pointer-events-none group-focus-within:pointer-events-auto group-focus-within:opacity-100 hover:text-[#142033]"
          >
            {showPassword ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3l18 18" />
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                <path d="M9.9 5.1A10.5 10.5 0 0 1 12 5c5 0 9.3 3.1 11 7.5a12.3 12.3 0 0 1-4.2 5.1" />
                <path d="M6.1 6.1A12.4 12.4 0 0 0 1 12.5C2.7 16.9 7 20 12 20c1.5 0 2.9-.3 4.2-.8" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 12.5C2.7 8.1 7 5 12 5s9.3 3.1 11 7.5C21.3 16.9 17 20 12 20S2.7 16.9 1 12.5z" />
                <circle cx="12" cy="12.5" r="3" />
              </svg>
            )}
          </button>
        </div>
      </div>
      <div className="mt-2 flex justify-end">
        <Link href="/forgot-password" className="text-[12px] font-semibold text-[#1f6feb] hover:underline">
          Forgot password
        </Link>
      </div>
      {error ? <p className="mt-2 text-xs text-[#c2410c]">{error}</p> : null}
      <button
        type="submit"
        className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1f6feb] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(31,111,235,0.22)] transition-colors hover:bg-[#185dcc]"
      >
        Login
      </button>
      <p className="mt-2.5 text-center text-xs text-[#5b6b7c]">
        {active.prompt}{" "}
        <Link href={active.href} className="font-semibold text-[#1f6feb]">
          {active.action}
        </Link>
      </p>
    </form>
  );
}
