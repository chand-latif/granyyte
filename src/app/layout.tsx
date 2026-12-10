import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/ui/json-ld";
import { SmoothScroll } from "@/components/fx/smooth-scroll";
import { Cursor } from "@/components/fx/cursor";
import { Preloader } from "@/components/fx/preloader";
import { AmbientBackground } from "@/components/fx/ambient-background";
import { SideRails } from "@/components/fx/side-rails";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { LeadSourceTracker } from "@/components/layout/lead-source";
import { site } from "@/config/site";
import { postalAddressJsonLd } from "@/lib/schema";
import { services } from "@/content/services";
import { seoPages } from "@/content/seo-pages";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Mobile App, Web & Custom Software Development`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  keywords: [
    "mobile app development",
    "web development",
    "custom software development",
    "Flutter development agency",
    "FlutterFlow experts",
    "software development agency",
    "app development from Pakistan",
    "mobile app development Pakistan",
    "mobile app development agency Pakistan",
    "Flutter mobile app development",
    "FlutterFlow mobile app development",
    "FlutterFlow developer Pakistan",
    "website development from Pakistan",
    "CRM development Pakistan",
    "affordable app development",
    "affordable development services",
    "fixed-price app development",
    "surveyor job management software",
    "internal tools for surveying companies",
    "mobile app development in Sialkot",
    "website developer in Sialkot",
    "software developer in Sialkot",
    "custom software development in Sialkot",
    "inventory management system Sialkot",
    "school management software Sialkot",
    "attendance management system Sialkot",
    "import export website development Sialkot",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: `${site.name} | We build software that ships.`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | We build software that ships.`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: site.verification.google
    ? { google: site.verification.google }
    : undefined,
};

// Only include profiles that are actually filled in (empty strings would be
// invalid sameAs entries).
const sameAs = [site.socials.linkedin, site.socials.facebook, site.contact.mapsUrl].filter(Boolean);

// What we sell, as named services with URLs, so search engines and AI
// assistants can tie each service to the brand. No prices (pricing is
// confidential). Location variants ("… in Pakistan", Sialkot) are the same
// services, so only the core services and the security deep dives are listed.
const offerCatalog = {
  "@type": "OfferCatalog",
  name: "Software development, security and modernization services",
  itemListElement: [
    ...services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        url: `${site.url}/services/${s.slug}`,
        description: s.excerpt,
      },
    })),
    ...seoPages
      .filter((p) => p.relatedService === "security-and-modernization")
      .map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: p.metaTitle.split(" | ")[0],
          url: `${site.url}/${p.slug}`,
          description: p.metaDescription,
        },
      })),
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  description: site.description,
  email: site.contact.email,
  telephone: site.contact.phone,
  foundingDate: "2026",
  logo: {
    "@type": "ImageObject",
    url: `${site.url}/logo.png`,
    width: 512,
    height: 512,
  },
  image: `${site.url}/logo.png`,
  founder: {
    "@type": "Person",
    "@id": `${site.url}/#chand-latif`,
    name: site.founder.name,
    jobTitle: [...site.founder.jobTitles],
    sameAs: site.founder.linkedin,
  },
  address: postalAddressJsonLd,
  areaServed: ["Sialkot", "Pakistan", "Worldwide"],
  knowsAbout: site.knowsAbout,
  hasOfferCatalog: offerCatalog,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.contact.email,
    telephone: site.contact.phone,
    areaServed: "Worldwide",
    availableLanguage: ["English", "Urdu"],
  },
  sameAs,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "en",
  publisher: { "@id": `${site.url}/#organization` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col text-fg" suppressHydrationWarning>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <Preloader />
        <Cursor />
        <AmbientBackground />
        <SideRails />
        <WhatsAppFloat />
        <LeadSourceTracker />
        <div
          className="film-grain pointer-events-none fixed inset-0 z-[150] bg-grain opacity-[0.05] mix-blend-overlay"
          aria-hidden
        />
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
