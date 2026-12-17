/* Datos de contacto de las páginas legales, tomados de config.js. */
(function () {
  var cfg = window.ED_CONFIG || {};
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    var v = cfg[el.dataset.cfg];
    if (v && v !== "Por definir") el.textContent = v;
  });
  if (!cfg.ruc) document.querySelectorAll("[data-ruc]").forEach(function (el) { el.hidden = true; });
  document.querySelectorAll("[data-mail]").forEach(function (a) {
    if (cfg.email) a.href = "mailto:" + cfg.email;
  });
  // CHAT_ENABLED (config.js): con false se omiten las partes que hablan del chat y se renumera.
  var chatOn = typeof CHAT_ENABLED !== "undefined" && CHAT_ENABLED === true;
  document.querySelectorAll("[data-chat-on]").forEach(function (el) { el.hidden = !chatOn; });
  document.querySelectorAll("[data-chat-off]").forEach(function (el) { el.hidden = chatOn; });
  var n = 0;
  document.querySelectorAll("main h2").forEach(function (h) {
    if (h.closest("[hidden]")) return;
    n += 1;
    h.textContent = h.textContent.replace(/^\d+\.\s*/, n + ". ");
  });
})();
