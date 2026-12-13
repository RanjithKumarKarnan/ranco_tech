// In-memory limit, which suits the single Node.js process this site runs as
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

const hits = new Map();

export const isRateLimited = (key, now = Date.now()) => {
  for (const [k, entry] of hits) if (entry.resetAt <= now) hits.delete(k);

  const entry = hits.get(key) ?? { count: 0, resetAt: now + WINDOW_MS };
  entry.count += 1;
  hits.set(key, entry);
  return entry.count > MAX_REQUESTS;
};
