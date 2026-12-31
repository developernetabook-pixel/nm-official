"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCarouselNav, type CarouselCategory } from "@/components/carousel-nav-context";
import { RedirectIcon } from "@/components/hero-role-actions";
import { ParticleText } from "@/components/particle-text";

const audienceOptions: { id: CarouselCategory; label: string }[] = [
  { id: "users", label: "for users" },
  { id: "politicians", label: "for politician" },
  { id: "parties", label: "for political parties" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [audienceOpen, setAudienceOpen] = useState(false);
  const audienceRef = useRef<HTMLDivElement>(null);
  const { category, setCategory } = useCarouselNav();
  const audience = category ?? "users";
  const audienceLabel =
    audienceOptions.find((option) => option.id === audience)?.label ?? "for users";
  const onHero = pathname === "/" && !scrolled && !menuOpen;
  const textClass = onHero ? "text-white" : "text-[#142033]";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setAudienceOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!audienceOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!audienceRef.current?.contains(event.target as Node)) {
        setAudienceOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAudienceOpen(false);
    };
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [audienceOpen]);

  const switchAudience = (next: CarouselCategory) => {
    setCategory(next);
    setAudienceOpen(false);
    if (pathname !== "/") router.push("/");
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-300 ${
        onHero
          ? "bg-transparent"
          : "border-b border-[#e4ebf3] bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="grid h-20 w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-5 md:gap-4 md:px-8 xl:px-10">
        <div ref={audienceRef} className={`relative justify-self-start ${textClass}`}>
          <div className="flex items-center gap-1">
            <Link href="/" aria-label="Neta Manch home" className={textClass}>
              <ParticleText
                text="netamanch"
                align="left"
                fontSize="1.85rem"
                trigger="hover"
                color={onHero ? "#ffffff" : "#142033"}
                highlightColor={onHero ? "#f0c14b" : "#1f6feb"}
                className="px-0.5"
              />
            </Link>
            {audience === "users" ? (
              <button
                type="button"
                className={`inline-flex h-6 w-6 items-center justify-center ${
                  onHero ? "text-white/90 hover:text-white" : "text-[#5b6b7c] hover:text-[#142033]"
                }`}
                aria-haspopup="listbox"
                aria-expanded={audienceOpen}
                aria-label="Switch audience"
                onClick={() => setAudienceOpen((current) => !current)}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className={`h-3.5 w-3.5 transition-transform ${audienceOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </button>
            ) : null}
          </div>
          {audience !== "users" ? (
            <button
              type="button"
              className={`inline-flex items-center gap-0.5 px-0.5 text-[11px] font-semibold tracking-wide ${
                onHero ? "text-white/90 hover:text-white" : "text-[#5b6b7c] hover:text-[#142033]"
              }`}
              aria-haspopup="listbox"
              aria-expanded={audienceOpen}
              aria-label="Switch audience"
              onClick={() => setAudienceOpen((current) => !current)}
            >
              {audienceLabel}
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className={`h-3 w-3 transition-transform ${audienceOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          ) : null}
          {audienceOpen ? (
            <div
              role="listbox"
              aria-label="Audience"
              className="absolute top-full left-0 z-30 mt-1 w-max overflow-hidden rounded-lg border border-[#e4ebf3] bg-white py-0.5 shadow-[0_12px_30px_rgba(20,32,51,0.12)]"
            >
              {audienceOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  role="option"
                  aria-selected={option.id === audience}
                  className={`flex w-full items-center px-2.5 py-1.5 text-left text-[13px] ${
                    option.id === audience
                      ? "bg-[#f4f7fb] font-semibold text-[#142033]"
                      : "text-[#3d4c5c] hover:bg-[#f7f9fc]"
                  }`}
                  onClick={() => switchAudience(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {pathname === "/" ? (
          <div />
        ) : (
          <nav aria-label="Primary" className="hidden items-center justify-center gap-2 md:flex">
            <Link
              href="/login?as=politician"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[#8b97a6] bg-transparent px-3 text-[12px] font-semibold whitespace-nowrap text-[#5b6b7c] transition-colors hover:bg-[#f4f6f8] lg:px-4 lg:text-[13px]"
            >
              Login / Register as Politician
              <RedirectIcon className="h-3 w-3" />
            </Link>
            <Link
              href="/login?as=party"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[#8b97a6] bg-transparent px-3 text-[12px] font-semibold whitespace-nowrap text-[#5b6b7c] transition-colors hover:bg-[#f4f6f8] lg:px-4 lg:text-[13px]"
            >
              Login / Register your political party
              <RedirectIcon className="h-3 w-3" />
            </Link>
          </nav>
        )}

        <div className="flex items-center justify-end">
          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden ${
              onHero ? "text-white" : "text-[#142033]"
            }`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-[#e4ebf3] bg-white px-5 py-5 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            <Link
              href="/login?as=politician"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#8b97a6] bg-transparent px-5 text-sm font-semibold text-[#5b6b7c]"
            >
              Login / Register as Politician
              <RedirectIcon />
            </Link>
            <Link
              href="/login?as=party"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#8b97a6] bg-transparent px-5 text-sm font-semibold text-[#5b6b7c]"
            >
              Login / Register your political party
              <RedirectIcon />
            </Link>
            <Link
              href="/login"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-[#d7dee8] px-5 text-sm font-semibold text-[#142033]"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#142033] px-5 text-sm font-semibold text-white"
            >
              Signup
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
