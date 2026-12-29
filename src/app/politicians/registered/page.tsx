"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteFooter } from "@/components/site-footer";
import { REGISTRATION_STORAGE_KEY, personName, type RegistrationData } from "@/lib/politician-form";

export default function PoliticianRegisteredPage() {
  const [name, setName] = useState("");

  useEffect(() => {
    const raw = window.localStorage.getItem(REGISTRATION_STORAGE_KEY);
    if (!raw) return;
    try {
      setName(personName(JSON.parse(raw) as RegistrationData));
    } catch {
      setName("");
    }
  }, []);

  return (
    <>
      <main className="flex flex-1 flex-col items-center justify-center bg-[#f7f9fc] px-6 pt-28 pb-16 text-center">
        <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#e5f6ec] text-4xl text-[#15915a]">
          ✓
        </div>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#142033]">Profile created</h1>
        <p className="mt-3 text-base text-[#5b6b7c]">Your profile was created successfully.</p>
        {name ? <p className="mt-4 text-lg font-semibold text-[#142033]">{name}</p> : null}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/politicians/plans"
            className="inline-flex h-11 items-center rounded-full bg-[#1f6feb] px-5 text-sm font-semibold text-white"
          >
            Choose a plan
          </Link>
          <Link
            href="/politicians/aarav-sharma"
            className="inline-flex h-11 items-center rounded-full border border-[#d7dee8] px-5 text-sm font-semibold text-[#142033]"
          >
            See a public profile
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
