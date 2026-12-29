"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export function HeroSignupForm() {
  const router = useRouter();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/signup");
  };

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-[22rem] bg-transparent lg:ml-auto lg:w-[22rem]"
    >
      <p className="text-sm font-semibold text-white">Create your account</p>
      <div className="mt-3 grid gap-2.5">
        <label className="sr-only" htmlFor="hero-signup-name">
          Full name
        </label>
        <input
          id="hero-signup-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Full name"
          className="h-11 rounded-xl border border-white/35 bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/55 focus:border-[#f0c14b]"
        />
        <label className="sr-only" htmlFor="hero-signup-email">
          Email
        </label>
        <input
          id="hero-signup-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Email"
          className="h-11 rounded-xl border border-white/35 bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/55 focus:border-[#f0c14b]"
        />
        <label className="sr-only" htmlFor="hero-signup-password">
          Password
        </label>
        <input
          id="hero-signup-password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          placeholder="Password"
          className="h-11 rounded-xl border border-white/35 bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/55 focus:border-[#f0c14b]"
        />
      </div>
      <button
        type="submit"
        className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#f0c14b] text-sm font-semibold text-[#142033] transition-colors hover:bg-[#f6d06d]"
      >
        Sign up
      </button>
      <p className="mt-2.5 text-center text-xs text-white/75">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-[#f0c14b]">
          Login
        </Link>
      </p>
    </form>
  );
}
