/* =====================================================================
   main.js — shared helpers, navigation, scroll progress, back-to-top
   ===================================================================== */
(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  /* ---------- shared helpers (used by other modules) ---------- */
  const App = window.App = {
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    finePointer: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    /** Encode a relative path that may contain spaces or Arabic characters. */
    url(p) { return /^https?:/i.test(p) ? p : p.split("/").map(encodeURIComponent).join("/"); },
    esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
    $(sel, ctx = document) { return ctx.querySelector(sel); },
    $$(sel, ctx = document) { return Array.from(ctx.querySelectorAll(sel)); },
    lockScroll(on) { document.body.classList.toggle("is-locked", on); },
    /** Trap Tab focus inside an element; returns an un-trap function. */
    trapFocus(el) {
      const handler = e => {
        if (e.key !== "Tab") return;
        const f = App.$$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', el).filter(n => n.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      };
      el.addEventListener("keydown", handler);
      return () => el.removeEventListener("keydown", handler);
    }
  };

  window.addEventListener("load", () => root.classList.add("is-loaded"));
  // Fallback in case "load" is slow (fonts / large images)
  setTimeout(() => root.classList.add("is-loaded"), 1800);

  /* ---------- navigation ---------- */
  const nav = App.$("#nav");
  const toggle = App.$("#navToggle");
  const links = App.$$(".nav__links a");

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    App.lockScroll(false);
  };
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    App.lockScroll(open);
  });
  links.forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("is-open")) closeMenu(); });

  /* active section highlighting */
  const sections = links.map(a => App.$(a.getAttribute("href"))).filter(Boolean);
  const setActive = id => links.forEach(a => {
    const on = a.getAttribute("href") === "#" + id;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => io.observe(s));
  }

  /* ---------- scroll: progress, nav state, back-to-top ---------- */
  const bar = App.$(".scroll-progress span");
  const toTop = App.$("#toTop");
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("is-scrolled", y > 40);
    toTop.classList.toggle("is-visible", y > window.innerHeight * .8);
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: App.reducedMotion ? "auto" : "smooth" }));

  /* magnetic effect removed for a calmer feel; kept as a no-op so other modules can call it */
  App.bindMagnetic = () => {};

  /* ---------- footer year ---------- */
  const yearEl = App.$("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
