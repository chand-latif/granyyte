"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Project } from "@/content/projects";
import { Tag } from "@/components/ui/badge";
import { ProjectCover } from "./project-cover";

/** Only the fields the panels render, so the homepage doesn't ship case-study text. */
export type PanelProject = Pick<
  Project,
  | "slug"
  | "name"
  | "category"
  | "tagline"
  | "platforms"
  | "cover"
  | "mark"
  | "icon"
  | "screenshot"
  | "logo"
  | "links"
  | "private"
  | "concept"
>;

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * Homepage "Selected work" (Chand's pick, 2026-12-11). Desktop: four panels in
 * a row; the active one widens to show the project, the others fold into slim
 * strips with a vertical name. Hover or focus picks the active panel, and on
 * touch the first tap opens a panel instead of navigating. Phones: a
 * tap-to-open accordion.
 */
export function WorkPanels({ projects }: { projects: PanelProject[] }) {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState(0);
  // On touch, the first tap on a folded panel opens it instead of navigating.
  const press = useRef<{ type: string; wasActive: boolean } | null>(null);
  const total = projects.length;

  return (
    <>
      {/* Desktop / tablet */}
      <div className="hidden h-[32rem] gap-3 md:flex">
        {projects.map((p, i) => {
          const on = active === i;
          return (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              data-cursor="view"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onPointerDown={(e) => {
                press.current = { type: e.pointerType, wasActive: active === i };
              }}
              onClick={(e) => {
                const t = press.current;
                if (t && t.type !== "mouse" && !t.wasActive) {
                  e.preventDefault();
                  setActive(i);
                }
              }}
              className={`group relative min-w-0 basis-0 overflow-hidden rounded-3xl border bg-raised transition-[flex-grow,border-color,box-shadow] duration-500 motion-reduce:transition-none ${EASE} ${
                on
                  ? "grow-[6] border-lime/40 shadow-[0_0_56px_rgb(200_243_29/0.12)]"
                  : "grow border-edge-strong hover:border-lime/30"
              }`}
            >
              {/* Backdrop */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.cover} transition-opacity duration-500 ${on ? "opacity-100" : "opacity-50"}`}
                aria-hidden
              />
              <div className="absolute inset-0 bg-dot-grid" aria-hidden />

              {/* Folded strip */}
              <div
                className={`absolute inset-0 flex flex-col items-center justify-between py-7 transition-opacity duration-300 ${
                  on ? "pointer-events-none opacity-0" : "opacity-100 delay-200"
                }`}
                aria-hidden={on}
              >
                <span className="font-mono text-sm text-lime">{pad(i + 1)}</span>
                <span
                  className={`max-h-[21rem] rotate-180 overflow-hidden text-ellipsis whitespace-nowrap font-display font-bold tracking-tight text-fg/80 transition-colors [writing-mode:vertical-rl] group-hover:text-lime ${
                    p.name.length > 22 ? "text-lg" : "text-xl"
                  }`}
                >
                  {p.name}
                </span>
                <span className="flex flex-col items-center gap-3">
                  <Plus className="size-4 text-lime" />
                  <MiniMark project={p} />
                </span>
              </div>

              {/* Open panel */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  on ? "opacity-100 delay-200" : "pointer-events-none opacity-0"
                }`}
                aria-hidden={!on}
              >
                <span
                  className="pointer-events-none absolute -bottom-6 right-4 select-none font-display text-[10rem] font-bold leading-none text-stroke opacity-40"
                  aria-hidden
                >
                  {pad(i + 1)}
                </span>
                <div className="absolute right-8 top-8 lg:right-12 lg:top-12">
                  <ProjectCover project={p} size={p.icon ? "stack" : "card"} />
                </div>
                <div className="absolute left-8 top-8 flex items-center gap-3 lg:left-10 lg:top-10">
                  <span className="font-mono text-sm text-lime">
                    {pad(i + 1)} / {pad(total)}
                  </span>
                </div>
                <div className="absolute bottom-8 left-8 w-[22rem] lg:bottom-10 lg:left-10 lg:w-[24rem]">
                  <h3 className="font-display text-4xl font-bold tracking-tight text-fg">{p.name}</h3>
                  <p className="mt-1 font-serif text-lg italic text-muted">{p.category}</p>
                  <p className="mt-4 text-sm leading-relaxed text-soft">{p.tagline}</p>
                  <p className="mt-4 flex items-center gap-2 font-mono text-xs text-soft">
                    <span className="size-2 rounded-full bg-lime animate-pulse-dot" aria-hidden />
                    {projectStatus(p)}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="mr-1 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-ink shadow-[0_0_24px_rgb(200_243_29/0.25)] transition-shadow duration-300 group-hover:shadow-[0_0_40px_rgb(200_243_29/0.45)]">
                      View case study
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    {p.platforms.map((pl) => (
                      <Tag key={pl}>{pl}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Phones: accordion */}
      <div className="space-y-3 md:hidden">
        {projects.map((p, i) => {
          const open = openMobile === i;
          return (
            <div
              key={p.slug}
              className={`overflow-hidden rounded-2xl border bg-raised transition-colors ${open ? "border-lime/40" : "border-edge-strong"}`}
            >
              <button
                type="button"
                onClick={() => setOpenMobile(open ? -1 : i)}
                aria-expanded={open}
                className="flex w-full items-center gap-4 px-4 py-4 text-left"
              >
                <MiniMark project={p} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-lg font-bold text-fg">{p.name}</span>
                  <span className="block truncate font-serif text-sm italic text-muted">{p.category}</span>
                </span>
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-300 ${
                    open ? "rotate-45 border-lime bg-lime text-ink" : "border-edge-strong text-lime"
                  }`}
                  aria-hidden
                >
                  <Plus className="size-4" />
                </span>
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${p.cover}`}>
                    <div className="absolute inset-0 bg-dot-grid" aria-hidden />
                    <ProjectCover project={p} size="card" />
                  </div>
                  <div className="px-4 pb-5 pt-4">
                    <p className="text-sm leading-relaxed text-soft">{p.tagline}</p>
                    <p className="mt-3 flex items-center gap-2 font-mono text-xs text-soft">
                      <span className="size-2 rounded-full bg-lime" aria-hidden />
                      {projectStatus(p)}
                    </p>
                    <Link
                      href={`/work/${p.slug}`}
                      tabIndex={open ? 0 : -1}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-ink"
                    >
                      View case study
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** One plain line saying where a project lives, derived from its links. */
function projectStatus(p: PanelProject): string {
  if (p.private) return "Private internal tool";
  if (p.concept) return "Concept build with a live demo";
  const ios = Boolean(p.links?.appStore);
  const android = Boolean(p.links?.playStore);
  if (ios && android) return "Live on the App Store and Google Play";
  if (android && p.links?.appStoreSoon) return "Live on Google Play, App Store soon";
  if (android) return "Live on Google Play";
  if (ios) return "Live on the App Store";
  if (p.links?.web) return "Live on the web";
  return "Shipped";
}

/** Small square badge: the app icon, or the project's letter mark. */
function MiniMark({ project, className = "size-10" }: { project: PanelProject; className?: string }) {
  if (project.icon) {
    return (
      <Image
        src={project.icon}
        alt=""
        width={56}
        height={56}
        className={`${className} shrink-0 rounded-[22%] object-cover ring-1 ring-white/10`}
      />
    );
  }
  return (
    <span
      className={`${className} flex shrink-0 items-center justify-center rounded-xl border border-edge-strong bg-raised font-display text-xs font-bold text-fg`}
      aria-hidden
    >
      {project.mark}
    </span>
  );
}
