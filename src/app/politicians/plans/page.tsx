import type { Metadata } from "next";
import { PlansBoard } from "@/components/plans-board";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Pricing plans",
  description: "Silver, Gold, Platinum, and Elite plans for politicians on Neta Manch.",
};

export default function PoliticianPlansPage() {
  return (
    <>
      <main className="flex-1 bg-[#f7f9fc] px-6 pt-28 pb-16">
        <PlansBoard />
      </main>
      <SiteFooter />
    </>
  );
}
