"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Remembers, for this browser tab only (sessionStorage), where a visitor came
// from and which pages they read, so a contact-form enquiry can say which
// content actually brought the lead. Nothing leaves the browser until the
// visitor submits the form themselves.
const LANDING = "gy_landing";
const REFERRER = "gy_referrer";
const PATH = "gy_path";
const MAX_PAGES = 8;

export type LeadSource = { landing: string; referrer: string; pages: string };

export function LeadSourceTracker() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      const store = window.sessionStorage;
      if (!store.getItem(LANDING)) {
        store.setItem(LANDING, pathname);
        // External referrer only (e.g. google.com); internal ones add nothing.
        const ref = document.referrer;
        const external = ref && !ref.startsWith(window.location.origin);
        store.setItem(REFERRER, external ? ref : "direct");
      }
      const pages: string[] = JSON.parse(store.getItem(PATH) || "[]");
      if (pages[pages.length - 1] !== pathname) pages.push(pathname);
      store.setItem(PATH, JSON.stringify(pages.slice(-MAX_PAGES)));
    } catch {
      // Storage blocked (private mode etc.): tracking is optional.
    }
  }, [pathname]);

  return null;
}

export function readLeadSource(): LeadSource {
  try {
    const store = window.sessionStorage;
    const pages: string[] = JSON.parse(store.getItem(PATH) || "[]");
    return {
      landing: store.getItem(LANDING) || "",
      referrer: store.getItem(REFERRER) || "",
      pages: pages.join(" > "),
    };
  } catch {
    return { landing: "", referrer: "", pages: "" };
  }
}
