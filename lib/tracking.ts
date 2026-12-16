export type TrackParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

// Central event helper. Never pass name, email, or phone in params.
export function track(event: string, params: TrackParams = {}): void {
  if (typeof window === "undefined") return;

  const cleaned: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined) cleaned[k] = v;
  }

  window.dataLayer?.push({ event, ...cleaned });
  window.gtag?.("event", event, cleaned);

  if (event === "generate_lead" && typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      form_location: cleaned.form_location,
      is_broker: cleaned.is_broker,
    });
  }
}

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
};

const STORAGE_KEY = "clairmont_attribution";

function readStored(): Partial<Attribution> | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<Attribution>) : null;
  } catch {
    return null;
  }
}

function store(attribution: Attribution) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // Private mode or storage disabled: attribution simply is not persisted.
  }
}

// Keep the first-touch campaign for the browser session; refresh it when a new
// campaign arrives so a fresh click is credited to the latest ad or email.
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") {
    return { utm_source: "", utm_medium: "", utm_campaign: "", utm_term: "", utm_content: "" };
  }
  const params = new URLSearchParams(window.location.search);
  const fresh: Partial<Attribution> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) fresh[key] = value.slice(0, 200);
  }
  const clickId = params.get("gclid") ?? params.get("fbclid");
  if (!fresh.utm_content && clickId) fresh.utm_content = clickId.slice(0, 200);

  const stored = readStored();
  const hasFresh = Object.keys(fresh).length > 0;
  const merged: Attribution = {
    utm_source: fresh.utm_source ?? stored?.utm_source ?? "",
    utm_medium: fresh.utm_medium ?? stored?.utm_medium ?? "",
    utm_campaign: fresh.utm_campaign ?? stored?.utm_campaign ?? "",
    utm_term: fresh.utm_term ?? stored?.utm_term ?? "",
    utm_content: fresh.utm_content ?? stored?.utm_content ?? "",
  };

  if (hasFresh) store(merged);
  return merged;
}
