import { APARTMENTS, isUnlocked } from "../_lib/auth.js";
import { MANUALS } from "../_lib/manuals.js";

const ERROR_HTML =
  '<p class="password-gate-error">That password doesn’t look right—please try again.</p>';

export async function onRequestGet({ request, env, params }) {
  const apt = String(params.apartment).toLowerCase();
  if (!APARTMENTS.includes(apt)) {
    const notFound = await env.ASSETS.fetch(new URL("/404", request.url));
    return new Response(notFound.body, { status: 404, headers: notFound.headers });
  }

  const headers = { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store" };

  if (await isUnlocked(request, env, apt)) {
    return new Response(MANUALS[apt], { headers });
  }

  const gate = await env.ASSETS.fetch(new URL(`/_gate/${apt}`, request.url));
  let html = await gate.text();
  if (new URL(request.url).searchParams.get("error")) {
    html = html.replace('<a class="manual-back"', `${ERROR_HTML}<a class="manual-back"`);
  }
  return new Response(html, { headers });
}
