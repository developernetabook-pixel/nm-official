import type { Metadata } from "next";
import { PoliticianRegisterForm } from "@/components/politician-register-form";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Politician sign up",
  description: "Create a Neta Manch politician profile.",
};

export default function PoliticianRegisterPage() {
  return (
    <>
      <main className="flex-1 bg-[#f7f9fc] px-6 pt-28 pb-16">
        <PoliticianRegisterForm />
      </main>
      <SiteFooter />
    </>
  );
}
