"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Leader } from "@/lib/leaders";

const PURPLE = "#5B2BE0";
const PURPLE_DEEP = "#3D16B8";
const SHELVES = [
  { id: "posts", label: "Posts" },
  { id: "reels", label: "Reels" },
  { id: "events", label: "Events" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

type ShelfId = (typeof SHELVES)[number]["id"];

function formatCount(value: number) {
  if (value >= 1000) {
    const compact = value / 1000;
    const text = compact >= 100 ? compact.toFixed(0) : compact.toFixed(1).replace(/\.0$/, "");
    return `${text}K`;
  }
  return String(value);
}

function shelfTabFrame(width: number, height: number, index: number) {
  const pad = 12;
  const join = 10;
  const topRadius = 16;
  const inset = 1.25;
  const col = (width - pad * 2) / SHELVES.length;
  const left = pad + Math.max(0, index) * col;
  const right = left + col;
  const top = inset;
  const bottom = height - inset;
  return { join, topRadius, left, right, top, bottom };
}

function shelfTabFill(width: number, height: number, index: number) {
  const { join, topRadius, left, right, top, bottom } = shelfTabFrame(width, height, index);
  return [
    `M ${left - join} ${height}`,
    `L ${left - join} ${bottom}`,
    `Q ${left} ${bottom} ${left} ${bottom - join}`,
    `L ${left} ${top + topRadius}`,
    `Q ${left} ${top} ${left + topRadius} ${top}`,
    `L ${right - topRadius} ${top}`,
    `Q ${right} ${top} ${right} ${top + topRadius}`,
    `L ${right} ${bottom - join}`,
    `Q ${right} ${bottom} ${right + join} ${bottom}`,
    `L ${right + join} ${height}`,
    "Z",
  ].join(" ");
}

function shelfTabStroke(width: number, height: number, index: number) {
  const { join, topRadius, left, right, top, bottom } = shelfTabFrame(width, height, index);
  return [
    `M ${1.25} ${bottom}`,
    `L ${left - join} ${bottom}`,
    `Q ${left} ${bottom} ${left} ${bottom - join}`,
    `L ${left} ${top + topRadius}`,
    `Q ${left} ${top} ${left + topRadius} ${top}`,
    `L ${right - topRadius} ${top}`,
    `Q ${right} ${top} ${right} ${top + topRadius}`,
    `L ${right} ${bottom - join}`,
    `Q ${right} ${bottom} ${right + join} ${bottom}`,
    `L ${width - 1.25} ${bottom}`,
  ].join(" ");
}

export function PublicProfile({ leader }: { leader: Leader }) {
  const [followed, setFollowed] = useState(false);
  const [shelf, setShelf] = useState<ShelfId>("posts");
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const bandRef = useRef<HTMLDivElement>(null);
  const [band, setBand] = useState({ w: 0, h: 0 });
  const followers = leader.followerCount + (followed ? 1 : 0);
  const following = Number.parseInt(leader.following, 10) || 0;
  const postCount = Number.parseInt(leader.posts, 10) || leader.feed.length;
  const place = `${leader.city}, ${leader.state}`;
  const shelfIndex = SHELVES.findIndex((item) => item.id === shelf);

  useEffect(() => {
    const node = bandRef.current;
    if (!node) return;
    const sync = () => setBand({ w: node.clientWidth, h: node.clientHeight });
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const shareProfile = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[32.5rem] bg-white shadow-[0_18px_50px_rgba(20,32,51,0.08)]">
      <div className="relative h-[13.95rem] overflow-hidden bg-white">
        <Image
          src={leader.cover}
          alt=""
          fill
          sizes="520px"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.32)_0%,transparent_45%,rgba(11,31,77,0.08)_100%)]" />
        <svg
          className="absolute inset-x-0 bottom-0 h-[4.5rem] w-full"
          viewBox="0 0 400 72"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 16 C 68 -4, 128 40, 200 14 C 272 -10, 332 28, 400 6 L 400 72 L 0 72 Z" fill="#FF9933" />
          <path d="M0 26 C 68 6, 128 50, 200 24 C 272 0, 332 38, 400 16 L 400 72 L 0 72 Z" fill="#FFFFFF" />
          <path d="M0 36 C 68 16, 128 58, 200 34 C 272 10, 332 48, 400 26 L 400 72 L 0 72 Z" fill="#138808" />
          <path d="M0 46 C 68 26, 128 66, 200 44 C 272 20, 332 58, 400 36 L 400 72 L 0 72 Z" fill="#FFFFFF" />
        </svg>
        <Link
          href="/politicians"
          aria-label="Go back"
          className="absolute top-3 left-3 inline-flex h-10 w-10 items-center justify-center text-white"
        >
          <ChevronLeftIcon />
        </Link>
        <div className="absolute top-3 right-3 flex items-center gap-1">
          <button
            type="button"
            aria-label={copied ? "Copied" : "Share"}
            onClick={() => void shareProfile()}
            className="inline-flex h-10 w-10 items-center justify-center text-white"
          >
            {copied ? <CheckIcon /> : <ShareIcon />}
          </button>
          <button
            type="button"
            aria-label="More"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center text-white"
          >
            <MoreIcon />
          </button>
        </div>
        {menuOpen ? (
          <div className="absolute top-14 right-3 z-10 min-w-40 rounded-2xl border border-[#e6eaf5] bg-white py-1 shadow-lg">
            <Link
              href="/politicians"
              className="block px-4 py-2 text-sm text-[#142033] hover:bg-[#f7f9fc]"
              onClick={() => setMenuOpen(false)}
            >
              All politicians
            </Link>
            <button
              type="button"
              className="block w-full px-4 py-2 text-left text-sm text-[#142033] hover:bg-[#f7f9fc]"
              onClick={() => {
                setManifestoOpen(true);
                setMenuOpen(false);
              }}
            >
              Manifesto
            </button>
          </div>
        ) : null}
      </div>

      <div className="px-[18px] pt-1.5 pb-1">
        <div className="-mt-[5.75rem] h-[110px] w-[110px]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
            <div className="relative h-[102px] w-[102px] overflow-hidden rounded-full bg-[#e8efff]">
              <Image
                src={leader.photo}
                alt=""
                fill
                sizes="102px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        <h1 className="mt-1.5 flex items-center gap-1 text-[28px] leading-8 font-bold tracking-[-0.03em] text-[#111111]">
          {leader.name}
          <VerifiedIcon />
        </h1>

        <div className="mt-1.5 flex flex-wrap gap-2">
          <span className="rounded-full border border-[#eeeeee] bg-[#fcfcfc] px-2.5 py-0.5 text-[13px] font-medium text-[#111111]">
            {leader.role}
          </span>
          <span className="rounded-full border border-[#eeeeee] bg-[#fcfcfc] px-2.5 py-0.5 text-[13px] font-medium text-[#111111]">
            {leader.ward}
          </span>
        </div>

        <p className="mt-1.5 text-[13px] leading-[15px] text-[#314155]">{leader.bio}</p>

        <p className="mt-1.5 flex items-center gap-1 text-[13px] text-[#5e6772]">
          <PinIcon />
          {place}
        </p>

        <p className="mt-2.5 flex items-center gap-2 text-sm font-medium text-[#111111]">
          <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#eef2ff] text-[#0b1f4d]">
            <FlagIcon />
          </span>
          {leader.party}
        </p>

        <p className="mt-2.5 flex flex-wrap items-baseline gap-1.5 text-sm">
          <strong className="text-[15px] font-bold text-[#111111]">{formatCount(followers)}</strong>
          <span className="font-medium text-[#5b6b7c]">followers</span>
          <span className="text-[#8a97a6]">·</span>
          <strong className="text-[15px] font-bold text-[#111111]">{formatCount(following)}</strong>
          <span className="font-medium text-[#5b6b7c]">following</span>
        </p>

        <div className="mt-3 flex gap-1.5">
          {followed ? (
            <button
              type="button"
              aria-label="Following options"
              onClick={() => setFollowed(false)}
              className="inline-flex h-10 w-[72px] items-center justify-center gap-0.5 rounded-full border-[1.5px] border-[#6b7280] bg-white text-[#6b7280]"
            >
              <PersonIcon />
              <ChevronDownIcon />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFollowed(true)}
              className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold text-white"
              style={{ background: `linear-gradient(135deg, ${PURPLE}, ${PURPLE_DEEP})` }}
            >
              <PersonAddIcon />
              Follow
            </button>
          )}
          <button
            type="button"
            onClick={() => setManifestoOpen(true)}
            className={`inline-flex h-10 items-center justify-center gap-1 rounded-full border-[1.5px] border-[#6b7280] bg-white px-2.5 text-xs font-semibold text-[#6b7280] ${
              followed ? "min-w-0 flex-1" : ""
            }`}
          >
            Manifesto
          </button>
          <Link
            href="/login"
            className={`inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold ${
              followed ? "text-white" : "border-[1.5px] border-[#6b7280] bg-white text-[#6b7280]"
            }`}
            style={
              followed
                ? { background: `linear-gradient(135deg, ${PURPLE}, ${PURPLE_DEEP})` }
                : undefined
            }
          >
            <ChatIcon />
            Message
          </Link>
        </div>
      </div>

      <div
        ref={bandRef}
        className="relative mt-[18px] bg-[#fcfcfc] pb-0.5"
        role="tablist"
        aria-label="Profile sections"
      >
        {band.w > 0 && band.h > 0 ? (
          <svg
            className="pointer-events-none absolute inset-0"
            width={band.w}
            height={band.h}
            viewBox={`0 0 ${band.w} ${band.h}`}
            aria-hidden="true"
          >
            <path d={shelfTabFill(band.w, band.h, shelfIndex)} fill="#FFFFFF" />
            <path
              d={shelfTabStroke(band.w, band.h, shelfIndex)}
              stroke="#D4D4D4"
              strokeWidth="1.5"
              fill="none"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
        <div className="relative z-10 flex px-3">
          {SHELVES.map((item) => {
            const on = shelf === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setShelf(item.id)}
                className={`mt-1 flex flex-1 items-center justify-center gap-1 px-0.5 pt-[7px] text-[12.1px] leading-[15.4px] ${
                  on ? "pb-[7px] font-bold text-[#111111]" : "pb-2 font-semibold text-[#5e6772]"
                }`}
              >
                {item.label}
                {item.id === "posts" ? (
                  <span
                    className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${
                      on ? "bg-[#5B2BE0] text-white" : "bg-[#e8e8e8] text-[#5b6b7c]"
                    }`}
                  >
                    {formatCount(postCount)}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {shelf === "reels" || shelf === "events" ? (
        <div className="px-7 py-8 text-center">
          <p className="text-[15px] font-semibold text-[#111111]">
            {shelf === "reels" ? "No reels yet" : "No events yet"}
          </p>
        </div>
      ) : null}

      {shelf === "contact" ? (
        <p className="px-4 py-8 text-center text-sm text-[#8a97a6]">No contact details added yet.</p>
      ) : null}

      {shelf === "about" ? (
        <div className="grid gap-2.5 p-4">
          <section className="rounded-[18px] border border-[#e6eaf5] bg-white p-3.5">
            <h2 className="text-[13px] font-semibold text-[#5b6b7c]">Bio</h2>
            <p className="mt-2 text-sm leading-[21px] text-[#142033]">{leader.bio}</p>
          </section>
          <section className="rounded-[18px] border border-[#e6eaf5] bg-white p-3.5">
            <h2 className="text-[13px] font-semibold text-[#5b6b7c]">Public office</h2>
            <p className="mt-3 text-xs text-[#8a97a6]">Role</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#eeeeee] bg-[#fcfcfc] px-2.5 py-0.5 text-[13px] font-medium">
                {leader.role}
              </span>
            </div>
            {[
              ["Party", leader.party],
              ["Constituency", leader.ward],
              ["District", leader.city],
              ["State", leader.state],
            ].map(([label, value]) => (
              <div key={label} className="mt-2 border-t border-[#e6eaf5] py-2.5">
                <p className="text-xs text-[#8a97a6]">{label}</p>
                <p className="mt-0.5 text-[15px] font-medium text-[#111111]">{value}</p>
              </div>
            ))}
          </section>
          <section className="rounded-[18px] border border-[#e6eaf5] bg-white p-3.5">
            <h2 className="text-[13px] font-semibold text-[#5b6b7c]">About</h2>
            <div className="mt-2 border-t border-[#e6eaf5] py-2.5">
              <p className="text-xs text-[#8a97a6]">From</p>
              <p className="mt-0.5 text-[15px] font-medium text-[#111111]">{place}</p>
            </div>
          </section>
          <section className="rounded-[18px] border border-[#e6eaf5] bg-white p-3.5">
            <h2 className="text-[13px] font-semibold text-[#5b6b7c]">Manifesto</h2>
            <p className="mt-2 text-sm leading-[21px] text-[#142033]">{leader.manifesto}</p>
          </section>
        </div>
      ) : null}

      {shelf === "posts" ? (
        <div className="grid gap-3 py-4">
          {leader.feed.map((post) => {
            const isLiked = Boolean(liked[post.id]);
            return (
              <article
                key={post.id}
                className="border-y border-[#e6eaf5] bg-white"
              >
                <div className="px-3.5 pt-3.5 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="relative h-9 w-9 overflow-hidden rounded-full bg-[#e8efff]">
                      <Image
                        src={leader.photo}
                        alt=""
                        fill
                        sizes="36px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1 text-sm font-semibold text-[#111111]">
                        {leader.name}
                        <VerifiedIcon size={14} />
                      </p>
                      <p className="text-[11px] text-[#8a97a6]">
                        {post.time} · {post.location}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2.5 text-[15.4px] leading-[23.1px] text-[#142033]">{post.text}</p>
                </div>
                <div className="flex items-center border-t border-[#eef1f6] px-2 py-1">
                  <button
                    type="button"
                    onClick={() =>
                      setLiked((current) => ({ ...current, [post.id]: !current[post.id] }))
                    }
                    className={`flex h-8 flex-1 items-center justify-center gap-1.5 text-xs font-medium ${
                      isLiked ? "text-[#5B2BE0]" : "text-[#5b6b7c]"
                    }`}
                  >
                    <HeartIcon filled={isLiked} />
                    {formatCount(post.likes + (isLiked ? 1 : 0))}
                  </button>
                  <span className="flex h-8 flex-1 items-center justify-center gap-1.5 text-xs font-medium text-[#5b6b7c]">
                    <ChatIcon />
                    {formatCount(post.comments)}
                  </span>
                  <span className="flex h-8 flex-1 items-center justify-center gap-1.5 text-xs font-medium text-[#5b6b7c]">
                    <ShareIcon />
                    {formatCount(post.shares)}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}

      {manifestoOpen ? (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/40 p-4 sm:items-center">
          <div className="w-full max-w-md rounded-[1.4rem] bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-[#111111]">Manifesto</h2>
              <button
                type="button"
                onClick={() => setManifestoOpen(false)}
                className="text-sm font-semibold text-[#5b6b7c]"
              >
                Close
              </button>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#314155]">{leader.manifesto}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function VerifiedIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-label="Verified" className="shrink-0">
      <circle cx="12" cy="12" r="10" fill="#2F6BDB" />
      <path d="M8 12.2 10.6 15 16.2 9.2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="18" cy="5" r="2.4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="19" r="2.4" stroke="currentColor" strokeWidth="1.8" />
      <path d="m8.2 10.8 7.5-4.4M8.2 13.2l7.5 4.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="5" r="1.7" />
      <circle cx="12" cy="12" r="1.7" />
      <circle cx="12" cy="19" r="1.7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12 5 5 9-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#1f6feb" aria-hidden="true">
      <path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Zm0-9.2A2.8 2.8 0 1 1 12 7a2.8 2.8 0 0 1 0 5.8Z" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5 3v18M5 4h11l-1.6 3.5L16 11H5" stroke="currentColor" strokeWidth="1.8" fill="none" />
    </svg>
  );
}

function PersonAddIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.8 19c.6-3 2.8-4.6 5.2-4.6S13.6 16 14.2 19" stroke="currentColor" strokeWidth="1.8" />
      <path d="M17 8v6M14 11h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="8" r="3.4" />
      <path d="M5 19.2c.8-3.4 3.4-5.2 7-5.2s6.2 1.8 7 5.2" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 18.5 6.2 15A7.5 7.5 0 1 1 9 19.2L5 18.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}
