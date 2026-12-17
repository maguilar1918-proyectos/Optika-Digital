/* Datos del negocio: edita SOLO este archivo para cambiar contacto y medición. */

// Interruptor del asistente de chat IA. false = no se muestra ni se carga (botón flotante, panel,
// textos del chat en preguntas frecuentes y en privacidad, ni llamadas al webhook de n8n).
// true = vuelve a funcionar igual que antes. Después de cambiarlo, sube el cambio y ya.
const CHAT_ENABLED = false;
window.ED_CONFIG = {
  whatsapp: "51995657135",        // Número con código de país, sin + ni espacios
  whatsappVisible: "995 657 135", // Cómo se muestra el número en el botón de contacto
  email: "contacto@optikadigital.com",// PENDIENTE: crear este correo con Email Routing en Cloudflare
  ruc: "",                        // PENDIENTE: RUC. Vacío = no se muestra en la web
  ga4: "",                        // ID de Google Analytics 4 (G-XXXXXXX). Vacío = no se carga
  metaPixel: "29876377568637084", // ID del Meta Pixel. Vacío = no se carga
  // Dirección pública del chat conectado al agente de n8n. Vacío = el chat avisa que escriban por WhatsApp.
  chatUrl: "https://optikadigital.app.n8n.cloud/webhook/9a6bd82f-d6d8-464b-a877-051e1f5b907b/chat",
  // Enlaces de redes sociales. Solo se muestran las que tengan enlace (ej. "https://www.facebook.com/optikadigital").
  redes: {
    facebook: "https://www.facebook.com/optikaldigital",
    instagram: "https://www.instagram.com/optikaldigital",
    tiktok: "",
    linkedin: "",
    youtube: ""
  }
};
