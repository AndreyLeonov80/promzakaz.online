/* Promzakaz.online — lightweight progressive enhancement. */
(() => {
  "use strict";

  // Keep mail links useful even when JavaScript is disabled; enhance keyboard feedback here.
  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    link.addEventListener("keydown", (event) => {
      if (event.key === "Escape") link.blur();
    });
  });
})();
