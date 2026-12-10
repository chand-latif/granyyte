export const site = {
  name: "Granyyte",
  legalName: "Granyyte",
  // ⚠️ Keep the www — the host serves www.granyyte.com (non-www 308-redirects to it).
  // Every canonical, sitemap URL, and schema @id derives from this value.
  url: "https://www.granyyte.com",
  tagline: "We build software that ships.",
  description:
    "Granyyte is a software development agency founded by Chand Latif in Sialkot, Pakistan. We build affordable, high-quality mobile apps, web platforms, and custom software for clients worldwide, and we handle the whole journey from concept to launch.",
  founder: {
    name: "Chand Latif",
    /** Display string for the UI. */
    role: "Founder · Senior Software Engineer",
    /** Same two titles as discrete values — schema.org jobTitle accepts an array. */
    jobTitles: ["Founder", "Senior Software Engineer"],
    linkedin: "https://www.linkedin.com/in/chand-latif",
    certification: "Certified FlutterFlow Expert",
    certificationUrl:
      "https://university.flutterflow.io/share/gamification/badges/external/7c115f5d-5aa5-425d-bda2-bab2cc91665f?lang=en",
  },
  contact: {
    email: "chandlatif@granyyte.com", // company address (Cloudflare routing → forwards to the Gmail below)
    emailDirect: "chandlatif.dev@gmail.com", // direct line to the founder
    phone: "+92 318 728 9616",
    phoneHref: "tel:+923187289616",
    whatsapp: "https://wa.me/923187289616",
    calendly: "https://calendly.com/chandlatif-dev/30min", // free 30-min consultation booking
    location: "Sialkot, Pakistan",
    // Must match the Google Business Profile exactly (NAP consistency for the map pack).
    address: {
      street: "Plaza opposite HBL Bank, Khadim Ali Road, Aalam Chowk",
      locality: "Sialkot",
      region: "Punjab",
      postalCode: "51310",
      country: "PK",
    },
    hours: "Open 24 hours",
    // Google Business Profile share link (Chand, 2026-11-20). Used for directions, hasMap and sameAs.
    mapsUrl: "https://share.google/i7znUvexo2CUgFCQK",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/chand-latif",
    facebook: "https://www.facebook.com/chand.latif.1238/", // used in schema sameAs
    // TODO: add GitHub / X / Upwork profiles when provided
  },
  // Search-engine verification tokens. Paste the value only (not the full meta tag).
  verification: {
    google: "", // TODO: google-site-verification token from Google Search Console
  },
  // Topics the brand is an authority on — feeds Organization "knowsAbout" (entity SEO).
  knowsAbout: [
    "Mobile App Development",
    "Web Development",
    "Custom Software Development",
    "CRM Development",
    "Flutter",
    "FlutterFlow",
    "iOS App Development",
    "Android App Development",
    "SaaS Development",
    "App Development in Pakistan",
    "Affordable App Development",
    "Surveyor Job Management Software",
    "Software Development in Sialkot",
    "Inventory Management Systems",
    "Surgical Instrument Manufacturing Software",
    "Export Documentation Automation",
    "AI Automation for Exporters",
    "School Management Systems",
    "Import Export Website Development",
    // Security & modernization line (2026-12-10)
    "Application Security",
    "Vibe-Coded App Security",
    "Supabase Row Level Security",
    "Firebase Security Rules",
    "Vulnerability Remediation",
    "Legacy Software Modernization",
    "AI Agent Security",
    "Prompt Injection Prevention",
    "App Maintenance",
    "Mobile App Security",
    "Payment Fraud Prevention",
    "Cyber Resilience Act Readiness",
  ],
  // TODO: replace with real numbers from Chand
  stats: [
    { value: "25+", label: "Projects shipped" },
    { value: "4+", label: "Years building" },
    { value: "15+", label: "Happy clients" },
    { value: "3", label: "Continents served" },
  ],
  techStack: [
    "Flutter",
    "FlutterFlow",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Dart",
    "Firebase",
    "Supabase",
    "PostgreSQL",
    "REST APIs",
    "iOS",
    "Android",
  ],
} as const;

export type Site = typeof site;
