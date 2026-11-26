(function () {
  "use strict";

  document.documentElement.classList.add("js");
  window.setTimeout(function () {
    if (!window.SIDAD_READY) {
      document.documentElement.classList.remove("js");
    }
  }, 2500);
})();
