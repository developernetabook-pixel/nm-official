import Link from "next/link";

export function RedirectIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 11.5 11.5 4.5" />
      <path d="M6.5 4.5h5v5" />
    </svg>
  );
}

export function HeroRoleActions() {
  return (
    <section
      aria-label="Politician and political party access"
      className="border-b border-[#e8edf3] bg-white md:hidden"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-5 sm:px-8">
        <Link
          href="/login?as=politician"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#8b97a6] bg-transparent px-5 text-sm font-semibold text-[#5b6b7c] transition-colors hover:bg-[#f4f6f8]"
        >
          Login / Register as Politician
          <RedirectIcon />
        </Link>
        <Link
          href="/login?as=party"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#8b97a6] bg-transparent px-5 text-sm font-semibold text-[#5b6b7c] transition-colors hover:bg-[#f4f6f8]"
        >
          Login / Register your political party
          <RedirectIcon />
        </Link>
      </div>
    </section>
  );
}
