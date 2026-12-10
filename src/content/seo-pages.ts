/**
 * SEO landing pages — long-tail location ("… from Pakistan", "… in Sialkot")
 * and affordability ("affordable app development") queries. Rendered by
 * src/app/[slug]/page.tsx at root-level URLs for maximum keyword strength.
 * ⚠️ NO PRICES ANYWHERE. Rates are confidential and discussed only once a lead
 * gets in touch — never reintroduce a figure, tier, or "from $X" into any
 * field, including metaTitle/metaDescription and FAQ questions. Third-party
 * market figures (what a US agency charges) are fine; ours are not.
 * Delivery (Chand, 2026-11-23): MVP 1-3 weeks, full product 2-4 weeks, large
 * software 3-6 weeks. "2-4 weeks" is the typical build. Don't copy-paste copy between
 * pages — Google devalues near-duplicates. Target search queries verbatim in
 * FAQ questions — that's what has been ranking.
 *
 * Pages with Search Console traffic are PROTECTED (see seo/protected.md): never
 * reword slug, title/accent (H1), metaTitle or an existing FAQ question. Add only.
 * Local copy voice + the "10-20k PKR template website" positioning live in
 * seo/references/voice.md. Those PKR figures are market prices, never ours.
 */

export type SeoPage = {
  slug: string;
  /** <title> without brand — layout template appends "| Granyyte" */
  metaTitle: string;
  metaDescription: string;
  /** Header pill label */
  label: string;
  /** Plain part of the H1 */
  title: string;
  /** Serif-italic lime part of the H1 */
  accent: string;
  headerDescription: string;
  specs: { label: string; value: string }[];
  /** Body paragraphs under "01 — Overview" */
  intro: string[];
  whyTitle: string;
  whyPoints: { title: string; description: string }[];
  /**
   * How we quote — process only, never a rate or a figure. Prices are
   * deliberately absent from this site and are discussed once someone gets in
   * touch, so don't reintroduce a tier table here.
   */
  quoteNote?: string;
  faqs: { question: string; answer: string }[];
  /** services.ts slug this page deepens */
  relatedService: string;
  /** projects.ts slugs to showcase */
  relatedProjects: string[];
  /**
   * Marks the Sialkot local-SEO cluster. Adds a LocalBusiness/
   * ProfessionalService + geo JSON-LD block and a cross-link to the other
   * Sialkot pages. Since 2026-11-13 these pages may carry full visible local
   * copy (Chand's call), but they stay off the homepage, main nav and the
   * international pages: they're reached from the footer "In Sialkot" column
   * and local blog posts.
   */
  localBusiness?: boolean;
};

/** Sialkot city-center coordinates — used for the local-SEO geo schema. */
export const sialkotGeo = { latitude: 32.4945, longitude: 74.5229 };

/**
 * Query phrasings Chand wants to rank for in Sialkot ("… company", "IT
 * company"). Emitted as JSON-LD `knowsAbout` on every Sialkot page. The
 * strongest of them now also have their own visible pages
 * (/software-house-sialkot, /web-design-sialkot).
 */
export const sialkotKnowsAbout = [
  "Software Development Company Sialkot",
  "IT Company Sialkot",
  "Web Design Company Sialkot",
  "App Development Company Sialkot",
  "Software House Sialkot",
];

export const seoPages: SeoPage[] = [
  {
    slug: "mobile-app-development-pakistan",
    metaTitle: "Mobile App Development in Pakistan | Hire an Expert App Developer",
    metaDescription:
      "Hire an expert mobile app developer from Pakistan. Granyyte builds iOS & Android apps in 2-4 weeks, delivering western-agency quality at Pakistani rates.",
    label: "Pakistan · Mobile Apps",
    title: "Mobile app development",
    accent: "from Pakistan.",
    headerDescription:
      "iOS and Android apps engineered in Sialkot, Pakistan and shipped to clients across Europe, the Middle East, and North America. Senior quality, fixed-price quotes, 2-4 week delivery.",
    specs: [
      { label: "Based in", value: "Sialkot, Pakistan" },
      { label: "Delivery", value: "2-4 weeks" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "If you're looking for app development from Pakistan, you've probably noticed the range: everything from $5 gig sellers to full agencies quoting like they're in London. Granyyte sits deliberately in the middle of that gap. We're a senior software engineering agency in Pakistan, delivering the quality of a western agency at a fraction of the price.",
      "Our specialty is Flutter mobile app development: complete apps for iOS and Android designed, built, and launched from a single Flutter codebase. That covers marketplaces, booking systems, wellness apps, AI assistants, and B2B tools, all live on the App Store and Google Play. Every project gets a fixed price, a real timeline, and weekly demo builds you can tap through on your own phone.",
      "Being based in Pakistan is precisely why the pricing works. Our costs are local, but our standards, tooling, and communication are not. You get the same stack the best agencies use, including Flutter, FlutterFlow, Firebase, and Supabase, without the western overhead baked into the invoice.",
      "Here's the fastest test for app developers in Pakistan, and it works on us too. Ask for three apps that are live on the stores right now, then download one. It takes two minutes and quietly removes most of the market, because a Dribbble portfolio is a design portfolio, not an app. Ours include Bilge AI, used by more than 15,000 people in Turkey, the Zwipe car marketplace in the UAE, and AVC Dealer, the service app for an auction network across 25 US states.",
    ],
    whyTitle: "Why hire an app developer from Pakistan",
    whyPoints: [
      {
        title: "A fraction of western rates",
        description:
          "The same app a US or UK agency quotes at $15-40k costs a fraction of that with us. Not because the work is lesser, but because our overhead is Pakistani, not Californian.",
      },
      {
        title: "Certified, not anonymous",
        description:
          "You're working directly with Granyyte's founder, Chand Latif, a certified FlutterFlow expert, rather than a rotating outsourcing bench. You know exactly who's building your app.",
      },
      {
        title: "Timezone that works for you",
        description:
          "Pakistan (PKT) overlaps European mornings and US evenings, so you get same-day responses whether you're in Berlin, Dubai, or New York.",
      },
      {
        title: "Proven across three continents",
        description:
          "Apps shipped for clients in Poland, the UAE, Turkey, the UK, and North America. They're all live on the stores, and all built end to end from Pakistan.",
      },
    ],
    quoteNote:
      "Every project is quoted as a fixed price against a written scope, with a proposal within 1-2 days.",
    faqs: [
      {
        question: "How much does mobile app development cost in Pakistan?",
        answer:
          "It depends on scope, and we quote honestly rather than publish a number that would be wrong for your project. What moves the price is screen count, whether you need a custom backend, third-party integrations, and whether payments or chat are involved. What we can tell you upfront: building one Flutter codebase for both platforms is the single biggest saving, and the total typically lands several times below what a western agency quotes for identical scope. Send us a short description and you get a fixed price against a written scope within 1-2 days, free.",
      },
      {
        question: "Is it safe to outsource app development to Pakistan?",
        answer:
          "Yes, if you hire the right way. Work with a named agency that has a verifiable track record, published apps, fixed-price contracts, and full code ownership. We hand over complete source code and infrastructure access on every project, and our apps are live on the App Store and Google Play under real client accounts you can check.",
      },
      {
        question: "How long does it take to build an app from Pakistan?",
        answer:
          "Most of our apps ship in 2-4 weeks, whether iOS, Android, or both, since one Flutter codebase covers both platforms. A focused MVP can be ready in 1-3 weeks, and large builds with heavy custom backends take 3-6 weeks. You'll know the real timeline before we start.",
      },
      {
        question: "Do you handle App Store and Google Play publishing from Pakistan?",
        answer:
          "Completely. We manage store listings, screenshots, review requirements, and submissions from here. Location makes no difference to the stores, and we resolve review feedback until your app is live.",
      },
      {
        question: "How do we communicate across timezones?",
        answer:
          "Pakistan's timezone overlaps European working hours and US mornings/evenings. You get weekly demo builds, direct WhatsApp/email access to us, and no account-manager layer standing between you and the people writing your code.",
      },
      {
        question: "Are you a mobile app development agency or a freelancer?",
        answer:
          "A lean, senior-led agency, deliberately so. You get the accountability and process of a mobile app development agency in Pakistan (contracts, fixed scope, store publishing, handover documentation) with the directness of working straight with the people building your app. No project managers relaying messages, no junior bench quietly doing the real work.",
      },
      {
        question: "How do I hire app developers in Pakistan without getting burned?",
        answer:
          "Check four things before you pay anything. Live apps you can download today, not screenshots. A named person who'll actually write your code. Full source code and store accounts handed to you at the end. And a fixed price against a written scope, because hourly billing on a loose brief is how a six-week app becomes a six-month one. Any mobile app developers in Pakistan worth hiring will pass all four without blinking.",
      },
      {
        question: "What makes a good Flutter development company in Pakistan?",
        answer:
          "Shipped Flutter apps on both stores, ideally for clients outside Pakistan, since that's where review standards are strictest. Someone senior on your project rather than a sales lead who disappears after the deposit. And honesty about when Flutter isn't the right tool, which is rarer than it should be. We build almost everything in Flutter and FlutterFlow, and we'll still tell you if your app needs native code.",
      },
      {
        question: "Do you offer mobile app development services in Pakistan for local businesses too?",
        answer:
          "Yes. Most of our apps ship for clients in the UK, Europe, the Middle East and the US, but we build for Pakistani businesses as well, with the same process: a written scope, a fixed price, both app stores, and the code in your name. Local clients also get the option of meeting us in Sialkot.",
      },
      {
        question: "Can an app developer in Pakistan really build for clients in the US or UK?",
        answer:
          "Yes, and it's most of what we do. Our apps are live for clients in Turkey, Poland, the UAE, the UK and the US, including AVC Dealer, the service app for an auction network covering 50+ locations in 25 US states. Store review, payments and data rules are the same wherever the developer sits. What matters is that they've shipped there before.",
      },
    ],
    relatedService: "mobile-app-development",
    relatedProjects: ["bilge-ai", "scamalicious", "poland-portal", "zwipe"],
  },
  {
    slug: "flutterflow-developer-pakistan",
    metaTitle: "Certified FlutterFlow Developer in Pakistan | FlutterFlow Development Services",
    metaDescription:
      "Hire a certified FlutterFlow expert from Pakistan. FlutterFlow development services with full apps in 2-4 weeks, and real exported Flutter code you own.",
    label: "Pakistan · FlutterFlow",
    title: "Certified FlutterFlow developer",
    accent: "from Pakistan.",
    headerDescription:
      "Officially certified by FlutterFlow, based in Pakistan, shipping production apps worldwide. The fastest legitimate route from idea to app store, at Pakistani rates.",
    specs: [
      { label: "Certification", value: "FlutterFlow Expert" },
      { label: "Delivery", value: "2-4 weeks" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "FlutterFlow mobile app development from Pakistan is one of the best value propositions in software right now, and hiring a certified FlutterFlow developer makes the difference between a demo that impresses and a product that ships. Granyyte is founded by Chand Latif, an officially certified FlutterFlow expert building production apps from Sialkot, Pakistan for clients across Europe, the Middle East, and North America.",
      "FlutterFlow isn't a toy builder. It generates real Flutter code you fully own, which means your app runs natively on both iOS and Android and can be extended with hand-written code whenever you outgrow visual development. In our hands it cuts delivery to 2-4 weeks, roughly three times less time and money than native development for the same product.",
      "Combine that speed with Pakistani rates and a complete, store-published app costs a fraction of what a western agency charges. Often less than what one of their discovery phases would bill.",
      "One honest caveat, because we'd rather you hear it from us. AI coding agents have changed the maths. An agent working on plain Flutter code has no platform ceiling, while the same agent bolted onto a low-code tool can only do what the tool allows, and you end up paying for two subscriptions instead of one. So we use FlutterFlow where it fits and tell you when it doesn't. Quick validation and apps your team wants to edit visually? FlutterFlow. A new product you expect to grow for years? Often plain Flutter from day one. Already on FlutterFlow? Stay there, and we'll extend it.",
    ],
    whyTitle: "Why a certified FlutterFlow expert from Pakistan",
    whyPoints: [
      {
        title: "Official FlutterFlow certification",
        description:
          "Certification means validated, examined skill in building production-grade FlutterFlow apps, verifiable through FlutterFlow's own credential system rather than a self-awarded badge.",
      },
      {
        title: "3x faster, 3x cheaper than native",
        description:
          "One visual-first codebase instead of two native ones. Same product, weeks instead of months, and Pakistani rates compound the savings.",
      },
      {
        title: "Real code, no lock-in",
        description:
          "FlutterFlow exports genuine Flutter/Dart code. You own it outright, and we extend it with custom code where visual development ends.",
      },
      {
        title: "Rescues and takeovers welcome",
        description:
          "Half-finished FlutterFlow project from another freelancer? We audit, fix, and ship stalled builds regularly.",
      },
      {
        title: "We'll tell you when not to use it",
        description:
          "Certified doesn't mean sold on it for everything. If plain Flutter code suits your app better, you'll hear that in the first call, along with why.",
      },
    ],
    quoteNote: "Fixed-price proposal within 1-2 days of our first conversation.",
    faqs: [
      {
        question: "How much does a FlutterFlow developer from Pakistan cost?",
        answer:
          "Several times less than US and EU FlutterFlow agencies charge for the same build, because the engineering happens in Pakistan rather than California or Berlin. The exact figure depends on scope, so we quote per project rather than publish a rate card that would misprice most of them. Tell us what you are building and you get a fixed price against a written scope within 1-2 days.",
      },
      {
        question: "Are you actually certified in FlutterFlow?",
        answer:
          "Yes. Our founder holds an official FlutterFlow certification, verifiable through FlutterFlow University's credential link on our site. Certification is earned through examination, so it's a real signal of production-level skill rather than a marketing label.",
      },
      {
        question: "Can a FlutterFlow app really be production-quality?",
        answer:
          "Yes. FlutterFlow generates real Flutter code that compiles natively for iOS and Android. We've shipped marketplaces, AI assistants, booking platforms, and wellness apps this way, and they're all live on the App Store and Google Play. Where visual development hits a limit, we write custom Flutter code inside the same project.",
      },
      {
        question: "Can you take over my existing FlutterFlow project?",
        answer:
          "Absolutely. Takeovers are a regular part of our work. We start with a quick audit, tell you honestly what state the project is in, then quote a fixed price to finish and ship it.",
      },
      {
        question: "How fast can you deliver a FlutterFlow app from Pakistan?",
        answer:
          "Most FlutterFlow builds ship in 2-4 weeks including store submission. FlutterFlow eliminates most boilerplate, and one codebase covers both platforms. That's where the speed comes from.",
      },
      {
        question: "Are you a FlutterFlow mobile app development agency?",
        answer:
          "Yes. Granyyte runs like a FlutterFlow app development agency should, with fixed-price contracts, written scopes, store publishing, and full handover. The work is led by certified, senior FlutterFlow expertise rather than a bench of juniors behind a sales team. For most FlutterFlow projects that combination is strictly better: agency process, direct-line communication, and Pakistani pricing.",
      },
      {
        question: "When should you not use FlutterFlow?",
        answer:
          "When most of the app lives deep in the device: heavy Bluetooth hardware work, long-running background processing, or AR. You can still get there by writing custom Flutter code inside FlutterFlow, but at some point you're fighting the tool, and plain Flutter is the better call. We'll tell you which side of that line your app sits on in the first conversation. Being certified in something doesn't mean selling it for everything.",
      },
      {
        question: "Should a new app start in FlutterFlow or in plain Flutter code?",
        answer:
          "It depends on how long the app has to live. For fast validation, or when your team wants to edit screens visually, FlutterFlow is still quick and sensible. For a new product you expect to grow for years, we increasingly start in plain Flutter, because AI coding agents now make hand-written code fast too, and code has no platform ceiling or second subscription. If your app is already in FlutterFlow, keep it there. Moving costs real money and rarely pays for itself.",
      },
    ],
    relatedService: "mobile-app-development",
    relatedProjects: ["scamalicious", "mindful-mantra", "thafath", "sacred-diary"],
  },
  {
    slug: "flutterflow-expert",
    metaTitle: "Hire a FlutterFlow Expert | Rescue, Finish & Fix FlutterFlow Apps",
    metaDescription:
      "Certified FlutterFlow expert for apps already started: rescue stalled builds, fix bugs, add features, finish and publish, or migrate FlutterFlow to Flutter.",
    label: "FlutterFlow · Rescue",
    title: "FlutterFlow expert",
    accent: "for projects already started.",
    headerDescription:
      "Stalled build, vanished developer, a bug nobody can find, or a finished app that needs one more module. Hire a certified FlutterFlow expert who picks up where the last person stopped.",
    specs: [
      { label: "Certification", value: "FlutterFlow Expert" },
      { label: "First step", value: "Written audit" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "FlutterFlow makes starting an app fast. Finishing one is a different story. Projects stall at \"90% done\" for months, freelancers stop answering, the app works in test mode and falls over in the stores, and the custom code nobody documented is the bit that's broken. If you're looking to hire a FlutterFlow expert for a project that already exists, that's exactly the work this page is about.",
      "Granyyte is led by Chand Latif, an officially certified FlutterFlow expert. We've shipped FlutterFlow apps to the App Store and Google Play, including SCAMalicious, an anti-scam app with an AI assistant and subscriptions on Google Play, and AVC Dealer on the App Store, the service app for an auction network covering 50+ locations in 25 US states. We know where FlutterFlow projects go wrong because we've had to make our own ones go right.",
      "Every rescue starts the same way: you share access, we audit the project, and you get a written, honest picture of what state it's in. Sometimes that's \"two days of fixes and you're live\". Sometimes it's worse. Either way you get a fixed price before any work starts, and the code, the accounts and the FlutterFlow project stay yours.",
      "One thing we won't do is sell you a rebuild you don't need. Most FlutterFlow apps should stay in FlutterFlow and get fixed or extended there. When an app has genuinely outgrown the platform, we'll say so, and move it to plain Flutter code properly.",
    ],
    whyTitle: "What a FlutterFlow expert can pick up for you",
    whyPoints: [
      {
        title: "Finish a half-built app",
        description:
          "Screens done, logic half wired, nothing published. We close the gaps, test it properly and get it through App Store and Google Play review.",
      },
      {
        title: "Fix bugs and broken builds",
        description:
          "Crashes, failing builds, custom code errors, Firebase or Supabase rules that block real users. We find the cause, not just the symptom.",
      },
      {
        title: "Take over from another developer",
        description:
          "Your developer left or went quiet. We collect the access, read the project, and continue development without starting again.",
      },
      {
        title: "Add a feature or module",
        description:
          "The app is live and you need payments, chat, an admin panel, AI or a new section. We extend the existing FlutterFlow project with custom code where needed.",
      },
      {
        title: "Migrate FlutterFlow to Flutter",
        description:
          "When an app has hit the platform's ceiling, we export the code, clean it up and move it to a plain Flutter codebase you can grow for years.",
      },
      {
        title: "Store rejections sorted",
        description:
          "Rejected by Apple or Google? We read the review notes, fix what they flagged and resubmit.",
      },
    ],
    quoteNote: "Audit first, then a fixed-price proposal within 1-2 days.",
    faqs: [
      {
        question: "How do I hire a FlutterFlow expert for an existing project?",
        answer:
          "Tell us what the app is and what's wrong or missing, then share access to the FlutterFlow project and its backend. We audit it, explain its real state in plain words, and send a fixed-price proposal within 1-2 days. Work only starts once you've agreed the scope.",
      },
      {
        question: "Can you fix my FlutterFlow app?",
        answer:
          "Yes. Bug fixing is a big part of FlutterFlow rescue work: crashes, failed builds, broken custom code, slow screens, and backend rules that stop real users. We find the root cause, fix it inside your existing project, and tell you what else we noticed along the way.",
      },
      {
        question: "My FlutterFlow developer disappeared. Can you take over the project?",
        answer:
          "Yes. As long as you can give us access to the FlutterFlow project (or get it transferred to your account), we can continue development from where it stopped. If some accounts are in the old developer's name, we'll help you get them moved to yours.",
      },
      {
        question: "Can you finish a half-built FlutterFlow project?",
        answer:
          "Yes. We audit what's there, keep what works, fix or replace what doesn't, and take the app through testing and store submission. Most finishing jobs are faster than people expect, because a lot of the screens usually exist already.",
      },
      {
        question: "Can you add a new feature to my existing FlutterFlow app?",
        answer:
          "Yes. Payments, subscriptions, chat, AI features, admin dashboards, new modules or integrations can all be added to a finished FlutterFlow app. Where the visual builder runs out, we write custom Flutter code inside the same project.",
      },
      {
        question: "What does a FlutterFlow audit include?",
        answer:
          "A review of the FlutterFlow project, the custom code, the backend setup and security rules, API keys and integrations, build status, and store accounts. You get a plain summary of what works, what's broken, what's risky, and what it takes to finish.",
      },
      {
        question: "Should I migrate my app from FlutterFlow to Flutter?",
        answer:
          "Usually not. If FlutterFlow does what your app needs, fixing and extending it there is cheaper. Migration makes sense when you keep hitting the platform's limits, need heavy native or background work, or want a code-first team and AI coding agents working on plain Flutter. We'll tell you which case you're in.",
      },
      {
        question: "Do I own the code after a FlutterFlow rescue?",
        answer:
          "Yes. The FlutterFlow project, the exported Flutter code, the backend and the store accounts are all in your name. We work inside your accounts, so there's nothing to hand back at the end.",
      },
    ],
    relatedService: "mobile-app-development",
    relatedProjects: ["scamalicious", "avc-dealer", "sacred-diary"],
  },
  {
    slug: "web-development-pakistan",
    metaTitle: "Website Development in Pakistan | Hire an Expert Web Developer",
    metaDescription:
      "Website development from Pakistan: fast, SEO-first sites and web apps built with React & Next.js. Fixed-price builds, delivered in 2-4 weeks.",
    label: "Pakistan · Web",
    title: "Website development",
    accent: "from Pakistan.",
    headerDescription:
      "SEO-first websites and web applications built in Pakistan with React and Next.js, engineered to rank on Google and convert visitors at a fraction of western agency prices.",
    specs: [
      { label: "Based in", value: "Sialkot, Pakistan" },
      { label: "Delivery", value: "2-4 weeks" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "Website development from Pakistan has a reputation problem: cheap templates, slow turnarounds, and sites that never rank. We built Granyyte to be the counter-example. This is modern web development from Sialkot, Pakistan, on the same stack the fastest sites on the internet use: React, Next.js, TypeScript, and server-rendered, SEO-first architecture.",
      "Whether you need a conversion-focused business website, a dashboard, a booking portal, or a full SaaS product, we engineer it to load instantly, rank on Google, and work on every screen. The site you're reading is our own work, so check its speed and search presence as a live sample.",
      "Because we work from Pakistan, a high-end marketing site costs a fraction of a western agency invoice, and full web applications land well below the $10,000-plus those agencies quote. Same code quality, radically different overhead.",
    ],
    whyTitle: "Why hire a web developer from Pakistan",
    whyPoints: [
      {
        title: "SEO built in, not bolted on",
        description:
          "Server rendering, structured data, fast Core Web Vitals, and semantic markup mean every site ships technically ahead of most of its competition on day one.",
      },
      {
        title: "Modern stack, no page builders",
        description:
          "React, Next.js, and TypeScript, not a WordPress theme with fifty plugins. Your site is real engineering that you own outright.",
      },
      {
        title: "Prices that make sense",
        description:
          "The Pakistani cost base makes premium work affordable, from marketing sites through to full web applications. Every project is quoted as a fixed price against a written scope.",
      },
      {
        title: "End to end, no handoffs",
        description:
          "Design, build, deployment, analytics, and SEO all handled under one roof. No agency telephone game, no handoffs where quality dies.",
      },
    ],
    quoteNote: "Fixed quote after a short discovery call, usually within 1-2 days.",
    faqs: [
      {
        question: "How much does website development cost in Pakistan?",
        answer:
          "It scales with what you need: a landing page, a multi-page marketing site with a CMS, or a full web application with dashboards and payments are very different builds. Rather than publish a rate card that would misprice most projects, we scope yours and give you a fixed price against a written scope, usually within 1-2 days of a short call. Working from Pakistan is what keeps all of those tiers well below western agency quotes.",
      },
      {
        question: "Will my website actually rank on Google?",
        answer:
          "We build every site SEO-first: server-rendered HTML, structured data, fast Core Web Vitals, and clean semantic markup. Rankings also depend on your content and competition, but technically your site will be ahead of most of the market from day one. This very website is the proof of method.",
      },
      {
        question: "How long does a website take to build from Pakistan?",
        answer:
          "Most sites ship in 2-4 weeks, and smaller landing pages often within days. Larger web applications with custom backends take 3-6 weeks, with the real timeline fixed in the proposal.",
      },
      {
        question: "Can you redesign or migrate my existing website?",
        answer:
          "Yes. We regularly migrate sites off WordPress, Wix, and page builders onto modern stacks, preserving your existing SEO with proper redirects while dramatically improving speed.",
      },
      {
        question: "Do you build e-commerce and web apps too, or just websites?",
        answer:
          "Both. Beyond marketing sites we build full products: dashboards, portals, booking systems, and SaaS applications with authentication, payments, and real-time features.",
      },
      {
        question: "How do I choose a website developer in Pakistan?",
        answer:
          "Open their last three client sites on your phone. If they take ages to load, look identical apart from the logo, or have a WordPress login sitting at /wp-admin, you've learned what you're buying. A good website developer in Pakistan can show you fast, distinct sites, explain how they handle security updates, and tell you who owns the code once it's done. You should, always.",
      },
      {
        question: "Do you work as offshore web developers for agencies and companies abroad?",
        answer:
          "Yes. A good share of our work is for clients in the UK, Europe, the Gulf, and the US, including the corporate site and operations platform for a UK surveyor-led repairs firm. You get offshore web developers in Pakistan whose working day overlaps yours, weekly previews, and everything handed over at the end. No white-label middleman taking a cut in between.",
      },
      {
        question: "What website development services in Pakistan do you offer?",
        answer:
          "Business websites, e-commerce stores, B2B and wholesale portals, web apps and dashboards, redesigns and migrations of existing sites, plus the technical SEO setup that lets Google find them. Everything is built in modern code you own, not a reskinned template.",
      },
    ],
    relatedService: "web-development",
    relatedProjects: ["space-maintenance", "meridian-retail-wholesale-store", "poland-portal"],
  },
  {
    slug: "crm-development-pakistan",
    metaTitle: "CRM & Custom Software Development in Pakistan | Built Around Your Workflow",
    metaDescription:
      "CRM development from Pakistan: custom CRMs, internal tools, and business automation built around your workflows. Fixed pricing, delivered in 2-4 weeks.",
    label: "Pakistan · CRM & Software",
    title: "CRM & custom software development",
    accent: "from Pakistan.",
    headerDescription:
      "Custom CRMs, internal tools, and automation built in Pakistan around how your company actually works. You own the code, and the per-seat subscription bills stop.",
    specs: [
      { label: "Based in", value: "Sialkot, Pakistan" },
      { label: "Delivery", value: "2-4 weeks" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "CRM development from Pakistan is how growing companies escape the subscription trap without western consulting prices. Instead of paying for five SaaS tools that each do 70% of the job, forever and per seat, you get one system shaped precisely around your pipeline, your fields, and your process. Built once, owned outright.",
      "We build custom CRMs, lead-management systems, admin dashboards, client portals, and workflow automation from Sialkot, Pakistan for businesses across Europe, the Gulf, and North America. Everything integrates through their APIs with the tools you already use, including payment processors, email platforms, calendars, and accounting software.",
      "Because the engineering happens in Pakistan, a custom CRM that would be a $30-60k consulting engagement in the US costs a small fraction of that with us. The handover standard stays the same: full source code, documentation, and infrastructure access.",
    ],
    whyTitle: "Why build your CRM with a Pakistani developer",
    whyPoints: [
      {
        title: "Break-even in months, not years",
        description:
          "At Pakistani development rates, a custom system often costs less than one year of the SaaS subscriptions it replaces. After that, it's simply free to own.",
      },
      {
        title: "Shaped to your workflow",
        description:
          "No more forcing your process into someone else's software. Your fields, your stages, your automations, and a 100% fit by definition.",
      },
      {
        title: "You own everything",
        description:
          "Full source code, database, and infrastructure handed over on completion. No lock-in, no per-seat pricing, no terms that change under you.",
      },
      {
        title: "Integrates with your stack",
        description:
          "Stripe, email platforms, calendars, accounting tools, and any service with an API. Your new system works with your existing tools rather than against them.",
      },
    ],
    quoteNote: "Scoped proposal with fixed pricing within 1-2 days of mapping your workflow.",
    faqs: [
      {
        question: "How much does CRM development cost in Pakistan?",
        answer:
          "It depends on whether you need a system around one core workflow or a multi-role platform with portals, reporting, and automation. We map your workflow first, then quote a fixed price against a written scope, because a published rate would be wrong for most of the systems we build. For context, comparable US and EU consulting engagements start around $30k, and building from Pakistan is what puts the same work within reach.",
      },
      {
        question: "Custom CRM vs. off-the-shelf: when is custom worth it?",
        answer:
          "When your team works around the tool instead of with it, when subscription sprawl crosses the cost of building, or when your workflow is your competitive edge. If an off-the-shelf tool fits 90% or more of your process, we'll tell you to buy it, honestly, in the first call.",
      },
      {
        question: "Can you integrate with the tools we already use?",
        answer:
          "Yes. We routinely integrate custom systems with payment processors, email platforms, calendars, accounting tools, and any service exposing an API. Your existing stack keeps working, with the new system as the hub.",
      },
      {
        question: "Who owns the code and the data?",
        answer:
          "You do, completely. Full source code, database, documentation, and infrastructure access are handed over on completion. No lock-in, no dependency on us, ever.",
      },
      {
        question: "How long does custom software take from Pakistan?",
        answer:
          "Focused tools ship in 1-3 weeks and full CRMs in 2-4 weeks. Larger multi-role systems take 3-6 weeks and are built phase by phase, with the timeline fixed in the proposal so it never becomes a moving target.",
      },
    ],
    relatedService: "custom-software",
    relatedProjects: ["mainxpert", "space-maintenance"],
  },
  {
    slug: "affordable-app-development",
    metaTitle: "Affordable App Development | Senior Quality, Fixed-Price Builds",
    metaDescription:
      "Affordable app development without the corner-cutting: complete iOS and Android apps built by certified senior engineers. Fixed prices against a written scope, 2-4 week delivery, code you own.",
    label: "Affordable Development",
    title: "Affordable app development",
    accent: "without the corner-cutting.",
    headerDescription:
      "Complete iOS and Android apps, prototypes, and full products with payments and admin panels, all with fixed prices, real timelines, and code you own. Built in Pakistan by certified senior engineers, without the western agency invoice.",
    specs: [
      { label: "Quotes", value: "Fixed price" },
      { label: "Code ownership", value: "100% yours" },
      { label: "Delivery", value: "2-4 weeks" },
    ],
    intro: [
      "\"Affordable app development\" usually means one of two scams: a $99 template with your logo on it, or a lowball quote that triples once you're committed. This page is the third option: real software, built in Pakistan by certified senior engineers, without the western agency overhead that inflates the invoice.",
      "The affordability isn't magic. Three structural advantages stack up: we build one Flutter codebase that runs on both iOS and Android instead of two native apps, we use FlutterFlow (where we're officially certified) to eliminate boilerplate, and our cost base is Sialkot, not San Francisco. Same product, roughly three times less time and money than native development, and 5 to 20 times less than a western agency invoice.",
      "We don't publish a rate card, because a number on a page is wrong for almost every project that reads it, and it invites exactly the lowball-then-inflate game we're trying to avoid. Instead you get a fixed quote against a written scope, a proposal within 1-2 days of a short call, weekly demo builds, and full code ownership on delivery, on every project including the smallest.",
    ],
    whyTitle: "What your budget actually buys",
    whyPoints: [
      {
        title: "No hourly billing, ever",
        description:
          "Every project is a fixed price tied to a written scope. Hourly billing on a vague scope is a blank check, and you'll never get one from us.",
      },
      {
        title: "Cheap isn't disposable",
        description:
          "Our smallest builds get the same clean architecture, real testing, and store-ready polish as the largest. The most expensive app is the one you have to rebuild.",
      },
      {
        title: "One codebase, both platforms",
        description:
          "Flutter means your budget buys iOS and Android together, not one platform now and a second invoice later.",
      },
      {
        title: "You own everything",
        description:
          "Source code, stores, and infrastructure are handed over on every project, whatever its size. Affordability without lock-in.",
      },
    ],
    quoteNote:
      "Every project is a fixed price against a written scope, quoted after a short call and usually back with you within 1-2 days. No hourly billing, and no number that moves once you're committed.",
    faqs: [
      {
        question: "How much does affordable app development cost?",
        answer:
          "We quote per project rather than publish a price list, because scope is what decides the number and a figure on a page would be wrong for most people reading it. Tell us what you're building and you'll have a fixed price against a written scope within 1-2 days, at no cost and with no obligation.",
      },
      {
        question: "What can I get on a small budget?",
        answer:
          "More than you'd expect, as long as the scope is focused. A clickable prototype, an MVP design, a landing page, bug fixes on an existing app, or a single-feature build are all realistic starting points. If your budget genuinely doesn't cover what you're describing, we'll say so on the first call rather than take the work and cut corners.",
      },
      {
        question: "What does a complete app include?",
        answer:
          "A store-published app with one core flow done excellently: clean UI, solid architecture, and both iOS and Android from a single Flutter codebase. Payments, real-time chat, and an admin panel are a step up in scope, and we'll tell you which of those your idea actually needs before quoting.",
      },
      {
        question: "Do you charge hourly or a fixed price?",
        answer:
          "Fixed price, always, tied to a written scope agreed before work starts. Hourly billing against a vague scope is a blank check, and you'll never get one from us. If the scope changes mid-project we requote that change openly rather than quietly running up the clock.",
      },
      {
        question: "Why is your development so much cheaper than agencies?",
        answer:
          "Three reasons. We're a lean Pakistan-based agency rather than an office of account managers in a western capital, one Flutter codebase covers iOS and Android instead of two native teams, and certified FlutterFlow expertise eliminates most boilerplate. The savings are structural, not corners being cut.",
      },
      {
        question: "Are cheap apps lower quality?",
        answer:
          "Cheap templates are. Efficiently-built custom apps aren't, because every project gets the same architecture standards, testing, and store-ready polish regardless of size. Our portfolio apps, live on both stores with real users, were all built this way.",
      },
    ],
    relatedService: "mobile-app-development",
    relatedProjects: ["bilge-ai", "mindful-mantra", "zwipe"],
  },
  {
    slug: "surveyor-management-software",
    metaTitle: "Surveyor Job Management Software | Custom Internal Tools for Surveying Firms",
    metaDescription:
      "Custom job management software for surveyor-led firms: job creation, instant WhatsApp and email quote requests, RAMS-enforced site visits, and tamper-proof records. Proven in a live case study and built in 2-4 weeks.",
    label: "Surveyors · Software",
    title: "Job management software",
    accent: "for surveyor-led firms.",
    headerDescription:
      "Custom internal tools that run a surveying company's whole operation, covering jobs, contractors, quotes, RAMS, site visits, and evidence trails. Already running a real reinstatement firm's daily operations.",
    specs: [
      { label: "Built for", value: "Surveyor-led firms" },
      { label: "Delivery", value: "2-4 weeks" },
      { label: "Proof", value: "Live case study" },
    ],
    intro: [
      "Most surveyor-led firms run on WhatsApp threads, email chains, paper RAMS, and photo folders scattered across phones. Off-the-shelf job management software almost fits, but it never quite matches how a surveying company actually works: survey, scope, quotes, client approval, scheduled visits, compliance evidence, then sign-off.",
      "We build custom job management software shaped around exactly that lifecycle. It isn't a template. Your surveyors create jobs with claim references, your approved contractors get job links on WhatsApp and email the moment work is ready, quotes come back the same day, and every site visit runs through a structured, RAMS-first form that locks into a tamper-proof record.",
      "This isn't theory. We designed and built the internal operations platform that Space Maintenance, a surveyor-led insurance reinstatement firm covering London and the South West, runs its daily business on. The full breakdown is public in the case study, and the same system can be shaped to your firm's workflow.",
    ],
    whyTitle: "What custom software fixes for a surveying firm",
    whyPoints: [
      {
        title: "Quote-chasing becomes instant",
        description:
          "Contractors receive the job link by WhatsApp and email the moment a job is created, then quote directly from their phone. No ring-arounds, no waiting days.",
      },
      {
        title: "Compliance enforced by software",
        description:
          "\"No RAMS, no work. No photos, no payment.\" It stops being a rule you chase and becomes one the system physically enforces before a visit can proceed.",
      },
      {
        title: "A tamper-proof evidence trail",
        description:
          "Every visit stores RAMS, photos from before, during, and after, plus customer sign-off, then locks read-only. When an insurer questions a claim, the record is one click away.",
      },
      {
        title: "You own it, with no per-seat pricing",
        description:
          "Built on Supabase and PostgreSQL, then handed over completely. Add surveyors, contractors, and jobs without the software bill scaling against you.",
      },
    ],
    quoteNote:
      "Fixed-price proposal within 1-2 days of a workflow call. Most systems ship in 2-4 weeks.",
    faqs: [
      {
        question: "What should job management software for a surveying company include?",
        answer:
          "The full job lifecycle: job creation with claim references, client and contractor profiles with insurance and accreditation documents, quote requests and approvals, scheduled site visits with RAMS and photo evidence, customer sign-off, incident reporting, and automatic notifications. That's exactly the scope of the system in our case study, which is running live at a surveyor-led reinstatement firm.",
      },
      {
        question: "How much does custom surveyor management software cost?",
        answer:
          "It depends on whether you need a system around one core workflow or a full operations platform with quoting, visit forms, incident reporting, and WhatsApp and email automation. We map your workflow on a short call and come back with a fixed price against a written scope. What we can say generally: it is usually a one-time cost comparable to what a year of the per-seat SaaS subscriptions it replaces would run you, and you own it outright afterwards.",
      },
      {
        question: "Can it enforce RAMS and photo compliance on site?",
        answer:
          "Yes, that's the core of the visit-link system we build. It's a structured on-site form where RAMS must be completed before work starts, photos are captured before, during, and after, and the customer signs off at the end. Half-finished visits reopen exactly where they were left, and completed visits lock read-only.",
      },
      {
        question: "We already use Joblogic. Can custom software work alongside it?",
        answer:
          "Yes. The system in our case study was designed to sit alongside Joblogic. Scheduling stays where your team already works, while the custom layer owns what off-the-shelf tools can't handle: RAMS enforcement, evidence capture, quote automation, and WhatsApp notifications.",
      },
      {
        question: "Can contractors really get job links on WhatsApp?",
        answer:
          "Yes. Via Brevo integration, job and visit links go out on WhatsApp and email simultaneously, and every role (surveyor, client, contractor) gets stage-by-stage notifications on both channels. Contractors quote and complete visit forms straight from their phone.",
      },
      {
        question: "How long does it take to build?",
        answer:
          "A focused system ships in 1-3 weeks. A full operations platform takes 3-6 weeks and is built module by module, so your team starts using the first pieces within days rather than months. You get a fixed timeline and price in the proposal, usually within 1-2 days of our first call.",
      },
    ],
    relatedService: "custom-software",
    relatedProjects: ["surveyor-job-management-system", "space-maintenance"],
  },
  {
    slug: "mobile-app-development-sialkot",
    metaTitle: "Mobile App Development in Sialkot | Certified App Developer",
    metaDescription:
      "Hire a mobile app developer in Sialkot: certified Flutter & FlutterFlow engineers with apps live on the App Store and Google Play worldwide. Fixed-price builds delivered in 2-4 weeks.",
    label: "Sialkot · Mobile Apps",
    title: "Mobile app developer",
    accent: "in Sialkot.",
    headerDescription:
      "A certified Flutter and FlutterFlow team based right here in Sialkot, with apps live on the App Store and Google Play for clients on three continents. International-standard work, and you can meet us in person.",
    specs: [
      { label: "Based in", value: "Sialkot, Pakistan" },
      { label: "Delivery", value: "2-4 weeks" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "Search for mobile app development in Sialkot and you mostly find two things: students building side projects, and Lahore or Karachi agencies that treat Sialkot as a remote lead. Granyyte is the third option, a senior, certified mobile app development agency based in Sialkot itself, with apps live on the App Store and Google Play for clients in Turkey, Poland, the UAE, and the UK.",
      "We do Flutter mobile app development, using one codebase that runs natively on both iOS and Android so your budget buys both platforms at once. With officially certified FlutterFlow expertise, we cut delivery to 2-4 weeks across marketplaces, booking systems, AI assistants, and business apps, each with a fixed price and weekly demo builds you tap through on your own phone.",
      "Hiring locally has real advantages the big-city agencies can't match. We can scope your app face to face in Sialkot, you can be invoiced in PKR, and support stays in your city rather than behind a ticket system three hundred kilometres away.",
    ],
    whyTitle: "Why hire an app developer in Sialkot",
    whyPoints: [
      {
        title: "International portfolio, local address",
        description:
          "Apps shipped for clients in Turkey, Poland, and the Gulf, all verifiable on the stores, built by an agency you can sit across a table from in Sialkot.",
      },
      {
        title: "Certified, not a side-gig",
        description:
          "Officially certified FlutterFlow expertise with years of production Flutter work behind it. You're hiring examined, store-proven skill rather than a student's weekend project.",
      },
      {
        title: "One codebase, both platforms",
        description:
          "Flutter mobile app development means iOS and Android from a single codebase, roughly three times less time and money than building two native apps.",
      },
      {
        title: "Face-to-face scoping and support",
        description:
          "Requirements over a sit-down meeting, weekly demo builds on your phone, and ongoing support from the same city and timezone as your business.",
      },
    ],
    quoteNote:
      "Fixed-price proposal within 1-2 days. Sialkot clients can scope in person and be invoiced in PKR.",
    faqs: [
      {
        question: "How much does mobile app development cost in Sialkot?",
        answer:
          "The same way we quote worldwide: scope first, then a fixed price against a written scope, usually within 1-2 days of a short call. Being local doesn't change the price. It just adds face-to-face scoping, same-city support, and PKR invoicing if you prefer it.",
      },
      {
        question: "Are there professional mobile application developers in Sialkot?",
        answer:
          "Fewer than you'd hope. Most serious engineers leave for Lahore, Islamabad, or remote-only work, which is why local businesses end up with students or distant agencies. We run Granyyte from Sialkot deliberately, with an international client base, apps live on both stores that you can verify right now, and an office address in this city.",
      },
      {
        question: "Can we meet in person to discuss the app?",
        answer:
          "Yes, and that's half the point of hiring an app developer in Sialkot instead of a remote agency. We can map your requirements across a table, and you'll keep getting weekly demo builds on your own phone as the app takes shape.",
      },
      {
        question: "Do you build apps for Sialkot's exporters and manufacturers?",
        answer:
          "Yes. Across sports goods, surgical instruments, and leather, Sialkot's exporters increasingly need order-tracking apps, B2B buyer catalogs, and internal tools for production and dispatch. We build those as mobile apps, web systems, or both connected to one backend.",
      },
      {
        question: "Will my app be built with Flutter or native code?",
        answer:
          "Flutter, which compiles to real native code for both iOS and Android from one codebase. You get native performance and both platforms for roughly a third of the cost and time of writing two separate native apps. Where it speeds things up further, we use FlutterFlow, where we're officially certified.",
      },
      {
        question: "How do I check if an app developer in Sialkot is any good?",
        answer:
          "Ask for App Store and Google Play links to apps they built that are live right now, then install one in front of them. A PDF of screenshots isn't an app, and \"we did it for a client, it's private\" five times in a row is a pattern. Ours are on the work page, from a 15,000-user AI app in Turkey to a car marketplace in the UAE. Go ahead and download them.",
      },
      {
        question: "Can you finish an app another developer started and left?",
        answer:
          "Yes, and in this city it happens more than it should. We start with a short audit of the code and the store accounts, tell you plainly whether it's worth finishing or cheaper to rebuild, then quote a fixed price for whichever makes sense. Either way you end up owning the full source code, which is often the thing the last developer never handed over.",
      },
      {
        question: "We searched for application developers near me. Do you work outside Sialkot?",
        answer:
          "Yes. We're based in Sialkot, so local clients can meet us in person, and everyone else works with us over video calls and WhatsApp. Most of our apps are built for clients in other cities and other countries, so distance doesn't change the process: written scope, fixed price, regular progress updates.",
      },
    ],
    relatedService: "mobile-app-development",
    relatedProjects: ["bilge-ai", "mindful-mantra", "zwipe"],
    localBusiness: true,
  },
  {
    slug: "web-development-sialkot",
    metaTitle: "Website Development in Sialkot | Web Developer for Exporters & Local Business",
    metaDescription:
      "Hire a website developer in Sialkot: SEO-first business and import/export websites built with Next.js, engineered to rank on Google and win international buyers. Delivered in 2-4 weeks.",
    label: "Sialkot · Web",
    title: "Website developer",
    accent: "in Sialkot.",
    headerDescription:
      "SEO-first websites for Sialkot's businesses and exporters, engineered with React and Next.js to rank on Google, load instantly, and turn international buyers into inquiries.",
    specs: [
      { label: "Based in", value: "Sialkot, Pakistan" },
      { label: "Delivery", value: "2-4 weeks" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "Sialkot is an export city built on sports goods, surgical instruments, and leather. Your next buyer in Germany, the UK, or the US will Google your company before they ever reply to an email, and most Sialkot business websites fail that moment with slow WordPress templates that never rank and look a decade old on a phone. Website development in Sialkot deserves better engineering than that.",
      "We build websites the way modern software companies do, with React, Next.js, TypeScript, server rendering, and an SEO-first approach. No page builders, no plugin stacks. We deliver company sites, export catalogs, booking portals, and full web applications, each engineered to load instantly and rank for the searches your customers actually type. The site you're reading is our own work, so check its speed and its Google presence as the live sample.",
      "Import export website development is a specialty. That means product catalogs organized the way B2B buyers browse, certifications and factory credentials presented for trust, and inquiry and RFQ forms that land directly on your WhatsApp and email so a buyer in another timezone never waits for a reply.",
      "A word on price, because it's the first thing everyone here asks. You can get a website in Sialkot for 10,000 or 20,000 rupees, and plenty of people do. What usually arrives is a theme bought once and resold to forty businesses, your logo swapped in, the admin login left open at /wp-admin, and thirty plugins nobody will ever update. If you need three pages and none of that bothers you, honestly, go for it. If the site has to win a buyer in Germany and still be standing (and ranking) in two years, you need an engineer. That's us.",
    ],
    whyTitle: "Why hire a web developer in Sialkot",
    whyPoints: [
      {
        title: "Built to win international buyers",
        description:
          "Export-focused sites: B2B product catalogs, certification and audit trust signals, and RFQ forms wired straight to your WhatsApp and email.",
      },
      {
        title: "SEO built in, not bolted on",
        description:
          "Server rendering, structured data, and fast Core Web Vitals mean your site starts technically ahead of nearly every competing Sialkot business site.",
      },
      {
        title: "Real code, no template traps",
        description:
          "No rented WordPress themes or page-builder lock-in. Your website is real engineering, handed over completely, hosted where you control it.",
      },
      {
        title: "Face-to-face, not a ticket queue",
        description:
          "Scope the site face to face in Sialkot, get it maintained from the same city, and reach the people who build it directly, with no layers in between.",
      },
    ],
    quoteNote:
      "Fixed quote within 1-2 days. Sialkot clients can be invoiced in PKR and meet in person.",
    faqs: [
      {
        question: "How much does website development cost in Sialkot?",
        answer:
          "A landing page, a multi-page company or export-catalog site, and a full web application are very different builds, so we scope yours rather than quote from a list. Every quote is fixed against a written scope and comes back within 1-2 days, with PKR invoicing available for Sialkot clients.",
      },
      {
        question: "Do you build import export websites in Sialkot?",
        answer:
          "Yes, it's one of the main things Sialkot businesses need. An import export website developer has to think like a B2B buyer: clear product catalogs, certifications and factory credibility up front, fast loading on any connection, and inquiry forms that reach you instantly on WhatsApp and email. That's exactly how we build them.",
      },
      {
        question: "Will my website rank on Google in my buyers' countries?",
        answer:
          "Technically, your site will launch ahead of most competitors, with server-rendered HTML, structured data, clean semantics, and fast Core Web Vitals. Those are the factors Google rewards everywhere. Actual rankings also depend on your content and competition, and we'll tell you honestly what it takes for your product keywords.",
      },
      {
        question: "Can you redesign our existing company website?",
        answer:
          "Yes. We regularly move Sialkot businesses off old WordPress and Wix sites onto a modern stack, preserving existing Google rankings with proper redirects while transforming speed and design.",
      },
      {
        question: "Do you handle domain, hosting, and maintenance?",
        answer:
          "End to end: domain setup, hosting and deployment, analytics, Search Console, and ongoing maintenance. It all comes from the same city as your business, so support is a call or a visit away rather than a ticket queue.",
      },
      {
        question: "What should a web developer in Sialkot actually deliver?",
        answer:
          "A site that's yours: the code, the domain and the hosting account in your name, not the developer's. Pages that open fast on a phone, a contact form that actually reaches someone, security updates handled, and the basics Google needs (proper titles, a sitemap, Search Console set up). If a quote doesn't mention any of that, ask. If the answer is \"don't worry about it\", worry about it.",
      },
      {
        question: "Why not just buy a 15,000 rupee website?",
        answer:
          "If you need a few pages to show you exist, it can be fine, and we'll say so. The catch is what's usually inside: a reused template, plugins that go out of date within months, no real SEO, and nobody accountable when it gets hacked. For an exporter, a slow or broken site costs a lot more than it saved the first time a serious buyer looks you up.",
      },
      {
        question: "Is there a website developer near me in Sialkot I can meet in person?",
        answer:
          "Yes, that's us. We're based in Sialkot, so we can scope your website across a table, show you live sites we've built on a laptop, and stay a short drive away when you need changes later. Most of our clients are abroad, which is exactly why the work holds up to international buyers.",
      },
      {
        question: "What does web development in Sialkot include with Granyyte?",
        answer:
          "Design, development, mobile-friendly layouts, fast hosting, contact forms or WhatsApp enquiries, Google Search Console setup, and a handover so you can update the content yourself. For exporters we add product catalogues, enquiry forms and pages aimed at buyers abroad.",
      },
    ],
    relatedService: "web-development",
    relatedProjects: ["space-maintenance", "meridian-retail-wholesale-store", "poland-portal"],
    localBusiness: true,
  },
  {
    slug: "software-development-sialkot",
    metaTitle: "Custom Software Development in Sialkot | Inventory, School & Attendance Systems",
    metaDescription:
      "Custom software development in Sialkot by senior software engineers: inventory management systems, school management software, attendance systems, and export-order tools. You own the code, with no monthly per-seat fees.",
    label: "Sialkot · Software",
    title: "Software development",
    accent: "in Sialkot.",
    headerDescription:
      "Senior software engineers in Sialkot building the systems local businesses actually run on, including inventory, school management, attendance, POS, and export-order tracking. You own it outright, with no per-seat monthly bills.",
    specs: [
      { label: "Based in", value: "Sialkot, Pakistan" },
      { label: "Delivery", value: "2-4 weeks" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "Most factories, exporters, and schools in Sialkot still run on registers, Excel sheets, and WhatsApp groups. When they search for custom software development in Sialkot, they mostly find resellers pushing rigid off-the-shelf packages. We're a software engineering agency in Sialkot that builds systems from scratch, shaped around how your business actually operates, the same way we built the operations platform a UK surveying firm runs its daily business on (the full case study is public on this site).",
      "These are the systems Sialkot businesses ask for most. Inventory management software for manufacturers and traders, covering stock, purchases, sales, and low-stock alerts across godowns. School management systems for schools and academies, with admissions, fee tracking, attendance, results, and parent notifications on WhatsApp. Attendance management systems for staff with leave tracking and payroll-ready reports. And order-tracking tools that follow an export order from inquiry to shipment.",
      "The economics favor custom heavily here. Built once, the software is yours, with full source code, your own database, and no per-user monthly fees that punish you for growing. And unlike a Lahore software house, we work in your city, so scoping happens face to face, support doesn't cross a timezone, and invoicing can be in PKR.",
    ],
    whyTitle: "Systems we build for Sialkot businesses",
    whyPoints: [
      {
        title: "Inventory management systems",
        description:
          "Stock, purchases, sales, and transfers across godowns and shops, with barcoding, low-stock alerts, and the reports your accountant actually asks for.",
      },
      {
        title: "School management software",
        description:
          "Admissions, fee vouchers and tracking, class attendance, results, and automatic parent notifications on WhatsApp, all in one system for the whole school or academy.",
      },
      {
        title: "Attendance & HR systems",
        description:
          "Staff check-in and check-out, shifts, leave management, and payroll-ready monthly exports for offices, factories, and multi-branch teams.",
      },
      {
        title: "Export order tracking & CRMs",
        description:
          "Follow every order from buyer inquiry through production, QC, and shipment, with statuses your team updates in seconds and automatic notifications to your buyers.",
      },
    ],
    quoteNote:
      "Fixed-price proposal within 1-2 days of mapping your workflow. PKR invoicing available for Sialkot clients.",
    faqs: [
      {
        question: "How much does an inventory management system cost in Sialkot?",
        answer:
          "It depends on whether you need a focused system around one stock workflow or a multi-branch platform with purchasing, reporting, and user roles. We scope it with you and quote a fixed price, invoiced in PKR if you prefer. Crucially, it's a one-time cost either way. There's no per-user monthly subscription, and the software is yours outright.",
      },
      {
        question: "Do you build school management software in Sialkot?",
        answer:
          "Yes. School management systems are one of the most requested builds, covering admissions, fee vouchers and payment tracking, class-wise attendance, exam results, and automatic parent notifications on WhatsApp, SMS, and email. They're sized for a single academy or a multi-campus school, and priced as a one-time build you own.",
      },
      {
        question: "Can you build an attendance management system for our staff?",
        answer:
          "Yes. Staff attendance systems covering check-in and check-out, shift schedules, leave requests, and monthly payroll-ready reports are among the quicker builds we do, usually delivered within 1-3 weeks. They can also plug into a larger HR or payroll workflow later.",
      },
      {
        question: "Which industries in Sialkot do you build software for?",
        answer:
          "Any business with a workflow: sports goods and surgical instrument manufacturers, leather exporters, trading houses, schools and academies, clinics, retail shops, and service businesses. The system is shaped around your process, and that's the entire point of custom software over a ready-made package.",
      },
      {
        question: "Is custom software better than buying ready-made software?",
        answer:
          "Not always, and we'll tell you honestly in the first meeting. If an off-the-shelf package fits 90% of your process, buy it. Custom wins when your workflow doesn't fit the template, when per-user monthly fees keep climbing, or when you need support for Urdu-speaking staff, WhatsApp notifications, and your own reports, which packaged software rarely does well here.",
      },
      {
        question: "Are you a software house in Sialkot?",
        answer:
          "Granyyte is a lean, senior-led software agency in Sialkot, deliberately so. You deal directly with the people building your software rather than a sales layer over a junior bench. The portfolio on this site, including apps live on both stores and a UK firm's operations platform, is all Granyyte's work.",
      },
      {
        question: "How do I find a good software developer in Sialkot?",
        answer:
          "Ignore the title on the business card and look at what's running. A good software developer in Sialkot can show you a system real people use every day, explain it without hiding behind jargon, and tell you who owns the code when it's done. Reselling a ready-made package with your logo on the login screen is installation, not development. Nothing wrong with it, as long as everyone calls it that.",
      },
      {
        question: "Do you build POS and billing software for shops in Sialkot?",
        answer:
          "Yes. Point of sale and billing for retail shops, wholesalers and multi-branch traders, with stock that updates as you sell, daily closing reports, and Urdu-friendly receipts if your staff prefer them. It can grow into full inventory management later instead of being thrown away when you open a second branch.",
      },
      {
        question: "Can you build a CRM for an export business in Sialkot?",
        answer:
          "Yes. An export CRM tracks every buyer, sample request, quote and order in one place, so nothing lives only in one salesman's WhatsApp. It's shaped around how your team actually follows up, with reminders for the buyers who went quiet and reports showing which markets are paying off.",
      },
      {
        question: "Is there a software developer in Sialkot for small businesses?",
        answer:
          "Yes. Small businesses are a big part of what custom software is for: one shop, one factory floor or one office with a process that spreadsheets can no longer handle. We start with the one problem that costs you most, build that first, and grow the system only when it earns its keep.",
      },
    ],
    relatedService: "custom-software",
    relatedProjects: ["surveyor-job-management-system", "mainxpert"],
    localBusiness: true,
  },
  {
    slug: "software-house-sialkot",
    metaTitle: "Software House in Sialkot | Apps, Websites & Custom Software",
    metaDescription:
      "A software house in Sialkot with apps live in Turkey, the UAE, Poland and the US. Websites, mobile apps and custom business software, built by engineers you can meet.",
    label: "Sialkot · Software House",
    title: "Software house",
    accent: "in Sialkot.",
    headerDescription:
      "Websites, mobile apps and custom business software, engineered here and shipped to clients in Turkey, the UAE, Poland, the UK and the US. Not a template shop. You'll notice the difference in about a week.",
    specs: [
      { label: "Based in", value: "Sialkot, Pakistan" },
      { label: "Clients in", value: "TR · AE · PL · UK · US" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "Search for a software house in Sialkot and you'll find dozens. A lot of them sell the same three things: a WordPress theme with your logo on it for 10,000 or 20,000 rupees, a ready-made package for everything else, and a business card that says \"expert\". Some of them are perfectly fine for what they are. Very few have ever shipped software for a client outside Pakistan.",
      "Granyyte is a software house in Sialkot that does the other kind of work. We write the code ourselves, from scratch. An AI app used by more than 15,000 people in Turkey. A car marketplace in the UAE. The service app for an auction network spread across 25 US states. The operations platform a UK repairs firm runs every job through. Same engineers, same city as you.",
      "The difference shows up in places you won't see on day one, like whether the site gets hacked in month four, or whether the next developer can read the code at all. If you need a few simple pages and none of that worries you, a cheaper shop will do, and we'll happily tell you so. If you want it engineered properly, that's us.",
    ],
    whyTitle: "What makes a software house in Sialkot worth hiring",
    whyPoints: [
      {
        title: "Work you can download today",
        description:
          "Apps live on the App Store and Google Play for real clients abroad. Ask any software house in Sialkot to show you the same. It tends to be a short conversation.",
      },
      {
        title: "Engineers, not resellers",
        description:
          "We build in Flutter, Next.js and Supabase. No reselling a package and calling it custom, and no theme with the demo text still sitting in the footer.",
      },
      {
        title: "Security and SEO from the first commit",
        description:
          "No admin panel left open to the internet, dependencies kept up to date, pages Google can actually read, and a sitemap that exists. Boring things. They're the ones that matter.",
      },
      {
        title: "Down the road, not across the world",
        description:
          "Scope it across a table in Sialkot, pay in PKR, and get support from the people who wrote the code instead of a ticket number.",
      },
    ],
    quoteNote:
      "Fixed price against a written scope, usually within 1-2 days of the first meeting. You can come to us, or we'll come to you.",
    faqs: [
      {
        question: "Which is the best software house in Sialkot?",
        answer:
          "The one that can show you live work and lets you meet the person writing your code. We'd like that to be us, but test anyone, us included, with four questions. Can I see something live right now? Who writes the code? Do I own the source when it's done? Is the price fixed against a written scope? You'd be surprised how many fail the first one.",
      },
      {
        question: "What do software companies in Sialkot actually build?",
        answer:
          "Mostly business websites, ready-made packages (accounting, POS, school software) that get resold and installed, and a smaller number of genuinely custom systems. We sit in that last group, plus mobile apps, which not many software companies in Sialkot ship to the App Store and Google Play at all.",
      },
      {
        question: "Why are some software houses in Sialkot so cheap?",
        answer:
          "Because the same template gets sold again and again. Buy a theme once, change the logo and the phone number, deliver it forty times. That's how a 15,000 rupee website works, and for a tiny brochure site it can be enough. What you don't get is security upkeep, real SEO, or code anyone can extend later, so the cheap version often turns into the expensive one around the time you need it to grow.",
      },
      {
        question: "Are you an IT company? Do you do networking and CCTV?",
        answer:
          "We're a software company, not an IT company in the cables and routers sense. If you need office networking, CCTV, or a printer that finally works, call a local IT vendor. If you need software built, whether that's a website, an app, or a system for your factory or school, call us.",
      },
      {
        question: "How much does a software house in Sialkot charge?",
        answer:
          "Across the market, anything from 10,000 rupees for a template website to several lakh for a custom system. We don't publish a rate, because the right number depends on what you're building. You get a fixed quote against a written scope within a day or two, free, and with PKR invoicing.",
      },
      {
        question: "Do you only work with businesses in Sialkot?",
        answer:
          "No. Most of our clients are abroad, in Turkey, Poland, the UAE, the UK and the US. Businesses in Sialkot simply get the extra option of meeting us in person, which honestly makes scoping a lot faster.",
      },
    ],
    relatedService: "custom-software",
    relatedProjects: ["bilge-ai", "surveyor-job-management-system", "avc-dealer"],
    localBusiness: true,
  },
  {
    slug: "web-design-sialkot",
    metaTitle: "Web Design Company in Sialkot | Custom Websites, Not Templates",
    metaDescription:
      "A web design company in Sialkot that designs and codes every site from scratch. Fast, secure, SEO-ready websites for exporters and local businesses, delivered in 2-4 weeks.",
    label: "Sialkot · Web Design",
    title: "Web design company",
    accent: "in Sialkot.",
    headerDescription:
      "Websites designed and coded from scratch for exporters, schools, clinics and shops. No reskinned theme, no plugin pile, and no Lorem ipsum still hiding in the footer.",
    specs: [
      { label: "Based in", value: "Sialkot, Pakistan" },
      { label: "Built with", value: "Next.js, not templates" },
      { label: "Delivery", value: "2-4 weeks" },
    ],
    intro: [
      "Most web design in Sialkot isn't really design. It's picking a theme from a marketplace, swapping in the logo and the phone number, and calling the job done. That's how you get a website for 10,000 or 20,000 rupees, and it's why so many business sites in the city look like the same site wearing a different hat.",
      "We're a web design company in Sialkot that starts from a blank page. We work out who has to trust you (an importer in Germany, a parent choosing a school, a patient choosing a clinic), design for that person, then code it by hand in Next.js so it loads fast on a phone and Google can read every page. The site you're on right now is the sample. Check how quickly it opened.",
      "For exporters, design does more selling than people expect. A buyer abroad decides in seconds whether you're a real factory or a middleman with a stock photo. Clean product pages, visible certifications and an inquiry form that lands on your WhatsApp beat any image slider ever made. Our Meridian concept store shows the idea for apparel: one catalogue, a switch between retail and wholesale pricing, MOQs on every product, and a quote form built for importers.",
      "The honest bit: if you need a three-page site for a small shop and you're happy never to touch it again, a cheap template is fine, and we'll tell you so. When the website has to earn money, have it engineered.",
    ],
    whyTitle: "Why hire a web designer in Sialkot who also writes the code",
    whyPoints: [
      {
        title: "Designed for your buyer, not the theme",
        description:
          "Layout, copy order and calls to action built around the person who has to say yes, whether that's an importer comparing suppliers or a parent comparing schools.",
      },
      {
        title: "Hand-coded, so it's fast",
        description:
          "No page builder and no 6 MB hero image. Pages open quickly on 4G in Sialkot and on broadband in Berlin, which is where your buyer probably is.",
      },
      {
        title: "Secure by default",
        description:
          "No WordPress login waiting at /wp-admin and no thirty plugins begging for updates. Far fewer doors for a bot to rattle.",
      },
      {
        title: "SEO designed in",
        description:
          "Proper headings, structured data, a real sitemap, and page titles that aren't all called \"Home\". Google notices, and so do your buyers.",
      },
    ],
    quoteNote:
      "Fixed quote within 1-2 days of a first chat. Sialkot clients can sit with us to review designs in person and pay in PKR.",
    faqs: [
      {
        question: "Which is the best web design company in Sialkot?",
        answer:
          "Judge any web design company in Sialkot by its last three client sites, opened on your own phone. Are they fast? Do they look different from each other? Is the contact form working? Then ask who owns the code and hosting at the end. Our work, including sites for clients in the UK and apps live in four countries, is on the work page to check the same way.",
      },
      {
        question: "Why is website design in Sialkot so cheap from some agencies?",
        answer:
          "Because it's mostly not designed. A template bought once gets reused for dozens of clients with new colours and a new logo. That's fine for a very small brochure site. It's a problem when you need the site to rank, stay secure, or impress a buyer who has seen that exact theme on three other suppliers' sites that week.",
      },
      {
        question: "Do you design websites for export companies in Sialkot?",
        answer:
          "Yes, it's a big part of what we do. Sports goods, surgical instruments, leather and apparel exporters need product catalogues buyers can browse, certifications up front, and RFQ forms that reach the sales team instantly. We design those around how international buyers shortlist suppliers.",
      },
      {
        question: "Can a web designer in Sialkot make my website rank on Google?",
        answer:
          "We can make sure nothing technical holds it back, with fast pages, clean structure, structured data and Search Console set up from day one. Where it ranks also depends on your content and competition, and we'll tell you honestly what your keywords will take. We won't promise first place by Friday. Nobody honest can.",
      },
      {
        question: "What do I need to give you to get started?",
        answer:
          "Your logo if you have one, a rough list of products or services, and a few minutes on who your customers are. We'll handle the structure, the design and the build, and show you a working preview every week until it's live.",
      },
      {
        question: "Can you redesign our old WordPress website without losing Google rankings?",
        answer:
          "Yes. We map every old URL to its new home with permanent redirects before launch, so the rankings you've earned carry over. Then the new site does what the old one couldn't: open quickly, look current, and stop asking you to update plugins every Tuesday.",
      },
    ],
    relatedService: "web-development",
    relatedProjects: ["space-maintenance", "meridian-retail-wholesale-store", "poland-portal"],
    localBusiness: true,
  },

  /* ──────────────────────────────────────────────────────────────────────
   * Security & modernization line (Chand, 2026-12-10). International.
   * Rules (CLAUDE.md "Security & modernization copy rules"): no promises of
   * safety, we don't sell pentests, authorization first, NO project or client
   * names (so relatedProjects stays empty), every statistic sourced and dated,
   * no prices, no review turnaround figure. Facts verified 2026-12-10.
   * ────────────────────────────────────────────────────────────────────── */
  {
    slug: "fix-vibe-coded-app",
    metaTitle: "Fix Your Vibe-Coded App | Secure Lovable, Bolt & Cursor Apps for Real Users",
    metaDescription:
      "Built with Lovable, Bolt, Replit or Cursor? We fix what AI builders leave open (Supabase RLS, exposed keys, missing auth checks) before real users find it.",
    label: "Security · AI-built apps",
    title: "Fix and secure",
    accent: "your vibe-coded app.",
    headerDescription:
      "Your app works. That was the easy part. We find what Lovable, Bolt, Replit or Cursor left open, fix it inside your existing project, and get it ready for real users and real data.",
    specs: [
      { label: "Built with", value: "Lovable · Bolt · Cursor" },
      { label: "First step", value: "Written review" },
      { label: "Fixes", value: "Fixed price" },
    ],
    intro: [
      "To fix a vibe-coded app, start with the three things AI builders most often get wrong: database rules that let anyone read or change data, secret keys shipped inside the website code, and routes that check you're logged in but not whether you're allowed. We review those first, fix them in your existing project, then work through the rest in order of risk.",
      "This isn't a theoretical worry. In August 2026 a passive scan by Reeve looked at 30,998 live vibe-coded web apps. Of the reachable apps built on Supabase, 57% let anyone read database tables without logging in, and 1,332 apps shipped a secret in their public code. Nobody hacked anything to get those numbers. They just looked.",
      "AI coding tools are brilliant at making things work. They're far less reliable at making things safe, because a security hole doesn't show up as a bug. The app looks perfect in the demo. The problem only appears when someone outside your team opens the browser's developer tools, and by then it's their data, or your customers'.",
      "We've fixed open Supabase and Firebase rules and leaked keys on client apps, and we use AI coding agents in our own work every day, so we know what they're good at and where they cut corners. We keep your stack, your project and your accounts. Most vibe-coded apps don't need a rewrite. They need a careful engineer to go through them once, properly. If yours does need rebuilding, we'll say so and show you why.",
    ],
    whyTitle: "What we fix in AI-built apps",
    whyPoints: [
      {
        title: "Open database rules",
        description:
          "Supabase Row Level Security that's off or too broad, Firestore rules still in test mode. We write rules that match who should see what, then test them as a stranger would.",
      },
      {
        title: "Keys in the wrong place",
        description:
          "Service keys, AI API keys and payment secrets shipped to the browser. We move them server-side, rotate the leaked ones and check git history for old copies.",
      },
      {
        title: "Logged in isn't allowed",
        description:
          "Routes and functions that check a user is signed in but not that the record belongs to them. We add the ownership checks AI tools tend to skip.",
      },
      {
        title: "Payments and webhooks",
        description:
          "Stripe webhooks without signature checks, prices set in the browser, subscriptions that never actually end. The bugs that quietly cost money.",
      },
      {
        title: "Abuse and AI bill shock",
        description:
          "No rate limits on sign-up, login or your AI endpoints. We add them before a bot runs up your OpenAI bill overnight.",
      },
      {
        title: "Production basics",
        description:
          "Error logging, backups you've restored at least once, security headers and a deploy you can repeat. Boring, and the reason the app survives launch week.",
      },
    ],
    quoteNote:
      "Written review of your project first, then a fixed-price proposal for the fixes within 1-2 days. We only review apps you own or are authorized to change.",
    faqs: [
      {
        question: "How do I fix a vibe-coded app before launch?",
        answer:
          "Check four things before real users arrive. Database rules: every table protected, each user limited to their own rows. Secrets: no service keys or AI keys in the website code. Permissions: every route checks the record belongs to the user, not only that they're logged in. Abuse: rate limits on sign-up, login and AI features. Then add error logging and test a backup restore. If that list reads like a foreign language, get it reviewed before launch, not after.",
      },
      {
        question: "Is my Lovable app secure?",
        answer:
          "It depends on your project, not on Lovable. Lovable builds on Supabase, and whether your data is protected comes down to the Row Level Security policies on each table and whether any secret key ended up in your site's code. Check that RLS is on for every table, that policies limit rows to their owners, and that only the public anon (or publishable) key appears in the browser. If you can't confirm all three, have it reviewed.",
      },
      {
        question: "How do I check if my Supabase database is exposed?",
        answer:
          "In your Supabase dashboard, confirm Row Level Security is enabled on every table and read each policy. Then test as an outsider on your own project: using only the public anon (publishable) key, try to read and change rows that aren't yours. If you can, so can anyone. We run exactly this check, as a stranger and as the wrong signed-in user, as the first step of every vibe-coded app fix.",
      },
      {
        question: "Can you fix an app built with Bolt, Replit, Cursor or v0?",
        answer:
          "Yes. We work in the code the tool produced, in your repository and your hosting accounts, so nothing has to be moved or rebuilt to start. The usual problems are the same across tools: open database rules, keys in client code, missing permission checks and no rate limits.",
      },
      {
        question: "Do I need to rebuild my vibe-coded app from scratch?",
        answer:
          "Usually not. Most AI-built apps have a sound core and a handful of serious gaps, and fixing those is far cheaper than starting again. A rebuild makes sense when the data model is wrong for what the business now needs, or when fixes keep breaking other things. We'll tell you which case you're in after the review, with the reasons written down.",
      },
      {
        question: "How much does it cost to fix a vibe-coded app?",
        answer:
          "It depends on the size of the app and what the review finds, so we don't publish a number that would be wrong for most projects. You get the written review first, then a fixed-price proposal for the fixes within 1-2 days of it, so you know exactly what's wrong and what it costs before any fixing starts.",
      },
      {
        question: "Will you keep using AI tools on my app?",
        answer:
          "Yes, where they help. We use AI coding agents every day. The difference is that an engineer reviews every change, and anything touching login, data access or payments gets read line by line rather than accepted because it compiled.",
      },
      {
        question: "Can you make my vibe-coded app production-ready?",
        answer:
          "That's the goal of the work. Beyond the security fixes, production-ready means error monitoring, backups you've tested, a repeatable deploy, sensible limits on costly features, and code that a developer other than the AI can understand. We'll hand it back documented, in your accounts.",
      },
    ],
    relatedService: "security-and-modernization",
    relatedProjects: [],
  },
  {
    slug: "app-security-audit",
    metaTitle: "App Security Audit | Security Review for Web & Mobile Apps, Then We Fix It",
    metaDescription:
      "A security audit for web and mobile apps that ends in fixes, not a 90-page PDF. Plain-English findings ranked by risk, then a fixed-price plan to fix them.",
    label: "Security · Review",
    title: "App security audit",
    accent: "that ends in fixes.",
    headerDescription:
      "A careful review of your web or mobile app's code, data access, logins and infrastructure, written in plain English and ranked by what could actually hurt you. Then, if you want, we fix it.",
    specs: [
      { label: "First step", value: "Written review" },
      { label: "Covers", value: "Code · Data · Logins · Infra" },
      { label: "Fixes", value: "Fixed price" },
    ],
    intro: [
      "An app security audit is a structured review of how your app handles data, logins, permissions, secrets, dependencies and infrastructure, ending in a ranked list of what to fix. Ours is a code and configuration review, not a penetration test, and it's written for the person who makes decisions as well as the developer who makes changes.",
      "Attackers now have the same AI tools everyone else does. IBM's 2026 Cost of a Data Breach study found that one in four malicious breaches were AI-enabled, and those cost an average of $6 million, about $1 million more than the average breach. The cheap moment to find a hole is before someone else does.",
      "Most teams come to us at one of four moments: before a launch, before a funding round or an enterprise deal that arrives with a security questionnaire, when a cyber insurer starts asking for proof instead of a tick-box, or when a developer leaves and nobody's sure what's in the code anymore.",
      "If you need a formal penetration test for a certificate or a contract, get one from a certified testing firm, and we'll tell you when that's the case. Plenty of teams do both: a review and fixes first, so the expensive pentest has less to find.",
    ],
    whyTitle: "What the review covers",
    whyPoints: [
      {
        title: "Data access",
        description:
          "Who can read and change which records, in the database rules and in every API route. Broken access control is number one on the OWASP Top 10, so we start there.",
      },
      {
        title: "Logins and sessions",
        description:
          "Password rules, MFA, session handling, password reset flows and account takeover paths, plus single sign-on if you sell to larger companies.",
      },
      {
        title: "Secrets and keys",
        description:
          "API keys in client code, git history, build logs or a screenshot someone shared. We find them and tell you which to rotate first.",
      },
      {
        title: "Dependencies",
        description:
          "Outdated packages with known vulnerabilities, and the supply chain behind them, after a year of npm worms stealing developer tokens.",
      },
      {
        title: "Infrastructure and backups",
        description:
          "Cloud permissions, public storage buckets, security headers, logging, and whether your backups have ever actually been restored.",
      },
      {
        title: "AI features",
        description:
          "Chatbots and agents that can see more data or take more actions than their job needs, and how they respond to prompt injection.",
      },
    ],
    quoteNote:
      "Written review first, then a fixed-price proposal for the fixes within 1-2 days. We only review systems you own or are authorized to change, under a written scope.",
    faqs: [
      {
        question: "What is an app security audit?",
        answer:
          "A structured review of an application's security: how it controls access to data, handles logins and sessions, stores secrets, keeps dependencies current and is configured in the cloud. The output is a list of findings ranked by risk, each with a plain explanation and a fix. Ours ends with an offer to make those fixes at a fixed price.",
      },
      {
        question: "What's the difference between a security audit and a penetration test?",
        answer:
          "A security audit (or review) reads the code and configuration to find weaknesses. A penetration test attacks the running system the way an outsider would, usually by a certified tester, and produces a formal report often required for compliance. Audits find more of the design problems, pentests prove what's exploitable. We do reviews and fixes. For a formal pentest, use a certified firm, and we'll fix what it finds.",
      },
      {
        question: "How much does an app security audit cost?",
        answer:
          "It depends on how big the app is and how many systems it touches, so we quote after a short call instead of publishing a figure that would be wrong for most apps. The review and the fixes are quoted separately, and the fix proposal arrives within 1-2 days of the review, so you can decide what to fix with the full picture in front of you.",
      },
      {
        question: "Do you audit mobile apps as well as web apps?",
        answer:
          "Yes. Mobile reviews add what an attacker gets by downloading your app: keys inside the bundle, the endpoints it calls, how tokens are stored on the phone, and the Firebase or Supabase rules behind it. We specialize in Flutter and FlutterFlow apps and review native apps too.",
      },
      {
        question: "What do I get at the end of a security audit?",
        answer:
          "A written report in plain English. Each finding explains what's wrong, what it means for the business (\"anyone can download your customer list\" rather than a code number), how likely it is to be found, and how to fix it. It's ranked, so you know what to do this week and what can wait. Then a fixed-price proposal if you want us to fix it.",
      },
      {
        question: "Can you help us pass an enterprise security questionnaire?",
        answer:
          "Yes. Questionnaires ask whether controls exist: MFA, encryption, backups, access reviews, logging, incident response. We review what you actually have, fix the gaps, and help you answer accurately. Ticking yes to something you don't have is the expensive way to lose the deal later.",
      },
      {
        question: "Will a security audit help with cyber insurance?",
        answer:
          "With the software side, yes. Insurers increasingly want proof that controls like MFA and tested backups work, not a tick on a form. We cover your apps, logins and backups and give you evidence. Laptop protection (EDR) and email security are usually your IT provider's job, and we'll tell you where that line is.",
      },
    ],
    relatedService: "security-and-modernization",
    relatedProjects: [],
  },
  {
    slug: "vulnerability-remediation",
    metaTitle: "Vulnerability Remediation Services | We Fix Pentest & Scanner Findings",
    metaDescription:
      "Got a pentest report, a pile of Dependabot alerts or a failed security questionnaire? We fix the findings in your code and infrastructure, then help you prove it.",
    label: "Security · Remediation",
    title: "Vulnerability remediation",
    accent: "for findings nobody has fixed.",
    headerDescription:
      "Your pentest report, scanner alerts or auditor's list already says what's wrong. We're the engineers who fix it, check it, and leave you with evidence that it's done.",
    specs: [
      { label: "You bring", value: "Report or alerts" },
      { label: "You get", value: "Fixed, checked, documented" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "Vulnerability remediation means fixing the security problems someone has already found, in a penetration test report, a scanner like Dependabot or Snyk, a SOC 2 or ISO 27001 audit, or a customer's security questionnaire. We fix them in your code and infrastructure in order of risk, check each fix, and document what changed so you can show your auditor or customer.",
      "Finding problems has become the easy part. In May 2026 Anthropic reported that it and about 50 partners had used an AI model to find more than ten thousand high- or critical-severity vulnerabilities in widely used software. Of the 530 serious bugs it had reported to maintainers by then, 75 had been patched, and the same update called the gap between finding bugs and fixing them a major challenge for cybersecurity. Fixing still takes engineers who understand the code. That's the gap we fill.",
      "The usual problem isn't knowing what's wrong. It's that the report lands on a team that's already busy shipping features, the findings sit in a backlog, and three months later the same report is still there with a new date on it. Meanwhile some of those findings are exactly what automated attacks look for.",
      "We don't produce the pentest report, and it's healthier when the people who test you aren't the people who fix you. Keep your testing firm. Bring us the results. If a finding is a false positive or not worth fixing for your level of risk, we'll say so in writing instead of billing you for it.",
    ],
    whyTitle: "What we fix",
    whyPoints: [
      {
        title: "Pentest findings",
        description:
          "Injection, broken access control, weak session handling, misconfigurations. Fixed in the code, with notes your tester can use for the retest.",
      },
      {
        title: "Scanner alerts",
        description:
          "Dependabot, Snyk, npm audit and container scan results, upgraded without breaking the app and tested before merge.",
      },
      {
        title: "Audit and compliance gaps",
        description:
          "The engineering items behind SOC 2, ISO 27001 or a customer's requirements: MFA, logging, encryption, access reviews.",
      },
      {
        title: "Security questionnaires",
        description:
          "The \"no\" answers that are costing you a deal. We close the gaps so the honest answer becomes \"yes\".",
      },
      {
        title: "After an incident",
        description:
          "Leaked keys rotated, the hole that let someone in closed, access cleaned up, and logging added so you'd see it next time.",
      },
      {
        title: "Proof it's done",
        description:
          "A short record of each finding, the change made and how it was checked. Exactly what an auditor, insurer or customer asks for.",
      },
    ],
    quoteNote:
      "Send the report or alerts, and you get a fixed-price proposal within 1-2 days. We only change systems you own or are authorized to change.",
    faqs: [
      {
        question: "What are vulnerability remediation services?",
        answer:
          "Engineering work to fix security weaknesses that have already been identified, by a penetration test, a vulnerability scanner, an audit or a security questionnaire. Remediation covers the code and configuration changes, testing that nothing else broke, and a record of what was fixed so the finding can be closed.",
      },
      {
        question: "Can you fix the findings from our penetration test report?",
        answer:
          "Yes. Send the report and we'll quote the fixes as a fixed price, ranked by severity. We fix each finding in your code or infrastructure, test it, and document the change, so your testing firm can verify it in their retest. If a finding doesn't apply to how your system is actually used, we'll explain why in writing.",
      },
      {
        question: "How do I fix Dependabot alerts without breaking my app?",
        answer:
          "Don't merge them all at once. Group alerts by package, start with the ones that are actually reachable in your code and rated high or critical, and upgrade in small steps with tests run after each one. Major version upgrades need the changelog read and the affected code checked. If you have no automated tests, add a few around login, payments and data access first. That's the order we work in.",
      },
      {
        question: "Do you help with SOC 2 or ISO 27001 findings?",
        answer:
          "With the engineering side, yes: MFA, access controls, encryption, logging, backups, change management in your code pipeline, and the evidence for them. We're not auditors and don't issue certificates. Your compliance platform or auditor says what's missing, and we build it.",
      },
      {
        question: "Our app was hacked. Can you help?",
        answer:
          "Yes, with containing it and fixing it: rotating exposed keys, closing the way in, removing anything the attacker added, cleaning up access and adding the logging you were missing. If you need a forensic investigation or advice on notifying customers and regulators, bring in an incident response firm and your lawyer, and we'll work alongside them on the code.",
      },
      {
        question: "How quickly can you fix critical vulnerabilities?",
        answer:
          "Critical findings always go first, and we agree the order and timing in the proposal before we start. If something is being exploited right now, tell us that first. Containment comes before everything else, and a temporary block on the affected feature is often the right first step.",
      },
      {
        question: "Can you work with our existing developers?",
        answer:
          "Yes, and it often works best that way. We can take the security fixes off their plate entirely, or pair with them so the knowledge stays in your team. Either way the changes go through your normal code review.",
      },
    ],
    relatedService: "security-and-modernization",
    relatedProjects: [],
  },
  {
    slug: "legacy-software-modernization",
    metaTitle: "Legacy Software Modernization | Upgrade or Rebuild End-of-Life Systems",
    metaDescription:
      "Old PHP, .NET, Access, VB6, AngularJS or Xamarin system nobody wants to touch? We upgrade or rebuild it in stages and move you off end-of-life tech.",
    label: "Modernization · Legacy",
    title: "Legacy software modernization",
    accent: "without the big-bang rewrite.",
    headerDescription:
      "The system still runs the business. It also runs on versions that stopped getting security fixes a while ago. We move it onto a modern, supported stack in stages, with your data intact and your team working the whole time.",
    specs: [
      { label: "Approach", value: "In stages" },
      { label: "Your data", value: "Migrated and checked" },
      { label: "Quotes", value: "Fixed price per stage" },
    ],
    intro: [
      "Legacy software modernization means moving an old system onto a supported, maintainable stack, either by upgrading it in place or rebuilding it piece by piece, without losing data or stopping the business. We start by mapping what the system really does, then pick the cheapest safe path: an upgrade where that's enough, a staged rebuild where it isn't.",
      "End-of-life dates are what force the decision. PHP 8.2 stops getting security fixes on 31 December 2026. .NET 8 reached end of support on 10 November 2026, Node.js 20 on 30 April 2026, and Windows Server 2016 follows on 12 January 2027. After those dates every newly found vulnerability in them stays open, and in the AI era new ones are being found faster than ever.",
      "We've rewritten legacy systems and upgraded frameworks on live client apps. Typical starting points: an MS Access or FoxPro database that grew into the company's core system, a PHP or .NET app stuck several versions behind, an AngularJS front end, a desktop tool that should have been a web app years ago, or a Xamarin mobile app whose support ended in May 2024.",
      "Not every old system needs replacing. If it's stable, isolated and does one job well, the cheapest fix might be an upgrade, better backups and a tighter firewall. A full rewrite is the most expensive and riskiest option, so we only recommend it when an upgrade can't get you to a supported version, and we'll show you the reasoning.",
    ],
    whyTitle: "How we modernize without breaking things",
    whyPoints: [
      {
        title: "Map it first",
        description:
          "We document what the system actually does, including the reports and odd rules nobody wrote down, before a single line changes.",
      },
      {
        title: "Upgrade where you can",
        description:
          "PHP, Laravel, .NET, Node.js, Angular, Flutter and React Native version upgrades, done in steps with tests at each one.",
      },
      {
        title: "Rebuild in stages",
        description:
          "When a rewrite is right, we replace one part at a time alongside the old system, so there's never a scary switch-over weekend.",
      },
      {
        title: "Your data, checked",
        description:
          "Migrations with record counts and spot checks against the old system, so the numbers match before anyone relies on the new one.",
      },
      {
        title: "Desktop to web, Xamarin to Flutter",
        description:
          "Old desktop tools become web apps your team can use anywhere. Xamarin apps move to Flutter, one codebase for iOS and Android.",
      },
      {
        title: "Built to stay current",
        description:
          "Modern, widely used tech, documented, with the code in your accounts. The point is to never be stuck like this again.",
      },
    ],
    quoteNote:
      "We map the system first, then quote each stage as a fixed price, with a proposal within 1-2 days of the mapping.",
    faqs: [
      {
        question: "What is legacy software modernization?",
        answer:
          "Moving software that runs on outdated or unsupported technology onto a current, maintainable stack. It can mean upgrading the same system to a supported version, rebuilding it on new technology, or a mix of both, done in stages so the business keeps running throughout.",
      },
      {
        question: "Should we upgrade or rewrite our legacy system?",
        answer:
          "Upgrade if a supported version of your current framework exists and the code is in reasonable shape. That's usually cheaper and less risky. Rewrite when the technology is dead (VB6, AngularJS, Xamarin), when the data model no longer fits the business, or when every change breaks something else. We map the system first and give you the reasoning either way.",
      },
      {
        question: "What happens when PHP 8.2 reaches end of life?",
        answer:
          "On 31 December 2026 PHP 8.2 stops receiving security fixes from the PHP project. Your site keeps running, but any vulnerability found after that date stays unpatched. Move to PHP 8.4 or newer: 8.4 gets security fixes until the end of 2028, 8.5 until the end of 2029, and 8.6 (released in November 2026) until the end of 2030. The jump from 8.2 is usually manageable, but test it: deprecated features and old plugins are where upgrades break.",
      },
      {
        question: "Can you migrate an MS Access or VB6 application to the web?",
        answer:
          "Yes. We map the forms, reports and business rules, move the data into a proper database, and rebuild the screens as a web app your team can use from anywhere, often with the reports people were exporting to Excel built in. We run old and new side by side until the numbers match.",
      },
      {
        question: "How do you modernize a legacy system without downtime?",
        answer:
          "In stages. The new system takes over one area at a time while the old one keeps running, data stays in sync during the overlap, and each switch-over happens only after the new part has been checked against the old one. There's no single big launch where everything changes at once.",
      },
      {
        question: "Can you move our Xamarin app to Flutter?",
        answer:
          "Yes. Microsoft ended support for Xamarin in May 2024, so Xamarin apps no longer get updates while app store requirements keep moving. We rebuild the app in Flutter, one codebase for iOS and Android, and keep your existing backend wherever possible so the change is invisible to the server side.",
      },
      {
        question: "How long does legacy modernization take?",
        answer:
          "Each stage typically ships in 2-4 weeks, and larger stages in 3-6 weeks. A big system is modernized as a series of stages, each one useful on its own, rather than one long project with a single risky launch at the end.",
      },
    ],
    relatedService: "security-and-modernization",
    relatedProjects: [],
  },
  {
    slug: "ai-agent-security",
    metaTitle: "AI Agent Security | Secure AI Chatbots & Agents Against Prompt Injection",
    metaDescription:
      "AI chatbots and agents that can read your data or take actions need limits. We add least-privilege access, human approval, prompt injection checks and logging.",
    label: "Security · AI agents",
    title: "AI agent security",
    accent: "before your agent goes off-script.",
    headerDescription:
      "Chatbots and AI agents that can read company data, send emails or call your APIs. We limit what they can reach, test how they handle hostile input, and put a human in the loop where it matters.",
    specs: [
      { label: "Covers", value: "Chatbots · Agents · MCP" },
      { label: "First step", value: "Written review" },
      { label: "Fixes", value: "Fixed price" },
    ],
    intro: [
      "AI agent security means limiting what an AI system can see and do, so a cleverly worded message can't turn it against you. The main risks are prompt injection (hidden instructions in emails, documents, web pages or tickets the agent reads), agents holding far more access than their job needs, and sensitive data leaking out through answers. We fix all three in the design, not with a sterner prompt.",
      "This stopped being theoretical a while ago. A flaw in Kong's Konnect MCP server, published as CVE-2026-13341 in July 2026, showed how untrusted data an AI assistant read could carry instructions that made it send unintended API requests and expose credentials. IBM's 2026 breach study found that 92% of organizations reporting an AI-related breach lacked proper AI access controls.",
      "The fix is rarely a better system prompt. It's ordinary engineering applied to a new kind of user: give the agent only the tools and data its job needs, treat everything it reads as untrusted, make a person approve anything that moves money, deletes data or contacts customers, and log what it did so you can check.",
      "We've built AI features into client apps and put guardrails on chatbots and agents, so we know where they tend to overreach. If your AI feature only answers questions from public documentation, you need very little of this. If it can read customer records or act on someone's behalf, you need all of it.",
    ],
    whyTitle: "What we put in place",
    whyPoints: [
      {
        title: "Least access",
        description:
          "The agent gets its own credentials with only the permissions its job needs. Never your admin key, never the database service role.",
      },
      {
        title: "Untrusted input, treated as such",
        description:
          "Emails, files, web pages and tickets the agent reads can carry instructions. We separate data from commands and limit what reading something can trigger.",
      },
      {
        title: "A human for risky actions",
        description:
          "Payments, deletions, messages to customers and permission changes wait for a person to approve them.",
      },
      {
        title: "No data leaking out",
        description:
          "One customer's chat session can't surface another customer's data, and secrets never enter the model's context in the first place.",
      },
      {
        title: "MCP and tool connections",
        description:
          "Every MCP server and tool reviewed for what it can reach, with tokens scoped down and unused tools removed.",
      },
      {
        title: "Logs you can read",
        description:
          "Every tool call and action recorded, so when something odd happens you can see exactly what the agent did and why.",
      },
    ],
    quoteNote:
      "Written review of your AI feature first, then a fixed-price proposal within 1-2 days. We only test AI systems you own or are authorized to change.",
    faqs: [
      {
        question: "What is AI agent security?",
        answer:
          "The practice of limiting what AI chatbots and agents can access and do, and how they respond to hostile input. It covers the permissions an agent holds, how it treats content it reads, which actions need human approval, how data is kept from leaking between users, and logging of everything the agent does.",
      },
      {
        question: "What is prompt injection and how do you prevent it?",
        answer:
          "Prompt injection is when text the AI reads, such as an email, document, web page or support ticket, contains instructions that the model follows as if they came from you. You can't fully prevent a model from being influenced, so you design around it: limit what the agent can access, require approval for risky actions, keep secrets out of its context, and filter what reading untrusted content is allowed to trigger.",
      },
      {
        question: "Can our customer support chatbot leak data?",
        answer:
          "If it can read customer data, yes, unless it's built so each conversation can only reach the data of the person in it. The common failures are a chatbot querying the database with broad credentials, or documents with private information indexed for everyone. We check both, and test it by trying to get it to reveal what it shouldn't.",
      },
      {
        question: "Is it safe to connect an AI agent to our tools with MCP?",
        answer:
          "It can be, with care. Each MCP server gives the agent new abilities, and anything the agent reads can try to misuse them. Use scoped tokens rather than admin keys, connect only the tools the job needs, keep servers updated (several MCP servers have had security fixes in 2026), and require approval for actions that change data or reach outside your company.",
      },
      {
        question: "Do you test AI chatbots for prompt injection?",
        answer:
          "Yes, on systems you own or are authorized to change. We try known patterns: hidden instructions in documents, emails and web pages, attempts to reveal the system prompt or other users' data, and attempts to trigger tools it shouldn't use. Then we fix the design so the successful ones stop working.",
      },
      {
        question: "Does the EU AI Act apply to our chatbot?",
        answer:
          "Possibly, in a light way. Chatbots generally carry transparency duties, such as telling people they're talking to an AI. The heavier high-risk obligations apply to specific uses like hiring or credit decisions, and the EU's Digital Omnibus pushed those deadlines back to December 2027 and August 2028. Confirm your case with a lawyer. We handle the technical side.",
      },
      {
        question: "Should an AI agent be allowed to send emails or make payments?",
        answer:
          "It can prepare them. Sending money, emailing customers or deleting data should wait for a person to approve, at least until you've watched how the agent behaves for a good while. Approval steps are cheap to build, and much cheaper than an apology.",
      },
    ],
    relatedService: "security-and-modernization",
    relatedProjects: [],
  },
  {
    slug: "app-maintenance",
    metaTitle: "App Maintenance Services | Security Patches, Updates & Store Deadlines",
    metaDescription:
      "Monthly maintenance for web and mobile apps: dependency and security patches, App Store and Google Play deadlines, monitoring and backup restore tests.",
    label: "Maintenance · Monthly",
    title: "App maintenance",
    accent: "so nothing quietly expires.",
    headerDescription:
      "Packages go out of date, app stores change their rules every year, and new vulnerabilities land weekly. We keep your web and mobile apps patched, publishable and backed up, every month, without you having to remember.",
    specs: [
      { label: "Rhythm", value: "Monthly" },
      { label: "Covers", value: "Web · iOS · Android" },
      { label: "Includes", value: "Patches · Store deadlines" },
    ],
    intro: [
      "App maintenance services keep a live app safe and publishable: security patches and dependency updates, app store requirement changes, monitoring, backup restore tests and small fixes. Software nobody touches doesn't stay the same. It gets older, and older software is where attackers and app store rejections both find you.",
      "The deadlines are real and they move every year. Since 28 April 2026, apps uploaded to App Store Connect must be built with Xcode 26 and the iOS 26 SDK. Since 31 August 2026, new apps and updates on Google Play must target Android 16 (API level 36), and existing apps that fall too far behind stop being offered to new users on newer Android versions. Miss one and your next urgent bug fix can't ship.",
      "Dependencies are the other half. Through 2026, a run of self-spreading npm attacks, from Shai-Hulud's third wave to the ChainDrop worm in August, published poisoned versions of popular packages and stole developer tokens. Keeping packages current matters, and so does updating carefully: installing the newest version the minute it appears is how some teams got hit.",
      "We've upgraded frameworks and SDKs on live client apps, so we know the difference between a five-minute version bump and the upgrade that breaks login on older Android phones. If your app is small and rarely changes, a quarterly check might be enough, and we'll say so. If it handles payments or personal data, monthly is the sensible minimum.",
    ],
    whyTitle: "What a month of maintenance covers",
    whyPoints: [
      {
        title: "Security patches",
        description:
          "Framework, package and SDK updates applied, tested and released, with critical fixes handled outside the monthly cycle.",
      },
      {
        title: "Store deadlines",
        description:
          "Apple SDK and Google Play target API changes handled before they block your next release.",
      },
      {
        title: "Supply chain checks",
        description:
          "New dependencies and updates reviewed before they land, lockfiles kept, publishing tokens locked down.",
      },
      {
        title: "Monitoring",
        description:
          "Errors, uptime and unusual activity watched, so you hear about problems from us instead of your customers.",
      },
      {
        title: "Backups that restore",
        description:
          "We test-restore your backups on a schedule. A backup that's never been restored is a hope, not a backup.",
      },
      {
        title: "Small fixes and changes",
        description:
          "Minor bugs, copy changes and small improvements included, so the app keeps getting better instead of just older.",
      },
    ],
    quoteNote:
      "A fixed monthly plan, scoped to your app after a short review. Proposal within 1-2 days.",
    faqs: [
      {
        question: "What do app maintenance services include?",
        answer:
          "Security patches and dependency updates, changes required by Apple and Google, monitoring for errors and downtime, regular backup restore tests, and small fixes and improvements. For mobile apps it also means rebuilding with current tools when the stores change their requirements, so updates can still ship.",
      },
      {
        question: "Why does my app need maintenance if nothing is broken?",
        answer:
          "Because the world around it keeps changing. New vulnerabilities are found in the packages it uses, operating systems update, app stores raise their minimum requirements every year, and the libraries it depends on stop being supported. An app that isn't maintained doesn't break all at once. It becomes impossible to update quickly on the day you need to.",
      },
      {
        question: "What happens if my app misses the Google Play target API deadline?",
        answer:
          "Since 31 August 2026, new apps and app updates must target Android 16 (API level 36), so you can't publish a fix until the app is upgraded. Existing apps below the minimum level stop being offered to new users on newer Android versions. Google announces each year's deadline well in advance, and maintenance means meeting it early instead of the night before.",
      },
      {
        question: "Do I need to rebuild my iOS app for the new Xcode requirement?",
        answer:
          "You need to build it with Xcode 26 and the iOS 26 SDK before you can upload an update, which has applied since 28 April 2026. For a maintained app that's routine. For an app nobody has touched in a couple of years, the build tools, packages and Flutter or React Native version may all need updating first, which is exactly the work maintenance spreads out over time.",
      },
      {
        question: "How much does app maintenance cost?",
        answer:
          "It depends on the size of the app, how many platforms it runs on and how often it changes, so we quote a fixed monthly plan after a short review rather than publish a figure. Small, stable apps need far less than a busy app handling payments, and the plan reflects that.",
      },
      {
        question: "Can you maintain an app another developer built?",
        answer:
          "Yes. We start with a review so we know what we're taking on: the stack, how far behind it is, how it's deployed and whether the backups work. Anything urgent gets fixed first, then the app moves onto a normal monthly rhythm.",
      },
      {
        question: "Do you maintain websites and web apps too?",
        answer:
          "Yes. Web apps get the same treatment: framework and package updates, hosting and certificate checks, monitoring, backup restore tests and small fixes. Next.js, React, Node.js and PHP sites are all covered.",
      },
    ],
    relatedService: "security-and-modernization",
    relatedProjects: [],
  },
  {
    slug: "mobile-app-security",
    metaTitle: "Mobile App Security Audit | Flutter, FlutterFlow & Firebase App Security",
    metaDescription:
      "Security review and fixes for iOS and Android apps: Firebase and Supabase rules, API keys inside the app, secure storage and backend checks. Flutter specialists.",
    label: "Security · Mobile",
    title: "Mobile app security",
    accent: "for Flutter and FlutterFlow apps.",
    headerDescription:
      "Anyone can download your app and take it apart. We review what they'd find (keys, endpoints, open database rules) and fix it in your existing Flutter, FlutterFlow or native project.",
    specs: [
      { label: "Platforms", value: "iOS · Android" },
      { label: "Specialty", value: "Flutter · FlutterFlow" },
      { label: "Backends", value: "Firebase · Supabase" },
    ],
    intro: [
      "A mobile app security audit checks what an attacker gets by downloading your app: secrets and API keys inside the app bundle, the backend endpoints it calls, the database rules that decide who can read what, and how the app stores tokens and personal data on the phone. Most serious mobile problems turn out to be backend problems that the app makes easy to find.",
      "That's the part people miss. An app on the store is a file anyone can download and unpack, and the tools to pull strings and endpoints out of it are free. If a Firebase or Supabase rule lets any signed-in user read every record, the app has just handed out the address. Obfuscation slows people down. Correct backend rules stop them.",
      "We build Flutter and FlutterFlow apps for a living, our founder is a certified FlutterFlow expert, and we've fixed open Firebase and Supabase rules and leaked keys on client apps. We know where FlutterFlow projects tend to hide secrets, which custom code skips the rules you set visually, and what has to change before a store reviewer or a curious user finds it.",
      "Not every app needs certificate pinning, jailbreak detection and heavy obfuscation. Those matter for banking, health and apps that move money. For most apps, correct backend rules, keys kept off the device and secure token storage do far more. We'll tell you which tier your app is in before recommending anything.",
    ],
    whyTitle: "What we check and fix",
    whyPoints: [
      {
        title: "Keys inside the app",
        description:
          "API keys and secrets bundled into the build. We move what must stay secret to a server and restrict the keys that have to ship.",
      },
      {
        title: "Firebase and Supabase rules",
        description:
          "Firestore, Storage and Realtime Database rules, and Supabase Row Level Security, tested as a stranger and as the wrong user.",
      },
      {
        title: "Backend endpoints",
        description:
          "Cloud Functions and APIs the app calls, checked for missing permission checks and abuse limits.",
      },
      {
        title: "Data on the device",
        description:
          "Tokens and personal data kept in secure storage rather than plain preferences, and logs that don't leak them.",
      },
      {
        title: "FlutterFlow specifics",
        description:
          "Custom code, API calls and backend queries configured in FlutterFlow, reviewed for what they expose.",
      },
      {
        title: "Hardening when it's needed",
        description:
          "Certificate pinning, obfuscation and root or jailbreak checks, for apps where the stakes justify them.",
      },
    ],
    quoteNote:
      "Written review first, then a fixed-price proposal for the fixes within 1-2 days. We only review apps you own or are authorized to change.",
    faqs: [
      {
        question: "What does a mobile app security audit include?",
        answer:
          "A review of the app bundle for secrets and keys, the backend it talks to (APIs, Cloud Functions, Firebase or Supabase rules), how it stores tokens and personal data on the device, its login and session handling, and its third-party packages. You get findings ranked by risk with a fix for each, then a fixed-price proposal if you want us to fix them.",
      },
      {
        question: "Is it safe to put API keys in a Flutter app?",
        answer:
          "Only keys designed to be public, like Firebase's client configuration, and even those need proper rules behind them. Anything that grants real access, such as a payment secret, an OpenAI key or a Supabase service role (secret) key, must stay on a server. Treat everything shipped in the app as public, because in practice it is.",
      },
      {
        question: "How do I secure Firebase security rules for my app?",
        answer:
          "Start from deny-all, then allow each collection only for the users who should have it, usually by matching the signed-in user's ID to the document's owner. Never leave test-mode rules in production. Test with the Firebase emulator or the Rules Playground, as an anonymous visitor and as a different signed-in user, before you publish.",
      },
      {
        question: "Is FlutterFlow secure?",
        answer:
          "FlutterFlow produces normal Flutter apps, so the app is as secure as its backend rules and the way the project is configured. The usual weak spots are database rules left too open, API calls made straight from the app with secret keys, and custom code that skips the checks set in the visual builder. All of them can be fixed inside your existing project.",
      },
      {
        question: "Does my app need certificate pinning or obfuscation?",
        answer:
          "Apps handling money, health data or high-value accounts usually benefit from pinning, obfuscation and root or jailbreak checks. For most other apps they add maintenance cost for little gain, and the real protection comes from backend rules and keeping secrets off the device. We'll recommend based on what your app actually handles.",
      },
      {
        question: "Can you review an app built by another developer or agency?",
        answer:
          "Yes. Most of our security reviews are on apps we didn't build. You share access to the project and backend, we review it, and fixes happen inside your existing codebase and accounts.",
      },
      {
        question: "Do you follow OWASP MASVS?",
        answer:
          "We use the OWASP Mobile Application Security Verification Standard (MASVS) as the checklist for what to examine, scaled to your app's risk. It's also a useful shared language if you later need a formal test from a certified firm.",
      },
    ],
    relatedService: "security-and-modernization",
    relatedProjects: [],
  },
  {
    slug: "deepfake-fraud-prevention",
    metaTitle: "Deepfake Fraud Prevention | Payment Approval Controls Built Into Your Tools",
    metaDescription:
      "Deepfake calls and fake invoices work when one person can move money alone. We build verification and dual-approval steps into the tools your team uses.",
    label: "Fraud · Payments",
    title: "Deepfake fraud prevention",
    accent: "built into how you pay.",
    headerDescription:
      "A cloned voice or a fake video call only works if one person can send the money. We build the checks that stop that: second approvals, call-backs to known numbers and verified bank-detail changes, inside the systems you already use.",
    specs: [
      { label: "Stops", value: "CEO fraud · Fake invoices" },
      { label: "Built into", value: "Your ERP, CRM or portal" },
      { label: "Quotes", value: "Fixed price" },
    ],
    intro: [
      "Deepfake fraud prevention works best as a process the software enforces, not as detection. Cloned voices and fake video calls keep getting harder to spot, so we don't rely on spotting them. We build controls that make a convincing fake useless: payments over a limit need a second approver, new or changed bank details get verified through a known contact, and urgent requests from \"the CEO\" go through the same steps as everything else.",
      "The money involved has grown fast. Figures reported in Fortune in March 2026 put deepfake fraud at $1.1 billion drained from US corporate accounts in 2025, triple the year before. IBM's 2026 breach study named deepfake impersonation as one of the main ways attackers used AI. And in BCG's December 2025 survey of 500 senior leaders, AI-enabled financial fraud was the AI threat named most often, by 43%.",
      "Most companies already have a rule like \"always call back before changing bank details\". The trouble is that it lives in an email from 2022 and gets skipped under pressure, and pressure is exactly what fraudsters create. When the rule is built into the system, the payment simply can't go out until the second approval and the verification are recorded.",
      "We don't sell deepfake detection software. Detection is an arms race, and a good fake only has to win once. If you need detection on your call center, buy it from a specialist. What we build is the plain layer underneath that still works when detection fails, added to your ERP, accounting workflow, CRM or portal where it allows, or as a small approval tool alongside it.",
    ],
    whyTitle: "Controls we build into your systems",
    whyPoints: [
      {
        title: "Second approval over a limit",
        description:
          "Payments above a threshold you set need a different person to approve. No exceptions for urgency or seniority.",
      },
      {
        title: "Verified bank-detail changes",
        description:
          "New or changed supplier bank details are frozen until someone confirms them through a contact already on file, never one from the request.",
      },
      {
        title: "Call-backs to known numbers",
        description:
          "The system shows the verified number to call and records that the call happened. The number in the email doesn't count.",
      },
      {
        title: "Verification phrases",
        description:
          "A shared check for high-value requests made by phone or video, so a cloned voice can't simply answer it.",
      },
      {
        title: "Payroll change checks",
        description:
          "Employee bank-detail changes confirmed with the employee before the next payroll run.",
      },
      {
        title: "An audit trail",
        description:
          "Who requested, who approved and how it was verified, recorded for every payment. Useful for your auditor and your insurer.",
      },
    ],
    quoteNote:
      "We map how money leaves your business today, then quote the controls as a fixed price, with a proposal within 1-2 days.",
    faqs: [
      {
        question: "How can a business prevent deepfake fraud?",
        answer:
          "Make sure no single person can move money on the strength of a call, video or email alone. Require a second approver above a set amount, verify any new or changed bank details through a contact already on file, call back on known numbers rather than ones supplied in the request, and treat urgency as a warning sign. Building those rules into your payment systems means they can't be skipped under pressure.",
      },
      {
        question: "What is CEO fraud and how do you stop it?",
        answer:
          "CEO fraud is when a criminal impersonates a senior executive, by email, a cloned voice or a deepfake video call, to get an employee to send money or data urgently and quietly. You stop it with process: every payment request, whoever it appears to come from, goes through the same approval and verification steps, and staff are told plainly that they'll never be blamed for checking.",
      },
      {
        question: "How do I stop vendor bank detail change fraud?",
        answer:
          "Never accept a bank-detail change from the request itself. Freeze payments to the new details until someone confirms the change by phone on a number already in your records, ideally with a second person approving the update. Flag any change followed quickly by a large payment. Software can enforce all of this so a busy accounts team doesn't have to remember it.",
      },
      {
        question: "Can deepfake voice calls be detected?",
        answer:
          "Sometimes, with specialist tools, but detection is in a race with the fakes and a good fake only needs to work once. Don't make it your only defense. A rule that payments over a limit need a second approver and a call-back to a known number stops the fraud whether or not anyone spots the fake.",
      },
      {
        question: "Can you add payment approvals to our existing accounting or ERP system?",
        answer:
          "Often, yes. Many systems support approval workflows that can be configured or extended. Where yours doesn't, we build a small approval and verification tool that sits in front of payments and records every step. We check which applies before quoting.",
      },
      {
        question: "Will these controls slow down our payments?",
        answer:
          "Only the ones that should be slow. Routine, lower-value payments to verified suppliers go straight through. The checks start above your limits or when bank details change, which is exactly where fraud happens.",
      },
      {
        question: "Is deepfake fraud prevention only for large companies?",
        answer:
          "No. Smaller businesses are often easier targets, because one person handles payments and there's no second approver to ask. The controls scale down well: a two-person rule above a limit and a verified-contacts list cover most of the risk.",
      },
    ],
    relatedService: "security-and-modernization",
    relatedProjects: [],
  },
  {
    slug: "cyber-resilience-act-compliance",
    metaTitle: "Cyber Resilience Act Compliance | CRA Readiness for App & Software Makers",
    metaDescription:
      "Selling apps or software in the EU? CRA reporting started on 11 September 2026. We build the technical side: SBOMs, vulnerability handling, updates and reporting.",
    label: "Compliance · EU CRA",
    title: "Cyber Resilience Act readiness",
    accent: "for app and software makers.",
    headerDescription:
      "If you sell an app, software or a connected product in the EU, the Cyber Resilience Act now applies in stages. We set up the engineering that compliance depends on, in plain English, alongside your lawyer.",
    specs: [
      { label: "Reporting", value: "Since 11 Sep 2026" },
      { label: "Full duties", value: "From 11 Dec 2027" },
      { label: "Our part", value: "The technical side" },
    ],
    intro: [
      "The EU Cyber Resilience Act (CRA) sets security rules for products with digital elements sold in the EU, which covers most software and apps sold commercially. Since 11 September 2026, manufacturers must report actively exploited vulnerabilities and severe incidents through ENISA's single reporting platform. From 11 December 2027 the full requirements apply, including secure design, vulnerability handling, security updates and technical documentation.",
      "In practice you need to know what's inside your software (a software bill of materials), give people a way to report vulnerabilities to you, ship security updates through the product's support period, and be able to file an early warning within 24 hours of learning that a vulnerability in your product is being actively exploited. Fines for breaching the core and reporting duties can reach €15 million or 2.5% of worldwide annual turnover.",
      "We're engineers, not lawyers. Your legal adviser decides how the CRA applies to your product and what its support period should be. We build the technical side: SBOMs generated in your build pipeline, a vulnerability disclosure policy and security.txt, an intake and triage process, a tested way to ship security fixes quickly, and a reporting runbook so the 24-hour clock doesn't start a panic.",
      "If you only run a website or a SaaS product delivered entirely online, the CRA may not apply to you at all, though other rules such as NIS2 might. Check scope before spending money. If you ship a mobile app, desktop software or a connected device to EU customers, it's worth sorting before December 2027, and the reporting part already applies.",
    ],
    whyTitle: "The technical side we set up",
    whyPoints: [
      {
        title: "SBOM in your pipeline",
        description:
          "A software bill of materials generated on every build, so you know which components ship in each version.",
      },
      {
        title: "Vulnerability intake",
        description:
          "A disclosure policy, a security.txt file and a monitored channel, so reports reach someone who acts on them.",
      },
      {
        title: "Triage and fixes",
        description:
          "A simple process to assess each report, fix what matters and track it through to release.",
      },
      {
        title: "Fast security updates",
        description:
          "A release path that can ship a security fix quickly, separate from feature releases where possible.",
      },
      {
        title: "Reporting runbook",
        description:
          "Who decides, what to file and when, for the 24-hour, 72-hour and final reports, rehearsed before it's real.",
      },
      {
        title: "Records an assessor will ask for",
        description:
          "Technical documentation kept current as part of normal work, not assembled in a panic the week before.",
      },
    ],
    quoteNote:
      "We review your product and pipeline, then quote the setup as a fixed price, with a proposal within 1-2 days. Legal scope questions stay with your lawyer.",
    faqs: [
      {
        question: "What is the EU Cyber Resilience Act?",
        answer:
          "An EU regulation, Regulation (EU) 2024/2847, that sets cybersecurity requirements for products with digital elements, hardware and software, placed on the EU market. Manufacturers must design products securely, handle vulnerabilities, provide security updates for a support period, document all of it, and report actively exploited vulnerabilities and severe incidents.",
      },
      {
        question: "Does the Cyber Resilience Act apply to mobile apps?",
        answer:
          "Generally yes, when the app is made available in the EU as part of a commercial activity. Free, non-commercial open source is treated differently, and software delivered purely as an online service is mostly outside its scope. The exact answer depends on your product, so confirm it with a lawyer. The technical groundwork is similar either way.",
      },
      {
        question: "When do the Cyber Resilience Act requirements start?",
        answer:
          "In two stages. Reporting of actively exploited vulnerabilities and severe incidents has applied since 11 September 2026. The main obligations, covering security requirements, vulnerability handling, documentation and conformity assessment, apply from 11 December 2027.",
      },
      {
        question: "What are the CRA reporting deadlines?",
        answer:
          "For an actively exploited vulnerability: an early warning within 24 hours of becoming aware of it, a fuller notification within 72 hours, and a final report within 14 days of a fix being available. Severe incidents follow the same 24-hour and 72-hour steps, with a final report within a month of the 72-hour notification. Reports go through ENISA's single reporting platform.",
      },
      {
        question: "What is an SBOM and do I need one for the CRA?",
        answer:
          "A software bill of materials lists the components and versions inside your software. The CRA expects manufacturers to identify and document the components in their products, and an SBOM generated automatically in your build pipeline is the practical way to do it and keep it accurate for every release.",
      },
      {
        question: "What are the penalties under the Cyber Resilience Act?",
        answer:
          "For the core security requirements and the vulnerability handling and reporting duties, fines can reach €15 million or 2.5% of worldwide annual turnover, whichever is higher. Lower tiers apply to other breaches, and market authorities can require non-compliant products to be withdrawn.",
      },
      {
        question: "Can you help us comply with the Cyber Resilience Act?",
        answer:
          "With the technical side, yes: SBOMs, vulnerability intake and triage, a fast security update process, a reporting runbook and the engineering records behind them. We don't give legal advice or carry out conformity assessments. We work alongside your lawyer or notified body, and build what they say the product needs.",
      },
    ],
    relatedService: "security-and-modernization",
    relatedProjects: [],
  },
];

export function getSeoPage(slug: string) {
  return seoPages.find((p) => p.slug === slug);
}
