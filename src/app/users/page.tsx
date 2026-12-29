import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "For Users",
  description: "Follow politicians, log complaints, and take part in area surveys.",
};

export default function UsersPage() {
  return (
    <>
      <main className="flex-1 bg-white px-8 pt-32 pb-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-[12px] font-semibold tracking-[0.16em] text-[#1f6feb] uppercase">For users</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#142033]">
            Follow updates. Raise issues. Shape your area.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[#5b6b7c]">
            Create an account, find your area&apos;s neta, and keep public work on your record.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className="inline-flex h-11 items-center rounded-full bg-[#1f6feb] px-5 text-sm font-semibold text-white">
              Create your account
            </Link>
            <Link href="/login" className="inline-flex h-11 items-center rounded-full border border-[#d7dee8] px-5 text-sm font-semibold text-[#142033]">
              Login
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
