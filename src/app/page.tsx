import { HeroCarousel } from "@/components/hero-carousel";
import { HomeSections } from "@/components/home-sections";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col">
      <HeroCarousel />
      <HomeSections />
      <SiteFooter />
    </main>
  );
}
