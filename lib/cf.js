// Adaptador para Cloudflare Pages Functions: traduce Request/Response al núcleo.
import { solicitudRechazada } from "./core.js";

export async function responder(fn, { request, env }) {
  const base = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  const rechazo = solicitudRechazada({
    metodo: request.method,
    origin: request.headers.get("Origin"),
    contentType: request.headers.get("Content-Type"),
  });
  if (rechazo) return Response.json(rechazo.body, { status: rechazo.status, headers: base });

  let body = {};
  if (request.method === "POST") {
    try { body = await request.json(); } catch { body = {}; }
  }
  const ip = request.headers.get("CF-Connecting-IP") || "desconocida";
  const r = await fn({ metodo: request.method, body, ip, env });
  const headers = { ...base };
  if (r.allow) headers.Allow = r.allow;
  return Response.json(r.body, { status: r.status, headers });
}
