import { services } from "@/content/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ServicesIndex, type ServiceRow } from "./services-index";

export function ServicesSection() {
  // Icons render here on the server; the interactive index gets plain data.
  const items: ServiceRow[] = services.map((s) => {
    const Icon = s.icon;
    return {
      slug: s.slug,
      title: s.title,
      excerpt: s.excerpt,
      tech: s.tech.slice(0, 3),
      icon: <Icon aria-hidden />,
    };
  });

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        number="01"
        label="Services"
        title="Everything you need to go from idea to launch"
        description="Four disciplines, one team. We design it, build it and ship it, then keep it patched and up to date."
      />
      <Reveal>
        <ServicesIndex items={items} />
      </Reveal>
    </section>
  );
}
