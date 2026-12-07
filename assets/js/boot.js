(function () {
  "use strict";

  // Proteção contra clickjacking: o GitHub Pages não permite o header
  // frame-ancestors/X-Frame-Options. Se a página for aberta dentro de um iframe
  // de outro site, ela não é exibida e tenta assumir a janela principal.
  if (window.top !== window.self) {
    document.documentElement.style.display = "none";
    try {
      window.top.location.replace(window.self.location.href);
    } catch (error) {
      // Navegação bloqueada pelo navegador: a página continua oculta.
    }
    return;
  }

  document.documentElement.classList.add("js");
  window.setTimeout(function () {
    if (!window.SIDAD_READY) {
      document.documentElement.classList.remove("js");
    }
  }, 2500);
})();
