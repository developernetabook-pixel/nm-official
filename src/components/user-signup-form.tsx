"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { writeSession } from "@/lib/auth";

export function UserSignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    writeSession({ door: "user", email, name });
    router.push("/users");
  };

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-lg rounded-[1.8rem] border border-[#e4ebf3] bg-white p-8 shadow-[0_24px_60px_rgba(20,32,51,0.08)]"
    >
      <p className="text-[12px] font-semibold tracking-[0.16em] text-[#1f6feb] uppercase">Users</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#142033]">Create your account</h1>
      <p className="mt-3 text-sm leading-6 text-[#5b6b7c]">
        Follow public work, log complaints, and take part in area surveys.
      </p>
      <div className="mt-8 grid gap-4">
        <label className="grid gap-2 text-sm font-semibold text-[#142033]">
          Full name
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-12 rounded-xl border border-[#d7dee8] px-4 text-sm font-medium outline-none focus:border-[#1f6feb]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#142033]">
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-12 rounded-xl border border-[#d7dee8] px-4 text-sm font-medium outline-none focus:border-[#1f6feb]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#142033]">
          Password
          <input
            required
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-12 rounded-xl border border-[#d7dee8] px-4 text-sm font-medium outline-none focus:border-[#1f6feb]"
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#1f6feb] text-sm font-semibold text-white"
      >
        Sign up
      </button>
      <p className="mt-4 text-sm text-[#5b6b7c]">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-[#1f6feb]">
          Login
        </Link>
      </p>
      <p className="mt-2 text-sm text-[#5b6b7c]">
        Joining as a politician?{" "}
        <Link href="/politicians/register" className="font-semibold text-[#1f6feb]">
          Open the politician form
        </Link>
      </p>
    </form>
  );
}
