import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { processIntro, processSteps } from "@/content/process";

/**
 * Homepage "Process" (Chand's pick, 2026-12-11): a launch pipeline. Three stage
 * boxes joined by connectors, with each stage's outputs listed underneath.
 *
 * The old version auto-advanced a progress bar every 5 seconds and read as
 * rushed, so nothing here runs on a timer. The only motion is a small lime
 * pulse along the connectors, shown on desktop with a fine pointer and never
 * with reduced motion. It's plain CSS, so this stays a server component.
 */
export function Process() {
  return (
    <section className="border-y border-edge bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
          <div className="mb-12 md:mb-14">
            <p className="mb-4 font-mono text-sm text-lime">03 / Process</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-fg md:text-5xl">
              Idea to launch,{" "}
              <span className="font-serif italic tracking-normal text-lime">in three steps.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {processIntro}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-2xl border border-edge-strong bg-page/70">
            {/* Pipeline header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-edge px-5 py-3 font-mono text-xs md:px-8">
              <span className="flex items-center gap-2.5 text-soft">
                <span className="size-2 rounded-full bg-lime animate-pulse-dot" aria-hidden />
                idea → launch
              </span>
              <span className="text-faint">3 stages · fixed price</span>
            </div>

            {/* Subgrid rows keep each stage's paragraph and outputs aligned across columns */}
            <ol className="grid md:grid-cols-3 md:gap-x-10 md:gap-y-0 md:p-8">
              {processSteps.map((step, i) => (
                <li
                  key={step.number}
                  className={`relative p-5 md:row-span-4 md:grid md:grid-rows-subgrid md:p-0 ${
                    i > 0 ? "border-t border-edge md:border-t-0" : ""
                  }`}
                >
                  {/* Stage */}
                  <div className="relative flex items-center gap-3 rounded-xl border border-lime/30 bg-raised px-4 py-3 shadow-[0_0_30px_rgb(200_243_29/0.06)]">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                      <Check className="size-4" strokeWidth={3} aria-hidden />
                    </span>
                    <h3 className="font-display text-lg font-bold text-fg">{step.title}</h3>
                    <span className="ml-auto shrink-0 rounded-full border border-edge-strong px-2.5 py-0.5 font-mono text-[11px] text-soft">
                      {step.when}
                    </span>

                    {/* Connector into the next stage: spans the 40px column gap (desktop) */}
                    {i < processSteps.length - 1 && (
                      <span
                        className="absolute left-full top-1/2 hidden h-px w-10 -translate-y-1/2 bg-lime/40 md:block"
                        aria-hidden
                      >
                        <span
                          className="absolute -top-[3px] left-0 hidden size-[7px] rounded-full bg-lime opacity-0 shadow-[0_0_10px_rgb(200_243_29/0.9)] animate-pipeline-pulse motion-safe:pointer-fine:block"
                          style={{ animationDelay: `${i * 1.2}s` }}
                        />
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted">{step.description}</p>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-faint">
                    Outputs
                  </p>
                  <ul className="mt-3 space-y-2">
                    {step.gets.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-soft">
                        <Check className="size-3.5 shrink-0 text-lime" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
