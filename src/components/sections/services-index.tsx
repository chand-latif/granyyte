"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export type ServiceRow = {
  slug: string;
  title: string;
  excerpt: string;
  /** Short tech line, e.g. the first three items of `service.tech` */
  tech: string[];
  /** Icon element rendered on the server (lucide components can't cross into a client component as props) */
  icon: ReactNode;
};

const CARD_W = 320;
const CARD_H = 290;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Homepage services (Chand's pick, 2026-12-11). Desktop: a big typographic
 * index; hovering a row floods it lime and a summary card follows the cursor.
 * Keyboard focus floods the row too (the card is pointer-only). Phones: rows
 * with the icon and summary inline.
 */
export function ServicesIndex({ items }: { items: ServiceRow[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const [pointer, setPointer] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 30, mass: 0.6 });
  const y = useSpring(my, { stiffness: 260, damping: 30, mass: 0.6 });

  // Sit to the right of the pointer, clamped inside the list. `jump` skips the
  // spring so the card appears at the pointer instead of flying in.
  const place = (clientX: number, clientY: number, jump: boolean) => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(clientX - r.left + 36, r.width - CARD_W);
    const py = Math.min(Math.max(clientY - r.top - CARD_H / 2, -CARD_H / 3), r.height - CARD_H * 0.66);
    if (jump) {
      x.jump(px);
      y.jump(py);
    }
    mx.set(px);
    my.set(py);
  };

  const showCard = !reduce && pointer && active !== null;

  return (
    <>
      {/* Desktop / tablet */}
      <div
        ref={wrap}
        onMouseMove={(e) => {
          if (!pointer) setPointer(true);
          place(e.clientX, e.clientY, false);
        }}
        onMouseLeave={() => {
          setPointer(false);
          setActive(null);
        }}
        className="relative hidden md:block"
      >
        <ul className="border-t border-edge-strong">
          {items.map((s, i) => {
            const on = active === i;
            return (
              <li key={s.slug} className="border-b border-edge-strong">
                <Link
                  href={`/services/${s.slug}`}
                  onMouseEnter={(e) => {
                    place(e.clientX, e.clientY, active === null);
                    setPointer(true);
                    setActive(i);
                  }}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="group relative grid grid-cols-[3.5rem_minmax(0,1fr)_auto_2.5rem] items-center gap-6 overflow-hidden px-5 py-7 outline-none lg:px-8"
                >
                  <span
                    className={`absolute inset-0 origin-left bg-lime transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      on ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden
                  />
                  <span className={`relative font-mono text-sm transition-colors duration-300 ${on ? "text-ink" : "text-lime"}`}>
                    {pad(i + 1)}
                  </span>
                  <span
                    className={`relative truncate font-display text-3xl font-bold tracking-tight transition-[color,transform] duration-500 lg:text-[2.4rem] lg:leading-tight ${
                      on ? "translate-x-3 text-ink" : "text-fg"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className="sr-only">: {s.excerpt}</span>
                  <span
                    className={`relative hidden font-mono text-xs transition-colors duration-300 lg:block ${on ? "text-ink/70" : "text-faint"}`}
                  >
                    {s.tech.join(" · ")}
                  </span>
                  <ArrowUpRight
                    className={`relative size-7 justify-self-end transition-[color,transform] duration-300 ${
                      on ? "rotate-45 text-ink" : "text-lime"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Floating summary card */}
        {!reduce && (
          <motion.div
            style={{ x, y, width: CARD_W, height: CARD_H }}
            animate={{ opacity: showCard ? 1 : 0, scale: showCard ? 1 : 0.85 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute left-0 top-0 z-20 overflow-hidden rounded-3xl border border-lime/30 bg-raised shadow-[0_24px_80px_rgb(0_0_0/0.6)]"
            aria-hidden
          >
            {items.map((s, i) => (
              <div
                key={s.slug}
                className={`absolute inset-0 flex flex-col transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
              >
                <div className="relative flex h-32 shrink-0 items-center overflow-hidden px-6">
                  <div className="absolute inset-0 bg-dot-grid" />
                  <div className="absolute inset-0 bg-lime-glow" />
                  <span className="pointer-events-none absolute -right-2 -top-5 font-display text-[6.5rem] font-bold leading-none text-stroke opacity-70">
                    {pad(i + 1)}
                  </span>
                  <span className="relative flex size-16 items-center justify-center rounded-2xl border border-lime/30 bg-page text-lime shadow-[0_0_32px_rgb(200_243_29/0.25)] [&_svg]:size-8">
                    {s.icon}
                  </span>
                </div>
                <div className="flex flex-1 flex-col border-t border-edge p-6">
                  <p className="text-sm leading-relaxed text-soft">{s.excerpt}</p>
                  <p className="mt-auto flex items-center gap-1.5 font-mono text-xs text-lime">
                    View service
                    <ArrowUpRight className="size-3.5" />
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Phones */}
      <ul className="border-t border-edge-strong md:hidden">
        {items.map((s, i) => (
          <li key={s.slug} className="border-b border-edge-strong">
            <Link href={`/services/${s.slug}`} className="flex items-start gap-4 py-5 active:bg-lime/10">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-edge-strong bg-raised text-lime [&_svg]:size-5">
                {s.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className="font-mono text-xs text-lime">{pad(i + 1)}</span>
                  <span className="font-display text-lg font-bold leading-snug text-fg">{s.title}</span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{s.excerpt}</span>
              </span>
              <ArrowUpRight className="mt-1 size-5 shrink-0 text-lime" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
