// Adaptador para Vercel (Node): traduce req/res al núcleo.
import { appendFile } from "node:fs/promises";
import { solicitudRechazada } from "../lib/core.js";

export async function responder(fn, req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  const rechazo = solicitudRechazada({ metodo: req.method, origin: req.headers.origin, contentType: req.headers["content-type"] });
  if (rechazo) return res.status(rechazo.status).json(rechazo.body);
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const xf = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(xf) ? xf[0] : xf || "").split(",")[0].trim() || req.socket?.remoteAddress || "desconocida";
  const env = { ...process.env };
  if (process.env.LEADS_LOCAL_FILE) {
    env.onLead = (registro) => appendFile(process.env.LEADS_LOCAL_FILE, JSON.stringify(registro) + "\n");
  }
  const r = await fn({ metodo: req.method, body, ip, env, query: req.query || {} });
  if (r.allow) res.setHeader("Allow", r.allow);
  res.status(r.status).json(r.body);
}
