// In-memory sliding-window limiter, keyed by client IP.
// Serverless instances do not share memory, so this is best-effort protection
// against casual abuse. Upgrade path: Upstash/Vercel KV when KV_REST_API_URL
// and KV_REST_API_TOKEN are set in the environment.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

type Entry = { hits: number[] };
const store = new Map<string, Entry>();

function prune(entry: Entry, now: number) {
  entry.hits = entry.hits.filter((t) => now - t < WINDOW_MS);
}

export function checkRateLimit(key: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = store.get(key) ?? { hits: [] };
  prune(entry, now);

  if (entry.hits.length >= MAX_REQUESTS) {
    const oldest = entry.hits[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    store.set(key, entry);
    return { allowed: false, retryAfterSeconds };
  }

  entry.hits.push(now);
  store.set(key, entry);

  // Keep the map from growing without bound in long-lived processes.
  if (store.size > 5000) {
    for (const [k, v] of store) {
      prune(v, now);
      if (v.hits.length === 0) store.delete(k);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
