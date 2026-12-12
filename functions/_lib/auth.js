// Shared helpers for the password-protected apartment manuals.
// Passwords and the signing secret live in Cloudflare Pages environment
// variables, never in this repository:
//   MANUAL_PASSWORD_39B, MANUAL_PASSWORD_39C, MANUAL_COOKIE_SECRET

export const APARTMENTS = ["39b", "39c"];
const COOKIE_PREFIX = "manual_";
const MAX_AGE = 60 * 60 * 24 * 180; // 180 days

async function sign(secret, value) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function passwordFor(env, apt) {
  return env[`MANUAL_PASSWORD_${apt.toUpperCase()}`];
}

export async function checkPassword(env, apt, given) {
  const expected = passwordFor(env, apt);
  if (!expected || typeof given !== "string") return false;
  return timingSafeEqual(given.trim(), expected);
}

export async function unlockCookie(env, apt) {
  const token = await sign(env.MANUAL_COOKIE_SECRET, `${apt}:${passwordFor(env, apt)}`);
  return `${COOKIE_PREFIX}${apt}=${token}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`;
}

export async function isUnlocked(request, env, apt) {
  if (!env.MANUAL_COOKIE_SECRET || !passwordFor(env, apt)) return false;
  const cookies = request.headers.get("Cookie") || "";
  const match = cookies.match(new RegExp(`(?:^|;\\s*)${COOKIE_PREFIX}${apt}=([a-f0-9]+)`));
  if (!match) return false;
  const expected = await sign(env.MANUAL_COOKIE_SECRET, `${apt}:${passwordFor(env, apt)}`);
  return timingSafeEqual(match[1], expected);
}
