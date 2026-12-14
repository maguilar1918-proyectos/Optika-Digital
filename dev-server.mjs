// Servidor local para desarrollo: sirve public/, aplica las cabeceras de public/_headers y ejecuta las funciones de /api
// igual que lo hará el hosting. Uso: GEMINI_API_KEY=tu_clave npm run dev
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("./public/", import.meta.url));
const puerto = Number(process.env.PORT) || 3000;
const tipos = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
  ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".json": "application/json",
};

// Lee public/_headers: líneas sin sangría = ruta ("/*", "/assets/js/*"); líneas con sangría = "Cabecera: valor".
async function leerCabeceras() {
  const reglas = [];
  try {
    let actual = null;
    for (const linea of (await readFile(join(raiz, "_headers"), "utf8")).split("\n")) {
      if (!linea.trim()) continue;
      if (!/^\s/.test(linea)) { actual = { ruta: linea.trim(), cabeceras: {} }; reglas.push(actual); continue; }
      const i = linea.indexOf(":");
      if (actual && i > 0) actual.cabeceras[linea.slice(0, i).trim()] = linea.slice(i + 1).trim();
    }
  } catch { /* sin archivo de cabeceras */ }
  return reglas;
}
const reglas = await leerCabeceras();
const cabecerasPara = (ruta) => {
  const out = {};
  for (const r of reglas) {
    const prefijo = r.ruta.endsWith("*") ? r.ruta.slice(0, -1) : null;
    if (prefijo !== null ? ruta.startsWith(prefijo) : ruta === r.ruta) Object.assign(out, r.cabeceras);
  }
  return out;
};

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (url.pathname.startsWith("/api/")) {
      const nombre = url.pathname.slice(5).replace(/[^a-z]/g, "");
      const mod = await import(`./api/${nombre}.js`);
      const trozos = [];
      for await (const t of req) trozos.push(t);
      const crudo = Buffer.concat(trozos).toString();
      try { req.body = crudo ? JSON.parse(crudo) : {}; } catch { req.body = {}; }
      res.status = (c) => { res.statusCode = c; return res; };
      res.json = (o) => { res.setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(o)); };
      return await mod.default(req, res);
    }
    let ruta = normalize(decodeURIComponent(url.pathname));
    if (ruta.endsWith("/")) ruta += "index.html";
    if (!extname(ruta)) ruta += ".html";
    const archivo = join(raiz, ruta);
    if (!archivo.startsWith(raiz)) throw new Error("ruta inválida");
    const datos = await readFile(archivo);
    res.writeHead(200, { ...cabecerasPara(url.pathname), "Content-Type": tipos[extname(archivo)] || "application/octet-stream" });
    res.end(datos);
  } catch {
    let pagina404 = "No encontrado";
    try { pagina404 = await readFile(join(raiz, "404.html")); } catch { /* sin 404.html */ }
    res.writeHead(404, { ...cabecerasPara(url.pathname), "Content-Type": "text/html; charset=utf-8" });
    res.end(pagina404);
  }
}).listen(puerto, () => console.log(`Optika Digital en http://localhost:${puerto}`));
