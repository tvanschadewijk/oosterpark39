import { APARTMENTS, checkPassword, unlockCookie } from "../_lib/auth.js";

export async function onRequestPost({ request, env }) {
  const form = await request.formData();
  const apt = String(form.get("apartment") || "").toLowerCase();
  if (!APARTMENTS.includes(apt)) return Response.redirect(new URL("/", request.url), 303);

  const back = new URL(`/manual/${apt}`, request.url);
  if (!(await checkPassword(env, apt, form.get("password")))) {
    back.searchParams.set("error", "1");
    return Response.redirect(back, 303);
  }
  return new Response(null, {
    status: 303,
    headers: { Location: back.toString(), "Set-Cookie": await unlockCookie(env, apt) },
  });
}
