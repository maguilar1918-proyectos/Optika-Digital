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
})();
