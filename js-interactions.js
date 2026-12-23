/* =====================================================================
   interactions.js — certificate gallery, honors gallery, timeline,
   shared lightbox with zoom, keyboard and swipe support
   ===================================================================== */
(() => {
  "use strict";
  const { $, $$, esc, url } = window.App;
  const App = window.App;
  const D = window.PORTFOLIO || {};
  const AR = App.AR || {};
  const ar = (list, i) => (App.lang === "ar" && AR[list] ? AR[list][i] : null);

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap"), lbCount = $("#lbCount"), lbOpen = $("#lbOpen"), stage = $("#lbStage");
  let items = [], idx = 0, lastFocus = null, untrap = null;

  const show = i => {
    idx = (i + items.length) % items.length;
    const it = items[idx];
    stage.classList.remove("is-zoomed");
    lbImg.src = url(it.src);
    lbImg.alt = it.cap || "";
    lbImg.onerror = () => { lbCap.textContent = "Image could not be loaded: " + it.src; };
    lbCap.textContent = it.cap || "";
    lbCount.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : "";
    lbOpen.href = url(it.original || it.src);
    lbOpen.textContent = App.t(it.original && /\.pdf$/i.test(it.original) ? "ui.openPdf" : "ui.openOrig");
    $$(".lightbox__nav", lb).forEach(b => (b.style.visibility = items.length > 1 ? "visible" : "hidden"));
  };
  window.App.openLightbox = (list, start = 0) => {
    items = list; lastFocus = document.activeElement;
    lb.hidden = false; window.App.lockScroll(true);
    show(start);
    $(".lightbox__close", lb).focus();
    untrap = window.App.trapFocus(lb);
  };
  const close = () => {
    lb.hidden = true;
    if (untrap) untrap();
    // keep scroll locked if the project modal is still open underneath
    window.App.lockScroll(!$("#projectModal").hidden);
    if (lastFocus) lastFocus.focus();
  };
  const zoom = () => stage.classList.toggle("is-zoomed");

  lb.addEventListener("click", e => {
    if (e.target.closest("[data-lb-close]")) close();
    else if (e.target.closest("[data-lb-prev]")) show(idx - 1);
    else if (e.target.closest("[data-lb-next]")) show(idx + 1);
    else if (e.target.closest("[data-lb-zoom]") || e.target === lbImg) zoom();
    else if (e.target === lb || e.target === stage) close();
  });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") { e.stopPropagation(); close(); }
    if (e.key === "ArrowRight") show(idx + 1);
    if (e.key === "ArrowLeft") show(idx - 1);
  }, true);
  // swipe
  let sx = null;
  lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (sx === null || stage.classList.contains("is-zoomed")) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    sx = null;
  });

  /* ---------- Certificates ---------- */
  const certGrid = $("#certGrid");
  const certs = D.certificates || [];
  const certItems = () => certs.map((c, i) => {
    const L = f => App.L(c, f, ar("certificates", i));
    return { src: c.img, original: c.file || c.img, cap: `${L("name")} — ${L("org")}${L("date") ? " · " + L("date") : ""}` };
  });
  function renderCerts() {
    if (!certGrid) return;
    certGrid.innerHTML = certs.map((c, i) => {
      const L = f => App.L(c, f, ar("certificates", i));
      return `
      <article class="cert reveal" style="--d:${i % 3}">
        <button class="cert__media" data-cert="${i}" aria-label="${esc(L("name"))}">
          <img src="${url(c.img)}" alt="${esc(L("name"))} — ${esc(L("org"))}" loading="lazy" decoding="async">
          ${c.badge ? `<span class="cert__badge"><img src="${url(c.badge)}" alt="" loading="lazy"></span>` : ""}
          <span class="cert__zoom" aria-hidden="true">⤢</span>
        </button>
        <div class="cert__body">
          <div class="cert__top">
            <span class="cert__tag${/AI/.test(c.tag) ? " cert__tag--ai" : ""}">${esc(L("tag"))}</span>
            ${(c.issuers || []).map(x => `<span class="cert__issuer${x.wide ? " cert__issuer--wide" : ""}" title="${esc(x.name)}"><img src="${url(x.src)}" alt="${esc(x.name)}" loading="lazy"></span>`).join("")}
          </div>
          <h3>${esc(L("name"))}</h3>
          <span class="cert__org">${esc(L("org"))}</span>
          <span class="cert__date">${L("date") ? esc(L("date")) : "&nbsp;"}</span>
          <p class="cert__desc">${esc(L("desc"))}</p>
          <ul class="cert__skills">${(L("skills") || []).map(s => `<li>${esc(s)}</li>`).join("")}</ul>
          ${(c.verify || c.file) ? `<div class="cert__links">
            ${c.verify ? `<a href="${esc(c.verify)}" target="_blank" rel="noopener noreferrer">${App.t("ui.verify")}</a>` : ""}
            ${c.file ? `<a href="${url(c.file)}" target="_blank" rel="noopener">${App.t("ui.pdf")}</a>` : ""}
          </div>` : ""}
        </div>
      </article>`; }).join("");
    App.observeReveal(certGrid);
  }
  if (certGrid) certGrid.addEventListener("click", e => {
    const b = e.target.closest("[data-cert]");
    if (b) App.openLightbox(certItems(), +b.dataset.cert);
  });

  const extra = $("#extraTraining");
  function renderExtra() {
    if (!extra) return;
    const list = (App.lang === "ar" && AR.extraTraining) || D.extraTraining || [];
    if (!list.length) { extra.hidden = true; return; }
    extra.innerHTML = `<span>${App.t("ui.also")}</span><ul>${list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
  }

  /* ---------- Honors (bento gallery) ---------- */
  const honorGrid = $("#honorGrid");
  const honors = D.honors || [];
  const honorItems = () => honors.map((h, i) => {
    const L = f => App.L(h, f, ar("honors", i));
    return { src: h.full || h.img, cap: `${L("title")} — ${L("desc")}` };
  });
  function renderHonors() {
    if (!honorGrid) return;
    // layout hints: first item wide, portrait phone screenshots tall
    const layout = ["honor--wide", "", "honor--tall", "honor--tall", "", "honor--tall", "honor--tall"];
    honorGrid.innerHTML = honors.map((h, i) => {
      const L = f => App.L(h, f, ar("honors", i));
      return `
      <button class="honor reveal ${h.layout != null ? h.layout : (layout[i] || "")}" style="--d:${i % 4}" data-honor="${i}" aria-label="${esc(L("title"))}">
        <img src="${url(h.img)}" alt="${esc(L("title"))}" loading="lazy" decoding="async">
        <span class="honor__overlay">
          <span class="honor__kind">${esc(L("kind"))}</span>
          <h3>${esc(L("title"))}</h3>
          <span class="honor__org">${esc(L("org"))}${L("date") ? " · " + esc(L("date")) : ""}</span>
          <p class="honor__desc">${esc(L("desc"))}</p>
        </span>
      </button>`; }).join("");
    App.observeReveal(honorGrid);
  }
  if (honorGrid) honorGrid.addEventListener("click", e => {
    const b = e.target.closest("[data-honor]");
    if (b) App.openLightbox(honorItems(), +b.dataset.honor);
  });

  /* ---------- Toolbox: logo images, with line icons as fallback ---------- */
  const TOOL_ICONS = {
    phoneDown: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M12 8v6M9.5 11.5 12 14l2.5-2.5M10.5 18.5h3"/>',
    phoneSearch: '<rect x="5" y="2.5" width="9" height="17" rx="2"/><circle cx="16" cy="15" r="3.2"/><path d="m18.4 17.4 2.6 2.6M8 6h3"/>',
    disk: '<ellipse cx="12" cy="6" rx="7" ry="2.6"/><path d="M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6M5 12v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-6"/>',
    layersSearch: '<path d="m3 8 8-4 8 4-8 4-8-4Z"/><path d="m3 12 8 4 3-1.5M3 16l8 4 2-1"/><circle cx="18" cy="16.5" r="2.8"/><path d="m20 18.5 2 2"/>',
    ram: '<rect x="3" y="7" width="18" height="9" rx="1.5"/><path d="M7 10v3M11 10v3M15 10v3M5 16v3M9 16v3M13 16v3M17 16v3"/>',
    packets: '<path d="M2 12h3l2-6 3 12 3-9 2 5 2-2h5"/><rect x="3" y="18.5" width="4" height="2" rx=".5"/><rect x="10" y="18.5" width="4" height="2" rx=".5"/><rect x="17" y="18.5" width="4" height="2" rx=".5"/>',
    shieldPulse: '<path d="M12 3 4.5 6v5.5c0 4.4 3.2 8 7.5 9.5 4.3-1.5 7.5-5.1 7.5-9.5V6L12 3Z"/><path d="M7.5 12h2.5l1.2-2.5 1.8 5 1.2-2.5h2.3"/>',
    hexNodes: '<path d="m12 2.5 3.5 2v4L12 10.5 8.5 8.5v-4l3.5-2ZM6.5 12l3.5 2v4l-3.5 2L3 18v-4l3.5-2ZM17.5 12l3.5 2v4l-3.5 2-3.5-2v-4l3.5-2Z"/>',
    bug: '<rect x="8" y="7" width="8" height="11" rx="4"/><path d="M12 7V4.5M9.5 5 8 3.5M14.5 5 16 3.5M8 11H4.5M8 15H5M16 11h3.5M16 15h3M12 11v7"/>',
    sandbox: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z"/><path d="m10 9.5 5 2.5-5 2.5v-5Z"/>',
    apk: '<path d="M6 2.5h8l4 4v15H6v-19Z"/><path d="M14 2.5v4h4M10.5 12 8.5 14l2 2M13.5 12l2 2-2 2"/>',
    drone: '<circle cx="5.5" cy="5.5" r="2.5"/><circle cx="18.5" cy="5.5" r="2.5"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="m7.3 7.3 2.2 2.2M16.7 7.3l-2.2 2.2M7.3 16.7l2.2-2.2M16.7 16.7l-2.2-2.2"/>',
    flow: '<rect x="2.5" y="4" width="6" height="4.5" rx="1"/><rect x="15.5" y="4" width="6" height="4.5" rx="1"/><rect x="9" y="15.5" width="6" height="4.5" rx="1"/><path d="M8.5 6.2h7M18.5 8.5v3.5H12v3.5M5.5 8.5v3.5H12"/>',
    terminal: '<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="m6.5 9.5 3 2.5-3 2.5M11.5 15h6"/>',
    chipSpark: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M12 9l.9 2.1 2.1.9-2.1.9L12 15l-.9-2.1L9 12l2.1-.9L12 9Z"/>',
    eyeBox: '<path d="M3 7V4h3M18 4h3v3M21 17v3h-3M6 20H3v-3"/><path d="M5 12s2.5-4.5 7-4.5 7 4.5 7 4.5-2.5 4.5-7 4.5S5 12 5 12Z"/><circle cx="12" cy="12" r="2"/>',
    diskSearch: '<path d="M4 4h16v7M4 4v16h7"/><circle cx="11" cy="11" r="3.5"/><circle cx="16.5" cy="16.5" r="3.2"/><path d="m19 19 2.5 2.5"/>',
    rules: '<path d="M5 2.5h10l4 4v15H5v-19Z"/><path d="M8.5 9h4M8.5 13h3M8.5 17h3M13.5 15l1.7 1.7 3-3.2"/>',
    logs: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6.5 8.5h1M10 8.5h7.5M6.5 12h1M10 12h7.5M6.5 15.5h1M10 15.5h4.5"/>',
    modelShield: '<path d="M12 3 4.5 6v5.5c0 4.4 3.2 8 7.5 9.5 4.3-1.5 7.5-5.1 7.5-9.5V6L12 3Z"/><circle cx="12" cy="8.5" r="1.4"/><circle cx="9" cy="14" r="1.4"/><circle cx="15" cy="14" r="1.4"/><path d="m11.3 9.8-1.6 2.9M12.7 9.8l1.6 2.9M10.4 14h3.2"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.8 4.5l-3.6 15"/>',
    fileSearch: '<path d="M18 10V6.5l-4-4H5v19h6"/><path d="M14 2.5v4h4"/><circle cx="15.5" cy="15.5" r="3.5"/><path d="m18.2 18.2 3 3"/>',
    activity: '<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M5.5 13h3l2-5 3 8 2-3h3"/>',
    globeCheck: '<path d="M20.8 10A9 9 0 1 0 12 21"/><path d="M3 12h9M12 3c-5 5-5 13 0 18M12 3c2.3 2.3 3.500 5 3.700 7.500M14 17.500l2.500 2.500 5-5.500"/>',
    radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 18.300 5.700"/><circle cx="12" cy="12" r="1"/><path d="M8.500 15.500h.01"/>',
    lan: '<rect x="8.500" y="3" width="7" height="5" rx="1"/><rect x="2.500" y="16" width="7" height="5" rx="1"/><rect x="14.500" y="16" width="7" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
    target: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.500"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
    proxy: '<rect x="2.500" y="4" width="19" height="16" rx="2"/><path d="M2.500 8.500h19M7 12.500h9M13.500 10.500l2.500 2M17 16.500H8M10.500 18.500 8 16.500"/>',
    browserHook: '<rect x="2.500" y="4" width="19" height="16" rx="2"/><path d="M2.500 8.500h19M13.500 11v4a2.500 2.500 0 0 1-5 0v-1l-1.200 1.200"/>',
    key: '<circle cx="7.500" cy="15.500" r="4.500"/><path d="M10.800 12.200 20 3M16 7l3 3M13.500 9.500l2 2"/>'
  };
  const toolGrid = $("#toolGrid");
  function renderTools() {
    if (!toolGrid || !D.tools) return;
    const names = (App.lang === "ar" && AR.toolNames) || {};
    toolGrid.innerHTML = D.tools.map((g, gi) => `
      <div class="tool-group reveal">
        <h3 class="tool-group__title">${esc((App.lang === "ar" && AR.tools && AR.tools[gi]) || g.group)}</h3>
        <ul class="tool-grid">
          ${g.items.map(t => `
          <li class="tool${t.ai ? " tool--ai" : ""}">
            ${t.logos && t.logos.length
              ? `<span class="tool__logos" aria-hidden="true">${t.logos.map(l => `<span class="tool__logo${l.light ? " tool__logo--light" : ""}"><img src="${url(l.src)}" alt="" loading="lazy" decoding="async"></span>`).join("")}</span>`
              : `<span class="tool__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${TOOL_ICONS[t.icon] || TOOL_ICONS.terminal}</svg></span>`}
            <span class="tool__text">
              <strong>${esc(names[t.name] || t.name)}</strong>
              ${t.usedIn ? `<span class="tool__used">${esc(App.t("ui.usedIn", { x: t.usedIn }))}</span>` : ""}
              ${t.note ? `<span class="tool__used">${esc((App.lang === "ar" && AR.toolNotes && AR.toolNotes[t.name]) || t.note)}</span>` : ""}
            </span>
          </li>`).join("")}
        </ul>
      </div>`).join("");
    App.observeReveal(toolGrid);
  }

  /* ---------- Timeline ---------- */
  const tl = $("#timeline");
  function renderTimeline() {
    if (!tl || !D.timeline) return;
    $$(".tl", tl).forEach(n => n.remove());
    tl.insertAdjacentHTML("beforeend", D.timeline.map((t, i) => {
      const L = f => App.L(t, f, ar("timeline", i));
      return `
      <li class="tl ${i % 2 ? "reveal-left" : "reveal-right"}" data-t="${esc(t.type)}">
        <span class="tl__dot" aria-hidden="true"></span>
        <div class="tl__card">
          <div class="tl__head"><span class="tl__date">${esc(L("date"))}</span><span class="tl__evt">${App.t("tl." + t.type)}</span></div>
          <h3>${esc(L("title"))}</h3>
          <p class="tl__org">${esc(L("org"))}</p>
          <p class="tl__desc">${esc(L("desc"))}</p>
        </div>
      </li>`; }).join(""));
    App.observeReveal(tl);
  }

  function renderAll() { renderCerts(); renderExtra(); renderHonors(); renderTools(); renderTimeline(); }
  renderAll();
  App.initTimelineFill();
  App.onLang(renderAll);
})();
