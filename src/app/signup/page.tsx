import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { UserSignupForm } from "@/components/user-signup-form";

export const metadata: Metadata = {
  title: "Signup",
  description: "Create a Neta Manch user account.",
};

export default function SignupPage() {
  return (
    <>
      <main className="flex-1 bg-[#f7f9fc] px-6 pt-28 pb-16">
        <UserSignupForm />
      </main>
      <SiteFooter />
    </>
  );
}
