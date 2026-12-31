import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginPanel } from "@/components/login-panel";
import { SiteFooter } from "@/components/site-footer";
import type { Door } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to Neta Manch as a user, politician, or political party.",
};

function doorFromQuery(value: string | string[] | undefined): Door {
  const as = Array.isArray(value) ? value[0] : value;
  if (as === "politician" || as === "party") return as;
  return "user";
}

async function LoginFromParams({
  searchParams,
}: {
  searchParams: Promise<{ as?: string | string[] }>;
}) {
  const params = await searchParams;
  return <LoginPanel initialDoor={doorFromQuery(params.as)} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ as?: string | string[] }>;
}) {
  return (
    <>
      <main className="flex-1 bg-[#f7f9fc] px-6 pt-28 pb-16">
        <Suspense
          fallback={
            <div className="mx-auto h-[32rem] w-full max-w-5xl rounded-[1.8rem] border border-[#e4ebf3] bg-white" />
          }
        >
          <LoginFromParams searchParams={searchParams} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
