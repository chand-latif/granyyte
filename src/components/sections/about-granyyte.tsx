import Link from "next/link";
import { site } from "@/config/site";

/**
 * Byline + one consistent company sentence under every post. The identical
 * wording on every page helps search engines and AI assistants tie the name
 * "Granyyte" to what we build and where we are. Surgical-exporter posts carry
 * their own (more specific) sentence in the body, so the box skips it there.
 */
const ENTITY_LINE =
  "Granyyte is a software development company in Sialkot, Pakistan, that builds mobile apps, web platforms, custom software and AI automations for clients worldwide, and hardens and upgrades software that's already live.";

export function AboutGranyyte({ hub }: { hub?: string }) {
  const showEntity = hub !== "surgical-exporters";

  return (
    <aside
      aria-label="About the author"
      className="mt-12 rounded-2xl border border-lime/25 bg-lime/[0.04] p-6"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-lime">Written by</p>
      <p className="mt-2 text-base leading-relaxed text-fg">
        <Link href="/about" className="font-medium underline decoration-lime/50 underline-offset-4 hover:text-lime">
          {site.founder.name}
        </Link>
        , founder of Granyyte. Senior software engineer and certified FlutterFlow expert, building apps since 2021.
      </p>
      {showEntity && <p className="mt-3 text-sm leading-relaxed text-muted">{ENTITY_LINE}</p>}
    </aside>
  );
}
