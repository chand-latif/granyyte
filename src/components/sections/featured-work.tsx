import { homeProjects } from "@/content/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { WorkPanels, type PanelProject } from "./work-panels";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Magnetic } from "@/components/fx/magnetic";

export function FeaturedWork() {
  // Only what the panels render, so case-study text stays off the homepage payload.
  const panels: PanelProject[] = homeProjects.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    tagline: p.tagline,
    platforms: p.platforms,
    cover: p.cover,
    mark: p.mark,
    icon: p.icon,
    screenshot: p.screenshot,
    logo: p.logo,
    links: p.links,
    private: p.private,
    concept: p.concept,
  }));

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        number="02"
        label="Selected Work"
        title="Products we've shipped"
        description="Marketplaces, B2B tools, wellness apps, and CRMs, built for clients across Europe, the Middle East, and beyond."
      />
      <Reveal>
        <WorkPanels projects={panels} />
      </Reveal>
      <Reveal className="mt-14 text-center">
        <Magnetic>
          <Button href="/work" variant="outline" size="lg" showArrow>
            View all case studies
          </Button>
        </Magnetic>
      </Reveal>
    </section>
  );
}
