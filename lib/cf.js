// Adaptador para Cloudflare Pages Functions: traduce Request/Response al núcleo.
export async function responder(fn, { request, env }) {
  let body = {};
  if (request.method === "POST") {
    try { body = await request.json(); } catch { body = {}; }
  }
  const ip = request.headers.get("CF-Connecting-IP") || "desconocida";
  const query = Object.fromEntries(new URL(request.url).searchParams);
  const r = await fn({ metodo: request.method, body, ip, env, query });
  const headers = { "Cache-Control": "no-store" };
  if (r.allow) headers.Allow = r.allow;
  return Response.json(r.body, { status: r.status, headers });
}
