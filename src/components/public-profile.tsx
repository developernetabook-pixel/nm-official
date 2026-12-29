"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Leader } from "@/lib/leaders";

export function PublicProfile({ leader }: { leader: Leader }) {
  const [followed, setFollowed] = useState(false);
  const followers = leader.followerCount + (followed ? 1 : 0);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="overflow-hidden rounded-[1.8rem] border border-[#e4ebf3] bg-white shadow-[0_24px_60px_rgba(20,32,51,0.08)]">
        <div className="relative h-52 md:h-64">
          <Image
            src={leader.cover}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04101f]/55 to-transparent" />
        </div>
        <div className="px-6 pb-8 md:px-8">
          <div className="-mt-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="flex items-end gap-4">
              <div className="relative h-24 w-24 overflow-hidden rounded-[1.4rem] border-4 border-white shadow-lg">
                <Image
                  src={leader.photo}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </div>
              <div className="pb-1">
                <h1 className="text-3xl font-semibold tracking-tight text-[#142033]">
                  {leader.name} <span className="text-[#1f6feb]">✓</span>
                </h1>
                <p className="mt-1 text-sm text-[#5b6b7c]">
                  {leader.role} · {leader.city} · {leader.ward}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFollowed((current) => !current)}
              className={`inline-flex h-11 items-center rounded-full px-5 text-sm font-semibold ${
                followed ? "bg-[#1f6feb] text-white" : "bg-[#f0c14b] text-[#142033]"
              }`}
            >
              {followed ? "Followed" : "Follow"}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              [followers.toLocaleString("en-IN"), "Followers"],
              [leader.following, "Following"],
              [leader.posts, "Posts"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-[#f7f9fc] px-4 py-3">
                <p className="text-lg font-semibold text-[#142033]">{value}</p>
                <p className="text-xs text-[#5b6b7c]">{label}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-base leading-7 text-[#314155]">{leader.bio}</p>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-[#142033]">Latest post</h2>
            <article className="mt-3 rounded-2xl border border-[#e4ebf3] p-5">
              <p className="text-sm text-[#5b6b7c]">
                {leader.city} · {leader.ward}
              </p>
              <p className="mt-2 text-base leading-7 text-[#142033]">{leader.update}</p>
            </article>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-[#142033]">Manifesto</h2>
            <p className="mt-3 rounded-2xl bg-[#f7f9fc] p-5 text-sm leading-7 text-[#314155]">
              {leader.manifesto}
            </p>
          </section>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/politicians"
              className="inline-flex h-11 items-center rounded-full border border-[#d7dee8] px-5 text-sm font-semibold text-[#142033]"
            >
              All politicians
            </Link>
            <Link
              href="/politicians/plans"
              className="inline-flex h-11 items-center rounded-full bg-[#142033] px-5 text-sm font-semibold text-white"
            >
              View plans
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
