import type { Metadata } from "next";
import { LoginPanel } from "@/components/login-panel";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to Neta Manch as a user, politician, or political party.",
};

export default function LoginPage() {
  return (
    <>
      <main className="flex-1 bg-[#f7f9fc] px-6 pt-28 pb-16">
        <LoginPanel />
      </main>
      <SiteFooter />
    </>
  );
}
