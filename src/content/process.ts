/**
 * The homepage "Process" steps. Three steps, not four: design happens inside
 * the build (screens get shaped in the real product), so it isn't sold as a
 * separate phase.
 */
export type ProcessStep = {
  number: string;
  title: string;
  /** Timeframe label, e.g. "Day 1-2" */
  when: string;
  description: string;
  /** What the client walks away with from this step */
  gets: string[];
};

export const processIntro =
  "No discovery phase that bills for a month. You always know what's happening now and what comes next.";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Scope",
    when: "Day 1-2",
    description:
      "A short call to map what you need, who it's for, and what can wait. You get a written scope with a fixed price, usually within a day or two.",
    gets: ["Written scope", "Fixed price", "Real timeline"],
  },
  {
    number: "02",
    title: "Build",
    when: "Weeks 1-4",
    description:
      "Design and code happen together, so screens get shaped in the real product instead of a slide deck. Every week there's a new build to tap through on your own phone.",
    gets: ["Weekly demo builds", "Direct line to the engineers", "Changes requoted openly"],
  },
  {
    number: "03",
    title: "Launch",
    when: "Launch day +",
    description:
      "We handle store submission, deployment, and monitoring. Then the code, the accounts, and the database are yours. Most clients keep shipping with us after version one.",
    gets: ["Store submission handled", "Full source code", "Support after launch"],
  },
];
