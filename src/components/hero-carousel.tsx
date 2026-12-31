"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useCarouselNav } from "@/components/carousel-nav-context";
import { RedirectIcon } from "@/components/hero-role-actions";
import { HeroLoginForm } from "@/components/hero-login-form";

const views = {
  users: {
    image: "/hero-politicians.jpg",
    imageClass: "md:w-[156%]",
    label: "Neta Manch for users",
    lines: ["Follow updates."],
    accent: "Choose your neta.",
    body: "See what your representative is doing, log local issues, and choose the neta for your area.",
  },
  politicians: {
    image: "/hero-politicians.jpg",
    imageClass: "md:w-[156%]",
    label: "Neta Manch for politicians",
    lines: ["Build your profile. Share your work."],
    accent: "Stay visible.",
    body: "Post updates, grow your following, and keep constituents close to the work you do every day.",
  },
  parties: {
    image: "/hero-parties-hq.jpg",
    imageClass: "md:w-[168%]",
    label: "Neta Manch for political parties",
    lines: ["Go on record. Share updates."],
    accent: "Keep supporters close.",
    body: "Publish party updates, grow supporters, and keep your political party's public work in one place.",
  },
} as const;

export function HeroCarousel() {
  const { category, setCategory } = useCarouselNav();
  const audience = category ?? "users";
  const view = views[audience];

  useEffect(() => {
    if (!category) setCategory("users");
  }, [category, setCategory]);

  return (
    <section
      aria-label={view.label}
      className="relative overflow-hidden bg-white md:min-h-[84dvh]"
    >
      <div className="grid md:min-h-[84dvh] md:grid-cols-[60%_40%]">
        <div className="relative min-h-[22rem] overflow-hidden bg-[#07111f] md:min-h-[84dvh]">
          <Image
            src={view.image}
            alt=""
            width={1280}
            height={720}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 768px) 220vw, 94vw"
            className={`absolute right-0 bottom-0 h-full w-auto max-w-none md:h-auto ${view.imageClass}`}
          />
        </div>

        <div className="flex min-h-0 flex-col bg-white px-5 pt-8 pb-5 sm:px-8 md:min-h-[84dvh] md:px-8 md:pt-11 md:pb-6">
          <div className="flex w-full flex-col items-stretch gap-7">
            <div className="w-full text-left">
              <h1 className="text-[1.45rem] font-semibold leading-[1.28] tracking-tight text-[#142033] sm:text-[1.65rem] md:text-[1.9rem] lg:text-[2.1rem]">
                {view.lines[0]}
                {audience === "users" ? <br /> : " "}
                <span className="font-medium text-[#5b6b7c]">{view.accent}</span>
              </h1>
              <p className="mt-3 text-xs leading-4 text-[#3d4c5c] md:text-[0.8rem] md:leading-5">
                {view.body}
              </p>
            </div>

            <HeroLoginForm
              key={audience}
              door={audience === "politicians" ? "politician" : audience === "parties" ? "party" : "user"}
            />

            {audience === "users" ? (
              <div className="mt-3 flex w-full flex-col gap-2.5">
                <Link
                  href="/login?as=politician"
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-[#8b97a6] bg-transparent px-4 text-[13px] font-semibold whitespace-nowrap text-[#5b6b7c] transition-colors hover:bg-[#f4f6f8]"
                >
                  Login / Register as Politician
                  <RedirectIcon className="h-3 w-3" />
                </Link>
                <Link
                  href="/login?as=party"
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-[#8b97a6] bg-transparent px-4 text-[13px] font-semibold whitespace-nowrap text-[#5b6b7c] transition-colors hover:bg-[#f4f6f8]"
                >
                  Login / Register your political party
                  <RedirectIcon className="h-3 w-3" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
