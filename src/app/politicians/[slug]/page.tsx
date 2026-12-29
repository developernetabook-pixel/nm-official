import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicProfile } from "@/components/public-profile";
import { SiteFooter } from "@/components/site-footer";
import { leaderBySlug, leaders } from "@/lib/leaders";

export function generateStaticParams() {
  return leaders.map((leader) => ({ slug: leader.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const leader = leaderBySlug(slug);
  if (!leader) return { title: "Politician" };
  return {
    title: leader.name,
    description: `${leader.name}, ${leader.role} in ${leader.city}.`,
  };
}

export default async function PoliticianProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const leader = leaderBySlug(slug);
  if (!leader) notFound();

  return (
    <>
      <main className="flex-1 bg-[#f7f9fc] px-6 pt-28 pb-16">
        <PublicProfile leader={leader} />
      </main>
      <SiteFooter />
    </>
  );
}
