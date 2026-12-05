export const adsConsentCookie = "tsu_openai_ads_consent";

type Pixel = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window { oaiq?: Pixel }
}

function hasAdsConsent() {
  return document.cookie.split(";").some(part => part.trim() === adsConsentCookie + "=granted");
}

export function syncAdsConsent() {
  const enabled = hasAdsConsent();
  if (window.oaiq) {
    window.oaiq("consent", enabled);
    return;
  }
  if (!enabled) return;
  const queue: unknown[][] = [];
  const pixel: Pixel = (...args) => { queue.push(args); };
  pixel.q = queue;
  window.oaiq = pixel;
  pixel("consent", true);
  pixel("init", { pixelId: "2RQrozWvg4u8XDqzKFcnAm" });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://bzrcdn.openai.com/sdk/oaiq.min.js";
  document.head.appendChild(script);
}

export function trackQuoteRequest() {
  if (!hasAdsConsent()) return;
  try {
    syncAdsConsent();
    window.oaiq?.("measure", "lead_created", { type: "customer_action" }, { event_id: crypto.randomUUID() });
  } catch {
    // A blocked measurement script must never interrupt the form confirmation.
  }
}
