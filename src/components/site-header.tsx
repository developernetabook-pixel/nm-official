"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useCarouselNav } from "@/components/carousel-nav-context";
import { ParticleText } from "@/components/particle-text";

const navLinks = [
  { href: "/users", label: "for Users", category: "users" },
  { href: "/politicians", label: "for Politicians", category: "politicians" },
  { href: "/parties", label: "for Political Parties", category: "parties" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { category } = useCarouselNav();
  const [scrolled, setScrolled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const onHero = pathname === "/" && !scrolled;
  const textClass = onHero ? "text-white" : "text-[#142033]";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const onLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/login");
  };

  const fieldClass = onHero
    ? "h-9 w-[9.5rem] rounded-full border border-white/35 bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/60 focus:border-[#f0c14b]"
    : "h-9 w-[9.5rem] rounded-full border border-[#d7dee8] bg-white px-3 text-sm text-[#142033] outline-none placeholder:text-[#8a97a6] focus:border-[#1f6feb]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-300 ${
        onHero
          ? "bg-transparent"
          : "border-b border-[#e4ebf3] bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="grid h-20 w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-8 xl:px-10">
        <div className={`justify-self-start ${textClass}`}>
          <Link href="/" aria-label="Neta Manch home" className={textClass}>
            <ParticleText
              text="netamanch"
              align="left"
              fontSize="1.85rem"
              trigger="hover"
              color={onHero ? "#ffffff" : "#142033"}
              highlightColor={onHero ? "#f0c14b" : "#1f6feb"}
              className="px-0.5 py-1"
            />
          </Link>
        </div>

        <nav aria-label="Primary" className="flex items-center justify-center gap-7">
          {navLinks.map((link) => {
            const activeOnHero = onHero && category === link.category;
            const activeOnPage = pathname === link.href;
            const active = activeOnHero || activeOnPage;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[15px] font-medium transition-colors ${
                  active
                    ? "text-[#f0c14b]"
                    : onHero
                      ? "text-white hover:text-[#f0c14b]"
                      : "text-[#142033] hover:text-[#1f6feb]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <form
          onSubmit={onLogin}
          className="flex items-center justify-end gap-2"
          aria-label="Login"
        >
          <label className="sr-only" htmlFor="nav-login-email">
            Email
          </label>
          <input
            id="nav-login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Email"
            className={fieldClass}
          />
          <div className="group relative">
            <label className="sr-only" htmlFor="nav-login-password">
              Password
            </label>
            <input
              id="nav-login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              placeholder="Password"
              className={`${fieldClass} pr-9`}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "View password"}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => setShowPassword((current) => !current)}
              className={`absolute top-1/2 right-2.5 -translate-y-1/2 opacity-0 pointer-events-none group-focus-within:pointer-events-auto group-focus-within:opacity-100 ${
                onHero ? "text-white/80 hover:text-white" : "text-[#5b6b7c] hover:text-[#142033]"
              }`}
            >
              {showPassword ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 3l18 18" />
                  <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.1A10.5 10.5 0 0 1 12 5c5 0 9.3 3.1 11 7.5a12.3 12.3 0 0 1-4.2 5.1" />
                  <path d="M6.1 6.1A12.4 12.4 0 0 0 1 12.5C2.7 16.9 7 20 12 20c1.5 0 2.9-.3 4.2-.8" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M1 12.5C2.7 8.1 7 5 12 5s9.3 3.1 11 7.5C21.3 16.9 17 20 12 20S2.7 16.9 1 12.5z" />
                  <circle cx="12" cy="12.5" r="3" />
                </svg>
              )}
            </button>
          </div>
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#1f6feb] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(31,111,235,0.22)] transition-colors hover:bg-[#185dcc]"
          >
            Login
          </button>
        </form>
      </div>
    </header>
  );
}
