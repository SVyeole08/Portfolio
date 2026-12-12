export const BOOT_LOADER_CSS = `
html, body { background: var(--background, #09090b); }
html[data-theme="light"], html[data-theme="light"] body { background: var(--background, #f6f4ef); }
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
  background: var(--background, #09090b);
  color: var(--foreground, #f4f2ec);
  padding: 0 24px;
  clip-path: inset(0 0 0 0);
  opacity: 1;
  will-change: clip-path, opacity;
  transition:
    clip-path 560ms cubic-bezier(0.76, 0, 0.24, 1),
    opacity 320ms ease 180ms;
}
html[data-theme="light"] #boot-loader {
  background: var(--background, #f6f4ef);
  color: var(--foreground, #141413);
}
#boot-loader.is-done {
  clip-path: inset(0 0 100% 0);
  opacity: 0;
  pointer-events: none;
}
#boot-loader .boot-frame {
  position: relative;
  display: flex;
  width: 100%;
  max-width: 460px;
  flex-direction: column;
  align-items: center;
  padding: 36px 28px;
  border: 1px solid var(--line-soft, rgba(244, 242, 236, 0.08));
  background: var(--surface, #111216);
  border-radius: 10px;
  transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease;
}
html[data-theme="light"] #boot-loader .boot-frame {
  background: var(--surface, #ffffff);
  border-color: var(--line-soft, rgba(20, 20, 19, 0.08));
}
#boot-loader.is-done .boot-frame {
  transform: translate3d(0, -14px, 0) scale(0.985);
  opacity: 0;
}
#boot-loader .boot-corner {
  position: absolute;
  width: 10px;
  height: 10px;
  pointer-events: none;
  border-color: var(--accent, #e8b15a);
  opacity: 0.72;
}
#boot-loader .boot-corner--tl { top: -1px; left: -1px; border-top: 1.5px solid; border-left: 1.5px solid; border-top-left-radius: 4px; }
#boot-loader .boot-corner--tr { top: -1px; right: -1px; border-top: 1.5px solid; border-right: 1.5px solid; border-top-right-radius: 4px; }
#boot-loader .boot-corner--bl { bottom: -1px; left: -1px; border-bottom: 1.5px solid; border-left: 1.5px solid; border-bottom-left-radius: 4px; }
#boot-loader .boot-corner--br { bottom: -1px; right: -1px; border-bottom: 1.5px solid; border-right: 1.5px solid; border-bottom-right-radius: 4px; }
#boot-loader .boot-header {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--subtle, #71717a);
}
#boot-loader .boot-curve {
  width: 100%;
  max-width: 240px;
  height: 48px;
  margin-bottom: 18px;
  overflow: visible;
}
#boot-loader .boot-curve-axis {
  stroke: var(--line, rgba(244, 242, 236, 0.14));
  stroke-width: 1;
}
#boot-loader .boot-curve-guide {
  stroke: var(--line-soft, rgba(244, 242, 236, 0.08));
  stroke-width: 1;
  stroke-dasharray: 3 3;
  fill: none;
}
#boot-loader .boot-curve-path {
  stroke: var(--accent, #e8b15a);
  stroke-width: 1.75;
  stroke-linecap: round;
  fill: none;
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
}
#boot-loader .boot-name {
  min-height: 36px;
  margin: 0;
  text-align: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--foreground, #f4f2ec);
}
@media (min-width: 640px) {
  #boot-loader .boot-name { font-size: 24px; }
}
#boot-loader .boot-caret {
  margin-left: 3px;
  color: var(--accent, #e8b15a);
  animation: boot-caret 1s steps(1) infinite;
}
@keyframes boot-caret { 50% { opacity: 0; } }
#boot-loader .boot-tags {
  margin: 10px 0 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--subtle, #71717a);
}
#boot-loader .boot-tags span { color: var(--accent, #e8b15a); padding: 0 5px; }
#boot-loader .boot-progress { margin-top: 32px; width: 100%; }
#boot-loader .boot-progress-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 9px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
#boot-loader .boot-progress-row span:first-child { color: var(--muted, #a1a1aa); }
#boot-loader .boot-progress-row span:last-child { color: var(--accent, #e8b15a); font-variant-numeric: tabular-nums; }
#boot-loader .boot-track {
  height: 2px;
  width: 100%;
  overflow: hidden;
  background: var(--line, rgba(244, 242, 236, 0.12));
  border-radius: 9999px;
}
#boot-loader .boot-track div {
  height: 100%;
  width: 100%;
  transform-origin: left center;
  transform: scaleX(0.06);
  background: var(--accent, #e8b15a);
}
#boot-loader .boot-meta {
  margin-top: 18px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--subtle, #71717a);
}
#boot-loader .boot-meta span:last-child { display: flex; align-items: center; gap: 7px; }
#boot-loader .boot-meta i {
  width: 5px;
  height: 5px;
  border-radius: 9999px;
  background: var(--accent, #e8b15a);
  animation: boot-caret 1s steps(1) infinite;
}
`;

export const BOOT_LOADER_SCRIPT = `
(function () {
  if (window.__bootLoaderStarted) return;
  window.__bootLoaderStarted = true;

  var text = "SARVADNYA YEOLE";
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789∑μσλ";
  var started = false;

  function boot() {
    var loader = document.getElementById("boot-loader");
    if (!loader || started) return !!loader;
    started = true;

    var root = document.documentElement;
    root.classList.add("is-booting");
    root.dataset.loading = "true";

    var targetProgress = 10;
    var currentProgress = 6;
    var finished = false;
    var fontsReady = !document.fonts;
    var rafId = 0;

    function nodes() {
      return {
        loader: document.getElementById("boot-loader"),
        label: document.getElementById("boot-loader-text"),
        bar: document.getElementById("boot-loader-bar"),
        pct: document.getElementById("boot-loader-pct"),
        status: document.getElementById("boot-loader-status"),
        curve: document.getElementById("boot-loader-curve"),
      };
    }

    function setStatus(msg) {
      var el = nodes().status;
      if (el && el.textContent !== msg) el.textContent = msg;
    }

    function paint(value) {
      var n = nodes();
      var clamped = Math.max(0, Math.min(100, value));
      var ratio = clamped / 100;
      if (n.bar) n.bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      if (n.pct) n.pct.textContent = String(Math.round(clamped)).padStart(2, "0") + "%";
      if (n.curve) n.curve.style.strokeDashoffset = String((100 - clamped).toFixed(2));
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
        var locked = finished ? text.length : Math.floor((currentProgress / 100) * text.length);
        var out = "";
        for (var i = 0; i < text.length; i++) {
          var character = text.charAt(i);
          if (character === " ") out += " ";
          else if (i < locked) out += character;
          else out += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        var label = nodes().label;
        if (label) label.textContent = out;
      }, 42);
    } else {
      var initialLabel = nodes().label;
      if (initialLabel) initialLabel.textContent = text;
    }

    function animateProgress() {
      rafId = 0;
      if (finished) return;
      currentProgress += (targetProgress - currentProgress) * 0.16;
      if (Math.abs(targetProgress - currentProgress) < 0.25) {
        currentProgress = targetProgress;
      }
      paint(currentProgress);
      if (!finished) {
        rafId = window.requestAnimationFrame(animateProgress);
      }
    }

    function hideLoader() {
      var current = nodes().loader;
      if (current) current.classList.add("is-done");
      setTimeout(function () {
        window.__portfolioBootComplete = true;
        window.dispatchEvent(new Event("portfolio-boot-complete"));
      }, reducedMotion ? 0 : 180);
      setTimeout(function () {
        var node = nodes().loader;
        if (node) node.remove();
        root.classList.remove("is-booting");
        delete root.dataset.loading;
      }, reducedMotion ? 20 : 580);
    }

    function dismiss() {
      if (finished || !pageReady()) return;
      finished = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      clearInterval(decodeTimer);
      clearInterval(watchTimer);
      var label = nodes().label;
      if (label) label.textContent = text;
      setStatus("Ready");
      paint(100);
      hideLoader();
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        fontsReady = true;
        targetProgress = Math.max(targetProgress, 72);
        setStatus("Loading interface");
        dismiss();
      });
    }

    document.addEventListener("DOMContentLoaded", function () {
      targetProgress = Math.max(targetProgress, 42);
      setStatus("Loading fonts");
      dismiss();
    });
    window.addEventListener("load", function () {
      targetProgress = Math.max(targetProgress, 84);
      setStatus("Syncing assets");
      dismiss();
    });
    window.addEventListener("portfolio-hydrated", function () {
      targetProgress = Math.max(targetProgress, 95);
      setStatus("Finalizing");
      dismiss();
    });

    var watchTimer = setInterval(function () {
      if (document.readyState === "interactive") targetProgress = Math.max(targetProgress, 36);
      if (document.readyState === "complete") targetProgress = Math.max(targetProgress, 78);
      if (eagerImagesReady() && document.readyState === "complete") targetProgress = Math.max(targetProgress, 90);
      if (window.__portfolioHydrated) targetProgress = Math.max(targetProgress, 96);
      targetProgress = Math.min(96, targetProgress + 0.4);
      dismiss();
    }, 60);

    setTimeout(function () {
      if (finished) return;
      fontsReady = true;
      window.__portfolioHydrated = true;
      finished = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      clearInterval(decodeTimer);
      clearInterval(watchTimer);
      var label = nodes().label;
      if (label) label.textContent = text;
      setStatus("Ready");
      paint(100);
      hideLoader();
    }, 12000);

    paint(currentProgress);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(animateProgress);
    }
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
