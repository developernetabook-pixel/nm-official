"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { leaders } from "@/lib/leaders";

const aarav = leaders[0];

function FollowedButton() {
  return (
    <span className="inline-flex h-8 items-center rounded-full bg-[#1f6feb] px-3 text-xs font-semibold text-white">
      Followed
    </span>
  );
}

function VerifiedMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1f6feb] text-[9px] font-bold text-white"
    >
      ✓
    </span>
  );
}

export function UsersHeroCard() {
  return (
    <article className="w-full max-w-[22.5rem] rounded-[1.35rem] bg-white p-4 shadow-[0_24px_60px_rgba(4,16,31,0.28)]">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#142033]">Politician update</h2>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#d23b3b] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d23b3b]" />
          Live
        </span>
      </div>
      <div className="mt-3 flex gap-3">
        <div className="relative h-[4.6rem] w-[4.6rem] shrink-0 overflow-hidden rounded-xl">
          <Image
            src={aarav.photo}
            alt=""
            fill
            sizes="74px"
            className="object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#142033]">Aarav Sharma</p>
          <p className="mt-1 text-sm leading-5 text-[#314155]">
            New community center road repairs are underway.
          </p>
          <p className="mt-1 text-xs text-[#5b6b7c]">2h ago · 12K Views</p>
        </div>
      </div>
    </article>
  );
}

export function PoliticiansHeroCard() {
  const [followers, setFollowers] = useState(12480);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setFollowers((current) => (current >= 12640 ? 12480 : current + 1));
    }, 70);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[23.5rem]">
      <span className="hero-float-chip hero-float-chip-a" aria-hidden="true">
        👍
      </span>
      <span className="hero-float-chip hero-float-chip-b" aria-hidden="true">
        ❤️
      </span>
      <span className="hero-float-chip hero-float-chip-c" aria-hidden="true">
        🤝
      </span>
      <span className="hero-float-chip hero-float-chip-d" aria-hidden="true">
        👍
      </span>

      <article className="relative rounded-[1.35rem] bg-white p-4 shadow-[0_24px_60px_rgba(4,16,31,0.28)]">
        <div className="flex items-start gap-3">
          <div className="relative h-14 w-14 overflow-hidden rounded-2xl">
            <Image
              src={aarav.photo}
              alt=""
              fill
              sizes="56px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-[15px] font-semibold text-[#142033]">
                Aarav Sharma
              </p>
              <VerifiedMark />
            </div>
            <p className="text-xs text-[#5b6b7c]">Politician · New Delhi</p>
            <p className="mt-0.5 text-xs font-medium text-[#314155]">
              {followers.toLocaleString("en-IN")} Followers
            </p>
          </div>
          <FollowedButton />
        </div>
        <p className="mt-3 text-sm leading-6 text-[#314155]">
          Working for a stronger and more developed India.
        </p>
      </article>
    </div>
  );
}
