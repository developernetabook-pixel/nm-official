import { HeroCarousel } from "@/components/hero-carousel";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col">
      <HeroCarousel />
      <SiteFooter />
    </main>
  );
}
