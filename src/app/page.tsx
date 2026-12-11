import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { ServicesSection } from "@/components/sections/services-section";
import { MegaMarquee } from "@/components/sections/mega-marquee";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand } from "@/components/sections/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesSection />
      <MegaMarquee items={["DESIGN", "BUILD", "SHIP", "ITERATE"]} />
      <FeaturedWork />
      <Process />
      <Testimonials />
      <CtaBand />
    </>
  );
}
