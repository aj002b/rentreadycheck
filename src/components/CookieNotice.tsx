"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { analyticsPreferencesEvent, useAnalyticsConsent } from "@/lib/analyticsConsent";
import { setGoogleAnalyticsConsent } from "@/lib/googleAnalytics";

export function AnalyticsSettingsButton() {
  return (
    <button type="button" className="app-footer__link"
      onClick={() => window.dispatchEvent(new Event(analyticsPreferencesEvent))}>
      Privacy settings
    </button>
  );
}

export function CookieNotice() {
  const consent = useAnalyticsConsent();
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const open = () => setOpened(true);
    window.addEventListener(analyticsPreferencesEvent, open);
    return () => window.removeEventListener(analyticsPreferencesEvent, open);
  }, []);

  function choose(choice: "granted" | "denied") {
    setGoogleAnalyticsConsent(choice);
    setOpened(false);
  }

  if (consent !== null && !opened) return null;

  return (
    <section
      aria-label="Analytics preferences"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-md sm:px-0 sm:pb-0"
    >
      <div className="flex flex-col gap-3 rounded-xl border border-rule bg-surface p-4 shadow-card">
        <div>
          <p className="text-sm font-bold text-ink">Privacy &amp; analytics</p>
          <p className="mt-1 text-xs leading-5 text-ink-2">
            Your calculator amounts stay in your browser. Allow optional Google Analytics cookies to help us improve tools?{" "}
            <Link href="/privacy-policy/" className="text-link">Privacy Policy</Link>.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => choose("denied")} className="btn-secondary min-h-[40px] px-3 py-2 text-xs">No thanks</button>
          <button type="button" onClick={() => choose("granted")} className="btn-primary min-h-[40px] px-3 py-2 text-xs">Allow analytics</button>
        </div>
      </div>
    </section>
  );
}
