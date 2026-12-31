"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { DEMO_ACCOUNTS, writeSession, type Door } from "@/lib/auth";

const doors: { id: Door; title: string; blurb: string }[] = [
  {
    id: "user",
    title: "User",
    blurb: "Find politicians around you, follow them, and speak for your area.",
  },
  {
    id: "politician",
    title: "Politician",
    blurb: "Be found, share your work, hear your voters, and reach a party.",
  },
  {
    id: "party",
    title: "Political party",
    blurb: "Hear what people want, and choose who stands for you.",
  },
];

export function LoginPanel({ initialDoor = "user" }: { initialDoor?: Door }) {
  const router = useRouter();
  const [door, setDoor] = useState<Door>(initialDoor);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  const active = doors.find((item) => item.id === door) ?? doors[0];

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
    if (remember) window.localStorage.setItem("netamanch.remember-email", address);
    router.push(door === "politician" ? "/politicians/aarav-sharma" : door === "party" ? "/parties" : "/users");
  };

  return (
    <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[1.8rem] border border-[#e4ebf3] bg-white shadow-[0_24px_60px_rgba(20,32,51,0.08)] lg:grid-cols-[0.92fr_1.08fr]">
      <aside className="bg-[#0b1f3a] px-8 py-10 text-white">
        <p className="text-[12px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">Login</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Choose how you enter Neta Manch</h1>
        <p className="mt-3 text-sm leading-6 text-white/75">{active.blurb}</p>
        <div className="mt-8 grid gap-3">
          {doors.map((item) => {
            const selected = item.id === door;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDoor(item.id)}
                className={`rounded-2xl border px-4 py-3 text-left transition-colors ${
                  selected
                    ? "border-[#f0c14b] bg-white/10"
                    : "border-white/10 bg-white/5 hover:border-white/25"
                }`}
              >
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-xs leading-5 text-white/70">{item.blurb}</p>
              </button>
            );
          })}
        </div>
      </aside>

      <form onSubmit={onSubmit} className="px-8 py-10">
        <p className="text-sm font-semibold text-[#1f6feb]">{active.title} login</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#142033]">
          {door === "politician"
            ? "Show your work to people"
            : door === "party"
              ? "Bring your party to people"
              : "Find politicians in your area"}
        </h2>
        <div className="mt-8 grid gap-4">
          <label className="grid gap-2 text-sm font-semibold text-[#142033]">
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={DEMO_ACCOUNTS[door].email}
              className="h-12 rounded-xl border border-[#d7dee8] px-4 text-sm font-medium outline-none focus:border-[#1f6feb]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#142033]">
            Password
            <span className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
                className="h-12 w-full rounded-xl border border-[#d7dee8] px-4 pr-16 text-sm font-medium outline-none focus:border-[#1f6feb]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-xs font-semibold text-[#1f6feb]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </span>
          </label>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-[#314155]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            Remember me
          </label>
          <Link href="/forgot-password" className="font-semibold text-[#1f6feb]">
            Forgot password
          </Link>
        </div>
        {error ? <p className="mt-3 text-sm text-[#c2410c]">{error}</p> : null}
        <button
          type="submit"
          className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#1f6feb] text-sm font-semibold text-white"
        >
          Login
        </button>
        <p className="mt-4 text-sm text-[#5b6b7c]">
          Preview login accepts any password. Demo email: {DEMO_ACCOUNTS[door].email}
        </p>
        <p className="mt-6 text-sm text-[#314155]">
          {door === "politician" ? (
            <>
              New politician?{" "}
              <Link href="/politicians/register" className="font-semibold text-[#1f6feb]">
                Create a public profile
              </Link>
            </>
          ) : door === "party" ? (
            <>
              New political party?{" "}
              <Link href="/parties" className="font-semibold text-[#1f6feb]">
                Register your political party
              </Link>
            </>
          ) : (
            <>
              New here?{" "}
              <Link href="/signup" className="font-semibold text-[#1f6feb]">
                Create your account
              </Link>
            </>
          )}
        </p>
      </form>
    </div>
  );
}
