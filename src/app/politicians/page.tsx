import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { leaders } from "@/lib/leaders";

export const metadata: Metadata = {
  title: "For Politicians",
  description: "Create a public profile, choose a plan, and keep your work in front of the people.",
};

export default function PoliticiansPage() {
  return (
    <>
      <main className="flex-1 bg-white">
        <section className="bg-[#0b1f3a] px-8 pt-32 pb-16 text-white">
          <div className="mx-auto max-w-6xl">
            <p className="text-[12px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
              For politicians
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
              Your public profile, in front of the people.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/75">
              Register with the same politician form as the mobile app, choose a plan, and keep a public record of your work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/politicians/register"
                className="inline-flex h-11 items-center rounded-full bg-[#f0c14b] px-5 text-sm font-semibold text-[#142033]"
              >
                Join as a Politician
              </Link>
              <Link
                href="/login"
                className="inline-flex h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white"
              >
                Login
              </Link>
              <Link
                href="/politicians/plans"
                className="inline-flex h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white"
              >
                Pricing plans
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-8 py-16">
          <h2 className="text-3xl font-semibold tracking-tight text-[#142033]">Public profiles</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#5b6b7c]">
            Open a sample profile, follow the politician, and read the latest public update.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {leaders.map((leader) => (
              <article key={leader.slug} className="rounded-[1.5rem] border border-[#e4ebf3] bg-white p-5 shadow-[0_16px_40px_rgba(20,32,51,0.06)]">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded-2xl">
                    <Image src={leader.photo} alt="" fill sizes="56px" className="object-cover object-top" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#142033]">{leader.name}</p>
                    <p className="text-sm text-[#5b6b7c]">
                      {leader.role} · {leader.city}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#314155]">{leader.update}</p>
                <Link
                  href={`/politicians/${leader.slug}`}
                  className="mt-5 inline-flex h-10 items-center rounded-full bg-[#1f6feb] px-4 text-sm font-semibold text-white"
                >
                  Open profile
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
