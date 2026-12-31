import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/forgot-password-form";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your Neta Manch password.",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <main className="flex-1 bg-[#f7f9fc] px-6 pt-28 pb-16">
        <ForgotPasswordForm />
      </main>
      <SiteFooter />
    </>
  );
}
