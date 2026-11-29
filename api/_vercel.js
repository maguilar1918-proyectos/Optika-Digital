// Adaptador para Vercel (Node): traduce req/res al núcleo.
import { appendFile } from "node:fs/promises";

export async function responder(fn, req, res) {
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
  res.setHeader("Cache-Control", "no-store");
  res.status(r.status).json(r.body);
}
