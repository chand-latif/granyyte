/**
 * Blog topic hubs — the pillar half of a hub-and-spoke content structure.
 *
 * Every post declares exactly one `hub` (see the frontmatter in
 * src/content/posts/*.mdx). A hub renders at /blog/topic/<slug> and lists its
 * posts, so any post is two clicks from the homepage no matter how many exist.
 *
 * The `intro` paragraphs matter: a hub page with nothing but a list of links is
 * a thin page. Each hub carries its own copy and points at the commercial page
 * it supports, so it earns its place while the spokes are still being written.
 *
 * Adding a hub is a one-file change here — but a post referencing a hub slug
 * that doesn't exist fails the manifest build, so add the hub first.
 */

export type Topic = {
  slug: string;
  /** Short label used on pills and nav rows */
  name: string;
  /** <title> without brand — layout template appends "| Granyyte" */
  metaTitle: string;
  metaDescription: string;
  /** Plain part of the H1 */
  title: string;
  /** Serif-italic lime part of the H1 */
  accent: string;
  headerDescription: string;
  intro: string[];
  /** The money page this hub feeds. Root-level seo-pages slug or /services/… */
  relatedService: string;
  relatedServiceLabel: string;
};

export const topics: Topic[] = [
  {
    slug: "flutterflow",
    name: "Flutter & FlutterFlow",
    metaTitle: "Flutter & FlutterFlow Guides From a Certified Expert",
    metaDescription:
      "Practical Flutter and FlutterFlow guides: when to use them, where they break down, and how one codebase ships iOS and Android in 2-4 weeks.",
    title: "One codebase,",
    accent: "both platforms.",
    headerDescription:
      "Flutter and FlutterFlow guides from an officially certified FlutterFlow expert, including the cases where we tell clients not to use them.",
    intro: [
      "Flutter lets one codebase run natively on iOS and Android. FlutterFlow puts a visual builder on top of it and cuts the time from idea to a working app to weeks. Together they are the reason we can quote what we quote.",
      "That does not make them right for everything, and these guides say so plainly. There are apps that genuinely need native code, and knowing which side of that line you sit on before you start is worth more than any framework comparison chart.",
      "Everything here comes out of shipping production apps on this stack, including ones live on the App Store and Google Play for clients in Turkey, Poland, the UAE, and the UK.",
    ],
    relatedService: "/services/mobile-app-development",
    relatedServiceLabel: "See our mobile app development service",
  },
  {
    slug: "offshore-hiring",
    name: "Hiring an offshore team",
    metaTitle: "Hiring Offshore Developers: A Practical Guide",
    metaDescription:
      "How to hire an offshore development team without getting burned: what to check, what the rates actually mean, and the warning signs worth walking away from.",
    title: "Hiring developers",
    accent: "across time zones.",
    headerDescription:
      "What to look for, what to ask, and which warning signs are worth walking away from when you hire a development team abroad.",
    intro: [
      "Offshore development has a reputation problem, and a lot of it is earned. Plenty of people have paid for an app twice: once to the agency that disappeared, and once to whoever rebuilt it.",
      "We are on the receiving end of that scepticism constantly, so these guides are written to be useful even if you never hire us. What to ask for before you pay anything, how to tell a real portfolio from a stock one, why the rate gap exists and what it does and does not buy, and how to structure the engagement so you can walk away at any point still owning your code.",
      "The honest summary: the location of the team matters far less than whether you can talk directly to the person writing the code.",
    ],
    relatedService: "/mobile-app-development-pakistan",
    relatedServiceLabel: "See app development from Pakistan",
  },
  {
    slug: "mvp-startups",
    name: "MVPs & startups",
    metaTitle: "MVP Development Guides for Founders",
    metaDescription:
      "How to scope, build, and launch an MVP that proves something. What to cut, what to keep, and how to get a real product in front of real users fast.",
    title: "Get it in front of",
    accent: "real users.",
    headerDescription:
      "Scoping, building, and launching a first version that actually tests your idea instead of quietly draining a year.",
    intro: [
      "Most failed MVPs are not failed products, they are failed scopes. Someone spent eleven months and their entire budget building version one of everything, launched, and learned the same thing a four-week build would have told them.",
      "These guides are about the cutting. Which features earn their place in a first release, which ones you can fake convincingly, what you can defer to an admin panel and a human for the first hundred users, and how to structure the build so version two is not a rewrite.",
      "We ship first versions in one to three weeks, so the trade-offs here are ones we make with founders every month, not theory.",
    ],
    relatedService: "/services/mobile-app-development",
    relatedServiceLabel: "Start your MVP with us",
  },
  {
    slug: "industry-software",
    name: "Industry software",
    metaTitle: "Industry Software Guides: Field Ops, Inventory & More",
    metaDescription:
      "Software built for specific industries: field service, logistics, property, restaurants, clinics, wholesale and more. The pain points, when to buy, and what a custom build needs.",
    title: "Software built for",
    accent: "one industry.",
    headerDescription:
      "Field service, logistics, property, restaurants, clinics and wholesale: the pain points in each, when a ready-made tool is enough, and what a custom build has to get right.",
    intro: [
      "Generic business software fails in specific ways. The surveyor cannot file a report from a basement with no signal. The warehouse count is right in the system and wrong on the shelf. The school office is still keying attendance into a spreadsheet at 4pm.",
      "These guides are about that gap. Each one takes an industry and walks through what its workflow really demands: offline behaviour, permissions, audit trails, the report someone has to hand a regulator, and the fifteen edge cases the off-the-shelf tool never considered. Where we haven't built for an industry yet, we say so, and show the pieces we have shipped instead.",
      "The reference build behind most of this is a job management platform running live field operations for a UK surveying firm, which is where a lot of these lessons came from the hard way.",
    ],
    relatedService: "/surveyor-management-software",
    relatedServiceLabel: "See our surveyor management platform",
  },
  {
    slug: "custom-vs-saas",
    name: "Custom software vs SaaS",
    metaTitle: "Custom Software vs SaaS: Decision Guides",
    metaDescription:
      "When custom software pays for itself and when an off-the-shelf subscription is the smarter call. Frameworks for deciding, with the maths written out.",
    title: "Build it or",
    accent: "subscribe to it.",
    headerDescription:
      "When custom software genuinely pays for itself, when a subscription is the smarter call, and how to tell which situation you are in.",
    intro: [
      "Paying for five tools that each almost fit is a specific kind of expensive. So is commissioning custom software for a problem a $30-a-month subscription already solves. Both mistakes are common and both are avoidable with about an hour of honest arithmetic.",
      "These guides lay out that arithmetic. Per-seat costs as you grow, the price of the workarounds your team has quietly built, what you actually own at the end, and the break-even point where building stops being the expensive option and starts being the cheap one.",
      "We build custom software for a living and we still tell people to stay on their SaaS stack when the numbers say so. These guides say the same thing.",
    ],
    relatedService: "/services/custom-software",
    relatedServiceLabel: "See our custom software service",
  },
  // Security & modernization hubs (Chand, 2026-12-10). International. Follow
  // the "Security & modernization copy rules" in CLAUDE.md: no project names.
  {
    slug: "vibe-coding-security",
    name: "Securing AI-built apps",
    metaTitle: "Vibe Coding Security: Guides to Securing AI-Built Apps",
    metaDescription:
      "Practical guides to securing apps built with Lovable, Bolt, Replit and Cursor: Supabase RLS, exposed keys, missing auth checks and what to fix before launch.",
    title: "Securing apps that",
    accent: "AI built for you.",
    headerDescription:
      "Lovable, Bolt, Replit and Cursor get an app working in an afternoon. These guides cover what they leave open, and how to close it before real users arrive.",
    intro: [
      "AI app builders have done something remarkable: people who've never written code are shipping real products. The catch is that a working app and a safe app are different things, and the difference doesn't show up in the demo. It shows up when a stranger opens the browser's developer tools.",
      "These guides cover the gaps that keep appearing in AI-built apps: database rules that let anyone read everything, secret keys shipped to the browser, routes that check you're logged in but not whether you're allowed, payment webhooks nobody verified, and AI features with no rate limits. Each one explains how to check your own app, in plain language.",
      "We use AI coding agents every day and fix vibe-coded apps for clients, so none of this is anti-AI. It's the review step the tools skip. If you'd rather someone else did it, that's what our vibe-coded app rescue is for.",
    ],
    relatedService: "/fix-vibe-coded-app",
    relatedServiceLabel: "Get your vibe-coded app fixed",
  },
  {
    slug: "app-security",
    name: "App security for owners",
    metaTitle: "App Security Guides for Founders and Business Owners",
    metaDescription:
      "Plain-English app security for founders and owners: audits vs pentests, leaked keys, dependency attacks, backups, MFA and what to do when something goes wrong.",
    title: "App security,",
    accent: "minus the jargon.",
    headerDescription:
      "Security guides for the people who own the app and sign off the budget, written so you can act on them without a security degree.",
    intro: [
      "Most security writing is aimed at security teams. Most apps don't have one. They have a founder, a developer or two, maybe an agency, and a vague feeling that someone should be checking this. These guides are for that feeling.",
      "They cover what an audit should include and what it won't, the difference between an audit and a penetration test, leaked keys and what to do in the first hour, the npm attacks that hit developers in 2026, backups that actually restore, MFA and single sign-on, and the moment you realize something has already gone wrong.",
      "Every guide says what you can check yourself, for free, before you pay anyone, including us. When the answer is to bring in a certified tester or your IT provider instead, we say that too.",
    ],
    relatedService: "/app-security-audit",
    relatedServiceLabel: "Get a security review of your app",
  },
  {
    slug: "ai-security",
    name: "AI agent and chatbot security",
    metaTitle: "AI Agent and Chatbot Security Guides: Prompt Injection, MCP and Data Leaks",
    metaDescription:
      "How AI chatbots and agents get tricked, leak data or overreach, and the design fixes that stop it: prompt injection, MCP, least privilege and human approval.",
    title: "AI that does",
    accent: "what you meant.",
    headerDescription:
      "Prompt injection, MCP, chatbots that leak, agents that overreach. What actually goes wrong with AI features, and the plain engineering that prevents it.",
    intro: [
      "An AI chatbot that answers questions from your help docs is low risk. An agent that can read customer records, send emails or call your APIs is a new kind of user, one that believes most of what it reads. That's the whole problem in one sentence.",
      "These guides explain prompt injection without the hype, what connecting tools over MCP really exposes, how to keep one customer's data out of another customer's chat, when an agent should need a person's approval, and what to log so you can see what it did.",
      "We build AI features into apps and put guardrails on them for clients, and the lesson keeps repeating: the fix is rarely a cleverer prompt. It's least access, untrusted input treated as untrusted, and a person in the loop for anything that matters.",
    ],
    relatedService: "/ai-agent-security",
    relatedServiceLabel: "Secure your AI agent or chatbot",
  },
  {
    slug: "upgrades-maintenance",
    name: "Upgrades and end-of-life software",
    metaTitle: "End-of-Life Software and Upgrade Guides for App Owners",
    metaDescription:
      "End-of-life dates, upgrade paths and modernization guides: PHP, .NET, Node.js, Windows Server, AngularJS, Xamarin, and the app store deadlines you can't skip.",
    title: "Software gets old.",
    accent: "Plan for it.",
    headerDescription:
      "End-of-life dates, upgrade paths and app store deadlines, with what each one means for the app or system you run.",
    intro: [
      "Every framework, language and operating system your software runs on has a date after which it stops getting security fixes. Nothing breaks on that date. The app keeps running, quietly collecting vulnerabilities that will never be patched, until the day one of them matters.",
      "These guides track those dates and explain the way forward: PHP, .NET and Node.js versions, Windows Server, old Access and VB6 systems, AngularJS front ends, Xamarin apps, and the yearly Apple and Google requirements that decide whether your next app update can ship at all.",
      "We upgrade and rebuild legacy systems for clients, and our advice usually starts smaller than people expect. An upgrade beats a rewrite whenever it can get you to a supported version. When it can't, rebuild in stages, never in one weekend.",
    ],
    relatedService: "/legacy-software-modernization",
    relatedServiceLabel: "Modernize your legacy system",
  },
  {
    slug: "business-fraud",
    name: "Deepfakes and payment fraud",
    metaTitle: "Business Fraud Guides: Deepfake CEO Fraud, Fake Invoices and Payment Controls",
    metaDescription:
      "How deepfake calls, fake invoices and bank-detail change scams target businesses, and the payment approval and verification controls that stop them.",
    title: "Fraud that targets",
    accent: "your business.",
    headerDescription:
      "Deepfake CEO calls, fake invoices and changed bank details. How the scams aimed at companies work, and the controls that make them fail.",
    intro: [
      "The scams aimed at businesses aren't cleverer than the ones aimed at individuals. They're bigger. A cloned voice of the managing director, an email from a supplier whose bank account has suddenly changed, an invoice that looks exactly like last month's. One rushed payment can cost more than a year of profit.",
      "These guides explain how each scam works and, more usefully, the process controls that stop it: second approvals above a limit, verifying bank-detail changes through contacts already on file, call-backs to known numbers, and building those rules into the systems your team uses so they can't be skipped.",
      "We write consumer scam guides too, and the lesson carries over: you can't rely on spotting the fake. You rely on a process that works even when the fake is perfect.",
    ],
    relatedService: "/deepfake-fraud-prevention",
    relatedServiceLabel: "Build fraud controls into your payments",
  },
  {
    slug: "security-compliance",
    name: "Security rules and regulations",
    metaTitle: "Security Regulation Guides: Cyber Resilience Act, SOC 2, PCI DSS and More",
    metaDescription:
      "Plain-English guides to the security rules software makers face: the EU Cyber Resilience Act, SOC 2, PCI DSS, the EU AI Act and cyber insurance requirements.",
    title: "Security rules,",
    accent: "in plain English.",
    headerDescription:
      "The Cyber Resilience Act, SOC 2, PCI DSS, the EU AI Act and what insurers now ask for. What each one means for the people building and selling software.",
    intro: [
      "Regulation used to be something large companies worried about. Now a two-person team selling an app in Europe has reporting duties under the Cyber Resilience Act, a startup's first enterprise customer sends a security questionnaire, and the cyber insurance form asks for proof rather than promises.",
      "These guides translate those rules into engineering terms: what has to exist in your code, pipeline and processes, which deadlines are real (some have moved), and what evidence you'll be asked for. Each one links to the official text so you can check our reading.",
      "They're plain-English summaries, not legal advice. Your lawyer or auditor decides how a rule applies to you. We build what they say is needed.",
    ],
    relatedService: "/cyber-resilience-act-compliance",
    relatedServiceLabel: "Get ready for the Cyber Resilience Act",
  },
  {
    slug: "sialkot-business",
    name: "Software for Sialkot businesses",
    metaTitle: "Websites & Software for Sialkot Businesses: Practical Guides",
    metaDescription:
      "Plain-spoken guides for Sialkot exporters, factories, schools and shops: websites that win buyers abroad, inventory and school systems, and how to hire a software house here.",
    title: "Software for",
    accent: "Sialkot businesses.",
    headerDescription:
      "Guides for exporters, factories, schools and shops in Sialkot, written by a software house that builds here and ships abroad.",
    intro: [
      "Sialkot sells footballs, surgical instruments and leather to half the planet, and a surprising amount of it still runs on registers, Excel sheets and a WhatsApp group called \"Orders 2\". That's not a criticism. It works, right up until the day it doesn't.",
      "These guides are about that day. What a website has to do before a buyer in Germany replies to your email, what's actually inside a 15,000 rupee website, when inventory or school software is worth building and when a ready-made package is fine, and the questions to ask any software house in Sialkot before you pay a rupee.",
      "We're based here and most of our clients are abroad, so we see both sides: what international buyers expect, and what local businesses are usually sold instead.",
    ],
    relatedService: "/software-house-sialkot",
    relatedServiceLabel: "See our software house in Sialkot",
  },
  {
    slug: "surgical-exporters",
    name: "Software for Sialkot surgical exporters",
    metaTitle: "Software for Surgical Instrument Exporters in Sialkot: Guides",
    metaDescription:
      "Practical guides for Sialkot surgical, dental and beauty instrument exporters: vendor job work, traceability, export documents, costing and where AI actually helps.",
    title: "Software for",
    accent: "surgical exporters.",
    headerDescription:
      "Guides for the people who run surgical, dental and beauty instrument export houses in Sialkot, from a software house down the road.",
    intro: [
      "A surgical instrument from Sialkot can pass through a forging unit, a grinder, a polisher, a plating shop and a laser marker before it's packed for a buyer in Germany. Every one of those steps is usually tracked on a register, an Excel sheet or a WhatsApp chat. It works. Until a buyer asks where lot 4417 is, or an auditor asks where its steel came from.",
      "These guides take one problem at a time: vendor job work, pieces lost between issue and receive, traceability records for EU and FDA buyers, export documents, buyer item codes, per-order costing, the old FoxPro system nobody can fix, and where AI genuinely saves staff hours. Each one starts with a free fix you can make this week.",
      "We're a software company in Sialkot, so we know what a karigar ledger looks like. When custom software is the answer, we'll say so. When a better Excel sheet is, we'll say that too.",
    ],
    relatedService: "/software-development-sialkot",
    relatedServiceLabel: "Custom software development in Sialkot",
  },
  {
    slug: "scam-awareness",
    name: "Scam awareness",
    metaTitle: "Scam Awareness Guides: Spot, Avoid and Report Scams",
    metaDescription:
      "Plain guides to spotting scam texts, fake shops and phone scams, plus exactly what to do and who to report to if you've been caught. From the team behind the SCAMalicious app.",
    title: "Spot it, stop it,",
    accent: "report it.",
    headerDescription:
      "Practical scam guides from the team that built SCAMalicious, an anti-scam app with more than 5,000 downloads on Google Play.",
    intro: [
      "Scammers don't need you to be careless. They need you to be busy, worried or excited for about thirty seconds, which describes most of us most of the time.",
      "These guides cover the scams people search about most: suspicious texts, fake online shops, calls from \"the bank\", and the awful question of what to do after money has already gone. They're written plainly, with the official places to report in the US, UK and Pakistan where we've checked them.",
      "We build software for a living, including SCAMalicious, an app that helps people check a situation and report it in their country. These guides are written to be useful whether or not you ever download it.",
    ],
    relatedService: "/work/scamalicious",
    relatedServiceLabel: "See the SCAMalicious app we built",
  },
];

export function getTopic(slug: string) {
  return topics.find((t) => t.slug === slug);
}

/** Slugs the manifest build validates post `hub` values against. */
export const topicSlugs = topics.map((t) => t.slug);
