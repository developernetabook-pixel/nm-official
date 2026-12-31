"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-lg rounded-[1.8rem] border border-[#e4ebf3] bg-white p-8 shadow-[0_24px_60px_rgba(20,32,51,0.08)]"
    >
      <p className="text-[12px] font-semibold tracking-[0.16em] text-[#1f6feb] uppercase">Login</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#142033]">Forgot password</h1>
      <p className="mt-3 text-sm leading-6 text-[#5b6b7c]">
        Enter your email and we will send a reset link.
      </p>
      {sent ? (
        <p className="mt-8 text-sm leading-6 text-[#142033]">
          If an account exists for {email}, a reset link is on its way.
        </p>
      ) : (
        <label className="mt-8 grid gap-2 text-sm font-semibold text-[#142033]">
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-12 rounded-xl border border-[#d7dee8] px-4 text-sm font-medium outline-none focus:border-[#1f6feb]"
          />
        </label>
      )}
      {sent ? null : (
        <button
          type="submit"
          className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#1f6feb] text-sm font-semibold text-white"
        >
          Send reset link
        </button>
      )}
      <p className="mt-6 text-sm text-[#314155]">
        Remembered it?{" "}
        <Link href="/login" className="font-semibold text-[#1f6feb]">
          Login
        </Link>
      </p>
    </form>
  );
}
