# Optika Digital — landing

Landing de la agencia con asistente de chat y diagnóstico digital express con IA (Google Gemini).
Sitio estático más tres funciones de servidor. Publica en **Cloudflare Pages** (recomendado) o en Vercel. Sin dependencias.

## Estructura

| Ruta | Qué es |
| --- | --- |
| `brand/` | Archivos originales del kit de marca (logos e icono) |
| `public/` | Lo que se publica: `index.html`, `privacidad.html`, `assets/`, `robots.txt`, `sitemap.xml`, `_headers` |
| `public/assets/js/config.js` | **Datos del negocio**: WhatsApp, correo, RUC, IDs de GA4 y Meta Pixel |
| `public/assets/js/main.js` | Interacción: chat, diagnóstico, portafolio, formularios, eventos |
| `lib/core.js` | Lógica del chat, el diagnóstico y los leads (planes y precios, validación, Gemini) |
| `functions/api/*.js` | Funciones para Cloudflare Pages (`/api/diagnostico`, `/api/lead`, `/api/estado`) |
| `api/*.js` | Las mismas funciones para Vercel |
| `dev-server.mjs` | Servidor local |

## Variables de entorno (en el hosting, nunca en el código)

| Variable | Obligatoria | Uso |
| --- | --- | --- |
| `GEMINI_API_KEY` | Sí, para la IA | Clave gratuita de Google AI Studio. Guardarla como **secreto** |
| `GEMINI_MODEL` | No | Por defecto `gemini-flash-latest` |
| `LEADS_WEBHOOK_URL` | Recomendada | URL que recibe cada lead en JSON (por ejemplo, Google Apps Script) |

Sin `GEMINI_API_KEY` la web sigue funcionando: el diagnóstico se calcula por reglas. Sin
`LEADS_WEBHOOK_URL` los leads del formulario y del diagnóstico solo quedan en los registros de las
funciones (líneas `[LEAD]`).

## El chat (agente de n8n)

El chat de la web habla directamente con el agente publicado en n8n: la dirección está en
`chatUrl` de `public/assets/js/config.js`. Se envía `{ action: "sendMessage", sessionId, chatInput }` y la
respuesta llega en `output`. Las respuestas, la memoria y el guardado de las conversaciones (hoja de Google
propia de n8n, distinta de la Hoja 1 de leads) se manejan en n8n. Los orígenes permitidos en n8n deben ser
`https://optikadigital.com` y `https://www.optikadigital.com`. Si n8n no responde, el chat invita a escribir por WhatsApp.

## Publicar en Cloudflare Pages

1. Cloudflare > Workers y Pages > Crear > Pages > Conectar con Git, y elige este repositorio.
2. Rama de producción: `main`. Comando de compilación: ninguno. Directorio de salida: `public`.
3. Configuración > Variables y secretos: agrega `GEMINI_API_KEY` (secreto) y, si quieres, `LEADS_WEBHOOK_URL`.
4. Dominios personalizados: agrega `optikadigital.com`. Cloudflare crea el registro DNS solo si el dominio está en tu cuenta.
5. Cada push a `main` se publica solo en uno o dos minutos.

Para el correo `contacto@optikadigital.com`: Cloudflare > Correo electrónico > Email Routing, y reenvía a tu Gmail.

### Guardar los leads en Google Sheets

1. Crea una hoja de cálculo, abre Extensiones > Apps Script y pega:

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
    d.fecha, d.origen, d.nombre, d.empresa || "", d.email || "", d.whatsapp,
    d.rubro || "", d.web || "", d.url || "", d.canales || "", d.objetivo || "",
    d.puntaje || "", d.planRecomendado || d.necesidad || ""
  ]);
  return ContentService.createTextOutput("ok");
}
```

2. Implementar > Nueva implementación > Aplicación web, con acceso "Cualquier usuario".
3. Copia la URL en la variable `LEADS_WEBHOOK_URL`.

## Publicar en Vercel (alternativa)

Importa el repositorio (framework: Other, sin comando de build). `vercel.json` ya apunta a `public/`.

## Desarrollo local

```bash
GEMINI_API_KEY=tu_clave npm run dev   # http://localhost:3000
```

## Pendientes antes de lanzar

- Completar `public/assets/js/config.js` (WhatsApp, correo, RUC, GA4, Meta Pixel). Hoy el WhatsApp es un número de relleno.
- Cambiar testimonios y casos de ejemplo por reales (`index.html` y `CASOS` en `main.js`).
- Revisar las respuestas de preguntas frecuentes y la política de privacidad (borrador).
