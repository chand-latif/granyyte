import type { LucideIcon } from "lucide-react";
import { Smartphone, Globe, Cog, ShieldCheck } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  excerpt: string;
  metaDescription: string;
  intro: string;
  deliverables: string[];
  tech: string[];
  faqs: { question: string; answer: string }[];
  relatedProjects: string[];
  /**
   * Overrides the "Engagement" rows on the service page. The default rows
   * (proposal 1-2 days, delivery 2-4 weeks, fixed price, code ownership) fit
   * builds; security reviews don't have a 2-4 week delivery, and Chand doesn't
   * want a review turnaround figure published (2026-12-10).
   */
  engagement?: { label: string; value: string }[];
};

export const services: Service[] = [
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    icon: Smartphone,
    excerpt:
      "Native-quality iOS and Android apps built with Flutter and FlutterFlow. One codebase, every platform, shipped fast.",
    metaDescription:
      "Affordable mobile app development for iOS and Android from Pakistan. Granyyte builds native-quality Flutter apps and handles UI/UX, backend, and App Store deployment end to end.",
    intro:
      "Your users live on their phones, so your product should too. We design, build, and launch mobile apps that feel native on both iOS and Android from a single codebase, which cuts time-to-market roughly in half without cutting corners. We've shipped across nearly every category, from marketplaces and social platforms to meditation apps and field tools.",
    deliverables: [
      "iOS & Android apps from one Flutter codebase",
      "UI/UX design tailored to platform conventions",
      "Backend, database, and API integration (Firebase, Supabase, custom)",
      "Push notifications, in-app purchases, analytics",
      "App Store & Google Play submission handled for you",
      "Post-launch maintenance and iteration",
    ],
    tech: ["Flutter", "FlutterFlow", "Dart", "Firebase", "Supabase", "REST APIs"],
    faqs: [
      {
        question: "How long does it take to build a mobile app?",
        answer:
          "Most apps ship in 2-4 weeks, whether it's mobile, web, or custom software. A focused MVP can take 1-3 weeks, and larger products with heavier custom backends 3-6 weeks. We scope precisely before we start, so you get a real timeline instead of a moving target.",
      },
      {
        question: "Do you build for both iOS and Android?",
        answer:
          "Yes. Every app we build runs on both platforms from a single Flutter codebase, which means faster delivery and one consistent experience without doubling the budget.",
      },
      {
        question: "Do you handle App Store and Google Play publishing?",
        answer:
          "Completely. We manage store listings, screenshots, review requirements, and submissions, then resolve any review feedback until your app is live.",
      },
      {
        question: "What happens after launch?",
        answer:
          "We offer ongoing maintenance plans covering OS updates, bug fixes, and new features. Most of our clients keep working with us long after v1 ships.",
      },
      {
        question: "How much does it cost to build a mobile app?",
        answer:
          "It depends on scope, so we quote per project rather than publish a price list that would be wrong for most of them. Screen count, whether you need a custom backend, integrations, and features like payments or chat are what move the number. Every quote is a fixed price against a written scope, back with you within 1-2 days of a short call.",
      },
      {
        question: "Where are you based, and does it matter?",
        answer:
          "We build from Sialkot, Pakistan, for clients across Europe, the Middle East, and North America. It matters in one way only: our rates are a fraction of western agencies for the same stack and standards. Timezone overlap, weekly demo builds, and direct communication keep the distance irrelevant.",
      },
    ],
    relatedProjects: ["scamalicious", "poland-portal", "zwipe", "mindful-mantra"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Platforms",
    icon: Globe,
    excerpt:
      "Fast, SEO-ready websites and web apps built with React and Next.js, engineered to rank, convert, and scale.",
    metaDescription:
      "Affordable web development from Pakistan. SEO-first websites, web apps, and platforms built with React and Next.js, designed to rank on Google and convert visitors.",
    intro:
      "A slow, invisible website is a liability. We build web platforms that load instantly, rank on Google, and turn visitors into customers, from marketing sites and dashboards through to full SaaS products. Everything is server-rendered, performance-budgeted, and built on the same stack powering the fastest sites on the web.",
    deliverables: [
      "Marketing sites, dashboards, and full web applications",
      "SEO-first architecture: server rendering, structured data, Core Web Vitals",
      "Responsive design that works on every screen",
      "CMS and content workflows when you need them",
      "Authentication, payments, and third-party integrations",
      "Deployment, monitoring, and performance budgets",
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
    faqs: [
      {
        question: "Will my website rank on Google?",
        answer:
          "We build every site SEO-first: server-rendered HTML, structured data, fast Core Web Vitals, and clean semantic markup. Rankings also depend on content and competition, but technically your site will be ahead of most of the market on day one.",
      },
      {
        question: "Can you redesign or migrate my existing website?",
        answer:
          "Yes. We regularly migrate sites from WordPress, Wix, and page builders to modern stacks, preserving your SEO with proper redirects while dramatically improving speed.",
      },
      {
        question: "Do you build web apps, or just websites?",
        answer:
          "Both. Beyond marketing sites we build full products: dashboards, portals, booking systems, and SaaS applications with authentication, payments, and real-time features.",
      },
      {
        question: "How much does a website cost, and how fast can you deliver?",
        answer:
          "It scales with scope. A focused marketing site sits at the low end, while full web applications with auth, payments, and dashboards cost more depending on complexity, so we quote per project rather than publish a figure that would misprice most of them. You get a fixed price after a short discovery call, usually within a day or two, and most sites ship in 2-4 weeks. Larger platforms can take longer.",
      },
      {
        question: "Why is web development from Pakistan so much cheaper?",
        answer:
          "Because the overhead is Pakistani while the stack and standards aren't. We build with the same React and Next.js tooling top western agencies use, so the price difference comes from cost of living, not corners being cut. Our own site is the live sample, so test its speed and search presence.",
      },
    ],
    relatedProjects: ["meridian-retail-wholesale-store", "poland-portal", "zwipe"],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    icon: Cog,
    excerpt:
      "CRMs, internal tools, and business automation built around how your company actually works, not the other way around.",
    metaDescription:
      "Custom software and CRM development from Pakistan. Internal tools, automation, and business systems designed around your workflows and built to scale with your company.",
    intro:
      "Off-the-shelf software forces your business into someone else's mold. We build custom systems shaped precisely around your workflows, including CRMs, operations tools, automation pipelines, and client portals. You end up with less manual work, fewer subscriptions, and software that becomes a competitive advantage instead of a monthly expense.",
    deliverables: [
      "Custom CRMs and lead-management systems",
      "Internal tools and admin dashboards",
      "Workflow automation and third-party integrations",
      "Client portals and booking systems",
      "Data migration from spreadsheets and legacy tools",
      "Training, documentation, and long-term support",
    ],
    tech: ["Node.js", "React", "PostgreSQL", "Firebase", "REST APIs", "Flutter"],
    faqs: [
      {
        question: "Why build custom instead of using off-the-shelf software?",
        answer:
          "When your team spends hours working around a tool's limitations, or you're paying for five subscriptions that almost do the job, custom software pays for itself. You own it, it fits exactly, and it scales with you.",
      },
      {
        question: "Can you integrate with the tools we already use?",
        answer:
          "Yes. We routinely integrate with payment processors, email platforms, calendars, accounting tools, and any service with an API, so your new system works with your existing stack rather than against it.",
      },
      {
        question: "Who owns the code?",
        answer:
          "You do. Full source code, documentation, and infrastructure access are handed over on completion. No lock-in, ever.",
      },
      {
        question: "How do we get started?",
        answer:
          "We start with a discovery call to map your workflows, then deliver a scoped proposal with fixed pricing and a delivery timeline, usually within a day or two. Most builds ship in 2-4 weeks, focused tools in as little as 1-3, and larger, more complex systems in 3-6.",
      },
      {
        question: "How much does a custom CRM cost?",
        answer:
          "A CRM built around one core workflow and a multi-role system with portals and reporting are very different builds, so we map your workflow first and then quote a fixed price against a written scope. For context, comparable US consulting engagements start around $30k, and building from Pakistan is what puts the same work within reach.",
      },
    ],
    relatedProjects: ["mainxpert", "poland-portal"],
  },
  {
    // Security & modernization line (Chand, 2026-12-10). Follow the "Security &
    // modernization copy rules" in CLAUDE.md: no promises of safety, no
    // pentest claims, no project names, no prices, no review turnaround figure.
    slug: "security-and-modernization",
    title: "Security & Modernization",
    shortTitle: "Security & Upgrades",
    icon: ShieldCheck,
    excerpt:
      "AI finds the holes in your software in minutes. We fix them, move you off end-of-life tech, and keep everything patched.",
    metaDescription:
      "We fix and upgrade software already in use: vibe-coded app rescue, security reviews, vulnerability fixes, legacy modernization and AI agent security.",
    intro:
      "AI has made finding holes in software almost free. Fixing them still takes an engineer who can read the code, change it without breaking anything, and ship the fix. That's the work we do. We review apps that are already live, fix what's exposed, move old systems off end-of-life tech, and keep them patched. We don't sell fear, penetration tests, or promises that nothing can ever go wrong.",
    deliverables: [
      "Rescue for apps built with Lovable, Bolt, Replit or Cursor: open databases, exposed keys, missing checks",
      "Security reviews of web and mobile apps, with a plain-English list of what to fix first",
      "Fixes for findings from pentests, scanners, SOC 2 audits and customer security questionnaires",
      "Upgrades off end-of-life tech: old PHP, .NET, Node.js, Windows Server, AngularJS and Xamarin",
      "Guardrails for AI chatbots and agents: least access, human approval, prompt injection checks",
      "Monthly maintenance: dependency patches, app store deadlines, monitoring and backup restore tests",
      "Security for Flutter and FlutterFlow apps, Firebase rules and API keys inside app bundles",
      "Payment approval and verification steps that stop deepfake and invoice fraud",
      "Technical readiness for the EU Cyber Resilience Act: SBOMs, an update process and a reporting runbook",
    ],
    tech: ["Supabase", "Firebase", "Next.js", "Node.js", "Flutter", "PostgreSQL"],
    faqs: [
      {
        question: "What does a software security and modernization service include?",
        answer:
          "Two jobs that usually arrive together. Security: we review an app that's already live, find what's exposed (open database rules, leaked keys, missing permission checks, outdated packages) and fix it. Modernization: we move software off versions that no longer get security patches, or rebuild the parts that can't be upgraded. Most clients then keep us on a monthly plan so it stays patched.",
      },
      {
        question: "Do you do penetration testing?",
        answer:
          "No, and we'd rather say so upfront. A penetration test is a formal attack simulation by a certified tester, often needed for compliance or an enterprise deal. We review code and configuration and fix what we find. If you need a formal pentest report, get one from a certified firm and we'll fix what it finds. Plenty of teams need both.",
      },
      {
        question: "Can you fix security problems in an app someone else built?",
        answer:
          "Yes. Most of this work is on apps we didn't build: by another agency, a freelancer who moved on, or an AI tool like Lovable, Bolt or Cursor. We read the project, review it, and fix it inside your existing code and accounts rather than starting again.",
      },
      {
        question: "Can you promise my app won't be hacked?",
        answer:
          "Nobody can honestly promise that, and you should be wary of anyone who does. What we can do is close the holes attackers and AI tools find first, remove what shouldn't be public, and set up patching and monitoring so new problems get caught early instead of after a breach.",
      },
      {
        question: "How much does a security review and fix cost?",
        answer:
          "It depends on the size of the app and how many systems it touches, so we quote after a short call rather than publish a number that would be wrong for most apps. The written review comes first. The fixes are a separate fixed-price proposal within 1-2 days of it, so you see exactly what's wrong before you commit to the work.",
      },
      {
        question: "What access do you need, and is it safe to give it?",
        answer:
          "We start with read access to the code and the backend configuration, and only review systems you own or are authorized to change, under a written scope. Work happens in your accounts, nothing is copied out that doesn't need to be, and you can remove our access the moment the job is done.",
      },
      {
        question: "Do you work with companies outside Pakistan?",
        answer:
          "That's most of our work. We're based in Sialkot, Pakistan, and work with clients across Europe, the Middle East and North America. Reviews and fixes happen remotely in your accounts, with written reports and calls in your working hours.",
      },
    ],
    // Chand, 2026-12-10: never tie a named project to security work.
    relatedProjects: [],
    engagement: [
      { label: "First step", value: "Written review" },
      { label: "Fix proposal", value: "Fixed price, 1-2 days" },
      { label: "Where we work", value: "Your accounts" },
      { label: "Afterwards", value: "Monthly patching" },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
