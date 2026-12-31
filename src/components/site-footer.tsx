import Link from "next/link";

const links = [
  { href: "/users", label: "Users" },
  { href: "/politicians", label: "Politicians" },
  { href: "/parties", label: "Political Parties" },
  { href: "/politicians/plans", label: "Plans" },
  { href: "/login", label: "Login" },
  { href: "/signup", label: "Signup" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e4ebf3] bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-8 pt-16 pb-10 md:flex-row md:items-center md:justify-between md:py-10 xl:px-10">
        <div>
          <p className="text-lg font-semibold text-[#142033]">netamanch</p>
          <p className="mt-1 text-sm text-[#5b6b7c]">
            The public record of political life.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#314155] hover:text-[#1f6feb]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
