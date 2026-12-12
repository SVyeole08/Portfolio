export const BOOT_LOADER_CSS = `
html, body { background: var(--background, #07080a); }
html[data-theme="light"], html[data-theme="light"] body { background: var(--background, #f6f7f3); }
html.is-booting, html.is-booting body { overflow: hidden !important; height: 100%; }
#boot-loader {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  min-height: 100svh;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--background, #07080a);
  color: var(--foreground, #f3f4ef);
  padding: 0 20px;
  opacity: 1;
  transition: opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
}
html[data-theme="light"] #boot-loader {
  background: var(--background, #f6f7f3);
  color: var(--foreground, #131914);
}
#boot-loader.is-done { opacity: 0; transform: translate3d(0, -8px, 0); pointer-events: none; }
#boot-loader .boot-glow {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 340px;
  height: 340px;
  transform: translate(-50%, -50%);
  border-radius: 9999px;
  background: var(--accent-soft, rgba(184, 243, 107, 0.045));
  filter: blur(100px);
  pointer-events: none;
}
#boot-loader .boot-panel {
  position: relative;
  display: flex;
  width: 100%;
  max-width: 440px;
  flex-direction: column;
  align-items: center;
}
#boot-loader .boot-kicker {
  margin: 0 0 32px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--muted, #92979f);
}
#boot-loader .boot-name {
  min-height: 48px;
  margin: 0;
  text-align: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--accent, #b8f36b);
}
@media (min-width: 640px) {
  #boot-loader .boot-name { font-size: 30px; }
}
#boot-loader .boot-caret {
  margin-left: 4px;
  color: var(--foreground, #f4f5f2);
  animation: boot-caret 1s steps(1) infinite;
}
@keyframes boot-caret { 50% { opacity: 0; } }
#boot-loader .boot-tags {
  margin: 12px 0 0;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--subtle, #666c75);
}
#boot-loader .boot-tags span { color: var(--accent, #b8f36b); padding: 0 6px; }
#boot-loader .boot-progress { margin-top: 48px; width: 100%; }
#boot-loader .boot-progress-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
#boot-loader .boot-progress-row span:first-child { color: var(--muted, #92979f); }
#boot-loader .boot-progress-row span:last-child { color: var(--accent, #b8f36b); font-variant-numeric: tabular-nums; }
#boot-loader .boot-track { height: 2px; width: 100%; overflow: hidden; background: var(--line, rgba(255, 255, 255, 0.09)); }
#boot-loader .boot-track div {
  height: 100%;
  width: 0%;
  background: var(--accent, #b8f36b);
  box-shadow: 0 0 12px rgba(184, 243, 107, 0.45);
}
#boot-loader .boot-meta {
  margin-top: 20px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--subtle, #666c75);
}
#boot-loader .boot-meta span:last-child { display: flex; align-items: center; gap: 8px; }
#boot-loader .boot-meta i {
  width: 4px;
  height: 4px;
  border-radius: 9999px;
  background: var(--accent, #b8f36b);
  animation: boot-caret 1s steps(1) infinite;
}
`;

export const BOOT_LOADER_SCRIPT = `
(function () {
  if (window.__bootLoaderStarted) return;
  window.__bootLoaderStarted = true;

  var text = "SARVADNYA YEOLE";
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>[]{}";
  var started = false;

  function boot() {
    var loader = document.getElementById("boot-loader");
    if (!loader || started) return !!loader;
    started = true;

    var root = document.documentElement;
    root.classList.add("is-booting");
    root.dataset.loading = "true";

    var iteration = 0;
    var shown = 4;
    var finished = false;
    var fontsReady = !document.fonts;

    function nodes() {
      return {
        loader: document.getElementById("boot-loader"),
        label: document.getElementById("boot-loader-text"),
        bar: document.getElementById("boot-loader-bar"),
        pct: document.getElementById("boot-loader-pct"),
      };
    }

    function paint(value) {
      shown = Math.max(shown, Math.min(value, finished ? 100 : 96));
      var current = nodes();
      if (current.bar) current.bar.style.width = shown + "%";
      if (current.pct) current.pct.textContent = String(Math.round(shown)).padStart(2, "0") + "%";
    }

    function eagerImagesReady() {
      var images = document.images;
      for (var i = 0; i < images.length; i++) {
        var image = images[i];
        if (image.loading === "lazy") continue;
        if (!image.complete) return false;
      }
      return true;
    }

    function pageReady() {
      return document.readyState === "complete" && eagerImagesReady() && fontsReady && window.__portfolioHydrated === true;
    }

    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var decodeTimer = 0;

    if (!reducedMotion) {
      decodeTimer = window.setInterval(function () {
        var out = "";
        for (var i = 0; i < text.length; i++) {
          var character = text.charAt(i);
          if (character === " ") out += " ";
          else if (i < iteration) out += character;
          else out += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        var label = nodes().label;
        if (label) label.textContent = out;
        iteration += 0.5;
        if (iteration > text.length) iteration = 0;
      }, 45);
    } else {
      var initialLabel = nodes().label;
      if (initialLabel) initialLabel.textContent = text;
    }

    function hideLoader() {
      var current = nodes().loader;
      if (current) current.classList.add("is-done");
      window.__portfolioBootComplete = true;
      window.dispatchEvent(new Event("portfolio-boot-complete"));
      setTimeout(function () {
        var node = nodes().loader;
        if (node) node.remove();
        root.classList.remove("is-booting");
        delete root.dataset.loading;
      }, reducedMotion ? 20 : 320);
    }

    function dismiss() {
      if (finished || !pageReady()) return;
      finished = true;
      clearInterval(decodeTimer);
      clearInterval(watchTimer);
      var label = nodes().label;
      if (label) label.textContent = text;
      paint(100);
      hideLoader();
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        fontsReady = true;
        paint(70);
        dismiss();
      });
    }

    document.addEventListener("DOMContentLoaded", function () { paint(36); dismiss(); });
    window.addEventListener("load", function () { paint(82); dismiss(); });
    window.addEventListener("portfolio-hydrated", function () { paint(94); dismiss(); });

    var watchTimer = setInterval(function () {
      if (document.readyState === "interactive") paint(32);
      if (document.readyState === "complete") paint(78);
      if (eagerImagesReady() && document.readyState === "complete") paint(90);
      if (window.__portfolioHydrated) paint(94);
      shown = Math.min(shown + 0.35, pageReady() ? 100 : 92);
      paint(shown);
      dismiss();
    }, 50);

    setTimeout(function () {
      if (finished) return;
      fontsReady = true;
      window.__portfolioHydrated = true;
      finished = true;
      clearInterval(decodeTimer);
      clearInterval(watchTimer);
      var label = nodes().label;
      if (label) label.textContent = text;
      paint(100);
      hideLoader();
    }, 12000);

    paint(8);
    dismiss();
    return true;
  }

  if (!boot()) {
    var wait = setInterval(function () {
      if (boot()) clearInterval(wait);
    }, 16);
  }
})();
`;
