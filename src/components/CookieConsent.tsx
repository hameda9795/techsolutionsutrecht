"use client";

import { Cookie, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ContactActionTracker from "@/components/ContactActionTracker";

import { adsConsentCookie, syncAdsConsent } from "@/lib/openai-ads";

type ConsentChoice = "granted" | "denied";

const CONSENT_COOKIE = "tsu_cookie_consent";
const CONSENT_MAX_AGE = 60 * 60 * 24 * 180;

function readConsentCookie(name = CONSENT_COOKIE): ConsentChoice | null {
  const value = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${name}=`))
    ?.split("=")[1];

  return value === "granted" || value === "denied" ? value : null;
}

function storeConsentCookie(choice: ConsentChoice, name = CONSENT_COOKIE) {
  const secureAttribute = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${choice}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secureAttribute}`;
}

function clearGoogleAnalyticsCookies() {
  const hostParts = window.location.hostname.split(".");
  const rootDomain =
    hostParts.length > 1 ? `.${hostParts.slice(-2).join(".")}` : undefined;

  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0]?.trim();
    if (!name?.startsWith("_ga")) return;

    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    if (rootDomain) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${rootDomain}; SameSite=Lax`;
    }
  });
}

export default function CookieConsent() {
  const [consent, setConsent] = useState<ConsentChoice | null>(null);
  const [hasLoadedPreference, setHasLoadedPreference] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const [analyticsSelected, setAnalyticsSelected] = useState(false);
  const [adsSelected, setAdsSelected] = useState(false);

  useEffect(() => {
    const savedConsent = readConsentCookie();
    setConsent(savedConsent);
    setAnalyticsSelected(savedConsent === "granted");
    setAdsSelected(readConsentCookie(adsConsentCookie) === "granted");
    syncAdsConsent();
    window.addEventListener("focus", syncAdsConsent);
    setIsPanelOpen(savedConsent === null);
    setHasLoadedPreference(true);
    return () => window.removeEventListener("focus", syncAdsConsent);
  }, []);

  const saveChoice = (choice: ConsentChoice, ads: boolean) => {
    storeConsentCookie(ads ? "granted" : "denied", adsConsentCookie);
    setAnalyticsSelected(choice === "granted");
    setAdsSelected(ads);
    syncAdsConsent();
    storeConsentCookie(choice);
    setConsent(choice);
    setIsPanelOpen(false);

    if (choice === "denied") {
      window.gtag?.("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      clearGoogleAnalyticsCookies();
    }
  };

  if (!hasLoadedPreference) return null;

  return (
    <>
      <GoogleAnalytics enabled={consent === "granted"} />
      {consent === "granted" && <ContactActionTracker />}

      {isPanelOpen ? (
        // Phone: one slim bar at the bottom (text left, two buttons right), so the hero's Offerte button stays in view.
        // From sm up: the larger card as before.
        <section
          aria-labelledby="cookie-consent-title"
          aria-describedby="cookie-consent-description"
          className="fixed inset-x-0 bottom-0 z-50 bg-[var(--color-ink)] px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 text-[var(--color-bg)] shadow-lg sm:inset-x-6 sm:bottom-6 sm:mx-auto sm:max-w-4xl sm:rounded-2xl sm:p-6"
          role="dialog"
        >
          <div className="flex flex-col items-stretch gap-3 sm:flex-col sm:items-stretch sm:gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 max-w-2xl flex-1 items-start gap-4">
              <span
                aria-hidden="true"
                className="mt-0.5 hidden shrink-0 rounded-full bg-[var(--color-primary)] p-2.5 text-white sm:inline-flex"
              >
                <ShieldCheck size={22} strokeWidth={2} />
              </span>
              <div>
                <h2
                  id="cookie-consent-title"
                  className="sr-only text-lg font-bold tracking-tight text-[var(--color-bg)] sm:not-sr-only"
                >
                  Uw privacy, uw keuze
                </h2>
                <p
                  id="cookie-consent-description"
                  className="max-w-[68ch] text-xs leading-4 text-[color:color-mix(in_oklch,var(--color-bg)_78%,transparent)] sm:mt-1.5 sm:text-sm sm:leading-6"
                >
                  Kies welke cookies u toestaat. Bij advertentiemeting kan OpenAI contactgegevens uit het formulier gehasht ontvangen. Lees ons{" "}
                  <Link
                    className="font-semibold text-[var(--color-bg)] underline decoration-[var(--color-primary-light)] underline-offset-4 hover:decoration-[var(--color-bg)]"
                    href="/privacy"
                  >
                    privacybeleid
                  </Link>
                  .
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <label><input type="checkbox" checked={analyticsSelected} onChange={e => setAnalyticsSelected(e.target.checked)} /> Google Analytics</label>
                  <label><input type="checkbox" checked={adsSelected} onChange={e => setAdsSelected(e.target.checked)} /> Advertentiemeting (OpenAI)</label>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                className="min-h-11 rounded-lg px-3 py-2 text-[13px] font-semibold sm:px-5 sm:py-2.5 sm:text-sm text-[var(--color-bg)] outline-none ring-1 ring-inset ring-[color:color-mix(in_oklch,var(--color-bg)_35%,transparent)] transition-colors hover:bg-[color:color-mix(in_oklch,var(--color-bg)_10%,transparent)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary-light)]"
                onClick={() => saveChoice("denied", false)}
                type="button"
              >
                <span className="sm:hidden">Weigeren</span>
                <span className="hidden sm:inline">Alleen noodzakelijk</span>
              </button>
              <button
                className="min-h-11 rounded-lg bg-[var(--color-primary)] px-3 py-2 text-[13px] font-semibold sm:px-5 sm:py-2.5 sm:text-sm text-white outline-none transition-colors hover:bg-[var(--color-primary-dark)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-ink)]"
                onClick={() => saveChoice(analyticsSelected ? "granted" : "denied", adsSelected)}
                type="button"
              >
                Keuze opslaan
              </button>
            </div>
          </div>
        </section>
      ) : (
        // The button sits in the page flow under the footer (same dark band), so it never floats over a button.
        <div className="bg-[var(--color-ink)]">
          <div className="mx-auto max-w-6xl px-6 pb-8 pt-2">
            <button
              aria-label="Cookie-instellingen wijzigen"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-ink)] px-4 py-2 text-xs font-semibold text-[var(--color-bg)] outline-none ring-1 ring-inset ring-[color:color-mix(in_oklch,var(--color-bg)_35%,transparent)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              onClick={() => setIsPanelOpen(true)}
              type="button"
            >
              <Cookie aria-hidden="true" size={16} />
              Cookie-instellingen
            </button>
          </div>
        </div>
      )}
    </>
  );
}
