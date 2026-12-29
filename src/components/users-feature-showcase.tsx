"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { leaderByName, leaders } from "@/lib/leaders";

const features = [
  {
    id: "updates",
    step: "01",
    title: "Follow updates",
    caption: "Open a politician profile, follow them, and see their updates.",
  },
  {
    id: "complaints",
    step: "02",
    title: "Log complaints",
    caption: "",
  },
  {
    id: "surveys",
    step: "03",
    title: "Take surveys",
    caption: "Vote on what your area needs, then see the results.",
  },
] as const;

const screens = [
  { id: "updates", feature: "updates", hold: 5000 },
  { id: "profiles", feature: "updates", hold: 4800 },
  { id: "profile", feature: "updates", hold: 4800 },
  { id: "followed", feature: "updates", hold: 4600 },
  { id: "complaint", feature: "complaints", hold: 4600 },
  { id: "submitted", feature: "complaints", hold: 4400 },
  { id: "survey", feature: "surveys", hold: 4600 },
  { id: "results", feature: "surveys", hold: 5200 },
] as const;

type ScreenId = (typeof screens)[number]["id"];
type FeatureId = (typeof features)[number]["id"];

function firstScreenFor(feature: FeatureId) {
  return screens.findIndex((screen) => screen.feature === feature);
}

const aarav = leaders[0];

export function UsersFeatureSteps({
  activeFeature,
  onSelect,
}: {
  activeFeature: FeatureId;
  onSelect: (feature: FeatureId) => void;
}) {
  const feature = features.find((item) => item.id === activeFeature) ?? features[0];

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
        How it works
      </p>
      <ol className="mt-3 grid gap-2">
        {features.map((item) => {
          const selected = item.id === feature.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                className={`flex w-full items-center gap-3 rounded-full border px-3 py-2 text-left transition-colors duration-500 ${
                  selected
                    ? "border-[#f0c14b]/70 bg-[#f0c14b]/12 text-white"
                    : "border-white/12 bg-white/5 text-white/72"
                }`}
                aria-current={selected ? "step" : undefined}
              >
                <span className="text-[11px] font-bold tracking-[0.08em] text-[#f0c14b]">
                  {item.step}
                </span>
                <strong className="text-[13px] font-semibold">{item.title}</strong>
              </button>
            </li>
          );
        })}
      </ol>
      {feature.caption ? (
        <p className="mt-3 max-w-xs text-sm leading-6 text-white/82">{feature.caption}</p>
      ) : null}
    </div>
  );
}

export function UsersFeatureStage({
  active,
  screenIndex,
}: {
  active: boolean;
  screenIndex: number;
}) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[24rem]" aria-live="polite">
      <div className="relative h-[26.5rem]">
        {screens.map((item, index) => {
          const selected = index === screenIndex;
          return (
            <div
              key={item.id}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                selected
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-3 opacity-0"
              }`}
              aria-hidden={!selected}
            >
              <StageScreen
                id={item.id}
                animate={selected && active && !reduceMotion}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function useUsersFeatureCycle(active: boolean) {
  const [screenIndex, setScreenIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const screen = screens[screenIndex];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!active || reduceMotion) return;
    const timer = window.setTimeout(() => {
      setScreenIndex((current) => (current + 1) % screens.length);
    }, screen.hold);
    return () => window.clearTimeout(timer);
  }, [active, reduceMotion, screen.hold, screenIndex]);

  const goToFeature = (featureId: FeatureId) => {
    const next = firstScreenFor(featureId);
    if (next >= 0) setScreenIndex(next);
  };

  return {
    screenIndex,
    featureId: screen.feature,
    goToFeature,
  };
}

function Portrait({
  name,
  size,
  rounded = "rounded-full",
}: {
  name: string;
  size: string;
  rounded?: string;
}) {
  const leader = leaderByName(name) ?? aarav;
  return (
    <div className={`relative ${size} overflow-hidden ${rounded}`}>
      <Image src={leader.photo} alt="" fill sizes="72px" className="object-cover object-top" />
    </div>
  );
}

function StageScreen({ id, animate }: { id: ScreenId; animate: boolean }) {
  if (id === "updates") {
    return (
      <div className="flex h-full flex-col text-white">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
          Public updates
        </p>
        <div className="mt-5 flex items-center gap-3">
          <Portrait name={aarav.name} size="h-12 w-12" />
          <div>
            <p className="text-sm font-semibold">
              {aarav.name} <span className="text-[#7eb6ff]">✓</span>
            </p>
            <p className="text-xs text-white/65">New Delhi · 2h ago</p>
          </div>
        </div>
        <p className="mt-5 text-xl leading-7 font-semibold">
          New community centre road repairs are underway.
        </p>
        <p className="mt-3 text-sm leading-6 text-white/75">
          Ward 14 residents can follow this work and ask for the next update.
        </p>
        <div className="mt-5 border-l-2 border-[#f0c14b] pl-4">
          <p className="text-xs font-semibold text-[#f0c14b]">Next update</p>
          <p className="mt-1 text-sm leading-6 text-white/85">
            Drainage work on the community centre road starts Monday.
          </p>
        </div>
        <div className="mt-auto flex justify-between pt-6 text-xs font-medium text-white/60">
          <span>12.5K likes</span>
          <span>842 comments</span>
        </div>
      </div>
    );
  }

  if (id === "profiles") {
    return (
      <div className="flex h-full flex-col text-white">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
          Politicians
        </p>
        <div className="mt-5 flex flex-1 flex-col">
          {leaders.map((leader, index) => (
            <div
              key={leader.slug}
              className="flex items-center gap-3 border-b border-white/15 py-3.5"
            >
              <Portrait name={leader.name} size="h-11 w-11" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{leader.name}</p>
                <p className="truncate text-xs text-white/65">
                  {leader.city} · {leader.ward}
                </p>
              </div>
              <span
                className={`text-xs font-semibold ${
                  index === 0 ? "text-[#f0c14b]" : "text-white/70"
                }`}
              >
                {index === 0 ? "Open" : "View"}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "profile" || id === "followed") {
    const followed = id === "followed";
    return (
      <div className="flex h-full flex-col text-white">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
          Profile
        </p>
        <div className="mt-5 flex items-center gap-3">
          <Portrait name={aarav.name} size="h-16 w-16" rounded="rounded-2xl" />
          <div>
            <p className="text-lg font-semibold">
              {aarav.name} <span className="text-[#7eb6ff]">✓</span>
            </p>
            <p className="text-xs text-white/65">Politician · New Delhi</p>
            <p className="text-xs font-medium text-white/85">12.4K Followers</p>
          </div>
        </div>
        <p className="mt-5 text-sm leading-6 text-white/80">
          Public updates on roads, water, and ward work.
        </p>
        <div className="mt-5 border-l-2 border-[#f0c14b] pl-4">
          <p className="text-xs font-semibold text-[#f0c14b]">Latest update</p>
          <p className="mt-1 text-sm leading-6 text-white/90">
            Community centre road repairs are underway.
          </p>
        </div>
        <div
          className={`mt-auto inline-flex h-11 w-full items-center justify-center rounded-full text-sm font-semibold ${
            followed ? "bg-[#1f6feb] text-white" : "bg-[#f0c14b] text-[#142033]"
          }`}
        >
          {followed ? "Followed" : "Follow"}
        </div>
      </div>
    );
  }

  if (id === "complaint") {
    return (
      <div className="flex h-full flex-col text-white">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
          Raise a complaint
        </p>
        <p className="mt-5 text-sm font-semibold">Select Category</p>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {[
            ["Roads", true],
            ["Water", false],
            ["Electricity", false],
            ["Other", false],
          ].map(([label, selected]) => (
            <div
              key={String(label)}
              className={`border-b px-1 py-3 text-sm font-semibold ${
                selected
                  ? "border-[#f0c14b] text-[#f0c14b]"
                  : "border-white/20 text-white/80"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs font-semibold text-white/60">Ward 14, New Delhi</p>
        <p className="mt-1 text-sm leading-6 text-white/85">
          Street lights near the community centre are not working.
        </p>
        <div className="mt-auto inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1f6feb] text-sm font-semibold text-white">
          Submit Complaint
        </div>
      </div>
    );
  }

  if (id === "submitted") {
    return (
      <div className="flex h-full flex-col text-white">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
          Complaint
        </p>
        <div className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1f9d57] text-2xl text-white">
          ✓
        </div>
        <p className="mt-4 text-2xl font-semibold">Complaint Submitted</p>
        <p className="mt-2 text-sm leading-6 text-white/75">
          Your complaint has been registered successfully.
        </p>
        <p className="mt-6 text-sm font-semibold">#NM-24876</p>
        <p className="text-xs font-medium text-[#8ee0b0]">Under Review</p>
        <div className="mt-auto inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1f6feb] text-sm font-semibold text-white">
          Track Status
        </div>
      </div>
    );
  }

  if (id === "survey") {
    return (
      <div className="flex h-full flex-col text-white">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
          Area survey
        </p>
        <p className="mt-5 text-xl leading-7 font-semibold">
          Which project is most important for your area?
        </p>
        <div className="mt-5 grid gap-1">
          {[
            ["Better Roads", true],
            ["More Parks", false],
            ["Improved Healthcare", false],
          ].map(([label, selected]) => (
            <div
              key={String(label)}
              className={`flex items-center justify-between border-b py-3 text-sm font-semibold ${
                selected
                  ? "border-[#f0c14b] text-[#f0c14b]"
                  : "border-white/20 text-white/80"
              }`}
            >
              {label}
              {selected ? <span>✓</span> : null}
            </div>
          ))}
        </div>
        <div className="mt-auto inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1f6feb] text-sm font-semibold text-white">
          Vote
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col text-white">
      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
        Survey results
      </p>
      <div className="mt-6">
        <ResultBar label="Better Roads" value={52} animate={animate} />
        <ResultBar label="More Parks" value={32} animate={animate} />
        <ResultBar label="Improved Healthcare" value={16} animate={animate} />
      </div>
      <p className="mt-auto text-sm leading-6 text-white/70">
        1,240 residents in Ward 14 voted in this survey.
      </p>
    </div>
  );
}

function ResultBar({
  label,
  value,
  animate,
}: {
  label: string;
  value: number;
  animate: boolean;
}) {
  return (
    <div className="mb-5">
      <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-white">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/15">
        <div
          className={`h-full rounded-full bg-[#f0c14b] ${animate ? "users-result-bar" : ""}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
