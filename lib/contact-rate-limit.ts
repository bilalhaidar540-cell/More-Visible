// Best-effort per-instance limit. Use a trusted proxy and a shared WAF/store in production.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const MAX_KEYS = 5000;
const attempts = new Map<string, { count: number; expires: number }>();

export function allowContactAttempt(key: string, now = Date.now()): boolean {
  const previous = attempts.get(key);
  if (previous && previous.expires > now) {
    if (previous.count >= LIMIT) return false;
    previous.count++;
    return true;
  }
  if (attempts.size >= MAX_KEYS) {
    for (const [entry, value] of attempts) if (value.expires <= now) attempts.delete(entry);
    if (attempts.size >= MAX_KEYS) attempts.delete(attempts.keys().next().value!);
  }
  attempts.set(key, { count: 1, expires: now + WINDOW_MS });
  return true;
}
