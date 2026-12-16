import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { PROJECT_NAME, SITE_URL } from "@/lib/project-data";

// No route segment config here on purpose: `runtime` is rejected while
// nextConfig.cacheComponents is enabled. Route handlers already run on Node.
const MAX_BODY_BYTES = 10 * 1024;

function hostAllowed(originHost: string, requestHost: string): boolean {
  const host = originHost.toLowerCase();
  if (host === requestHost.toLowerCase()) return true;
  if (host === "clairmontmattamy.com" || host === "www.clairmontmattamy.com") return true;
  if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
  if (/^clairmont-?mattamy[a-z0-9-]*\.vercel\.app$/.test(host)) return true;
  return false;
}

function pathFromUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.pathname || "/";
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("host") ?? "";
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      originHost = "";
    }
    if (!originHost || !hostAllowed(originHost, requestHost)) {
      return NextResponse.json({ ok: false, error: "Origin not allowed." }, { status: 403 });
    }
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  let rawText = "";
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }
  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  if (typeof json !== "object" || json === null || Array.isArray(json)) {
    return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  // Honeypot: a filled `website` field means a bot. Pretend success, store nothing.
  const honey = (json as Record<string, unknown>).website;
  if (typeof honey === "string" && honey.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwardedFor.split(",")[0]?.trim() || "unknown";
  const limit = checkRateLimit(`lead:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check the form fields." }, { status: 400 });
  }
  const lead = parsed.data;

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  const webhookSecret = process.env.LEAD_WEBHOOK_SECRET;
  if (!webhookUrl || !webhookSecret) {
    console.error("Lead webhook is not configured (missing LEAD_WEBHOOK_URL or LEAD_WEBHOOK_SECRET).");
    return NextResponse.json({ ok: false, error: "Unable to save registration right now." }, { status: 500 });
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || SITE_URL).replace(/\/+$/, "");
  const pagePath =
    pathFromUrl(lead.landing_page_url) ?? pathFromUrl(request.headers.get("referer")) ?? "/";

  // source and project_name are set on the server and never taken from the client.
  const payload = {
    first_name: lead.first_name,
    last_name: lead.last_name,
    email: lead.email,
    phone: lead.phone,
    is_broker: lead.is_broker,
    source: siteUrl,
    project_name: PROJECT_NAME,
    page_path: pagePath,
    utm_source: lead.utm_source,
    utm_campaign: lead.utm_campaign,
  };

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Lead-Webhook-Secret": webhookSecret,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Lead webhook answered with status ${response.status}.`);
      return NextResponse.json({ ok: false, error: "Unable to save registration right now." }, { status: 500 });
    }

    const result = (await response.json().catch(() => null)) as { ok?: boolean; id?: string } | null;
    if (!result?.ok) {
      console.error("Lead webhook did not confirm the save.");
      return NextResponse.json({ ok: false, error: "Unable to save registration right now." }, { status: 500 });
    }

    return NextResponse.json({ ok: true, id: result.id });
  } catch (error) {
    console.error("Lead webhook request failed:", error instanceof Error ? error.message : "network error");
    return NextResponse.json({ ok: false, error: "Unable to save registration right now." }, { status: 500 });
  }
}

export function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed." }, { status: 405 });
}
