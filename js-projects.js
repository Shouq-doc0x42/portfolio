/* =====================================================================
   projects.js — featured spotlight, evidence-card gallery, filtering,
   project detail modal
   ===================================================================== */
(() => {
  "use strict";
  const { $, $$, esc, url } = window.App;
  const App = window.App;
  const AR = (App.AR && App.AR.projects) || {};
  const F = (p, field) => App.L(p, field, AR[p.id]);
  const cat = c => App.t("cat." + c);
  /* translated list helpers: images captions, stats labels, link labels */
  const caps = p => (p.images || []).map((im, i) => ({ ...im, cap: (App.lang === "ar" && AR[p.id] && AR[p.id].captions && AR[p.id].captions[i]) || im.cap }));
  const statsOf = p => (p.stats || []).map(([n, l], i) => [n, (App.lang === "ar" && AR[p.id] && AR[p.id].stats && AR[p.id].stats[i]) || l]);
  const linksOf = p => (p.links || []).map((l, i) => ({ ...l, label: (App.lang === "ar" && AR[p.id] && AR[p.id].links && AR[p.id].links[i]) || l.label }));
  const projects = (window.PORTFOLIO && window.PORTFOLIO.projects) || [];
  const grid = $("#projectGrid");
  const spot = $("#spotlight");
  if (!grid) return;


  /* CSS/SVG placeholders — clearly labelled as category art, not screenshots */
  const PLACEHOLDERS = {
    intel: `<svg viewBox="0 0 200 120" aria-hidden="true">
      <circle cx="30" cy="60" r="7" class="f"/><circle cx="85" cy="30" r="6"/><circle cx="85" cy="90" r="6"/>
      <circle cx="140" cy="60" r="7"/><circle cx="180" cy="25" r="5"/><circle cx="180" cy="95" r="5"/>
      <path d="M36 57 79 32M36 63 79 88M91 32 133 57M91 88 133 63M146 57 175 28M146 63 175 92"/>
      <text x="64" y="117" class="t">TA → TTP → IOC</text></svg>`,
    chain: `<svg viewBox="0 0 200 120" aria-hidden="true">
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${6 + i * 27}" y="45" width="22" height="30" rx="3" ${i === 6 ? 'class="f"' : ""}/>`).join("")}
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${28 + i * 27} 60h5"/>`).join("")}
      <text x="40" y="100" class="t">RECON ··· ACTIONS</text></svg>`
  };

  const media = (p, cls = "") => p.cover
    ? `<img src="${url(p.cover)}" alt="${esc(p.title)} — screenshot" loading="lazy" decoding="async" class="${cls}">`
    : `<div class="ph">${PLACEHOLDERS[p.placeholder] || PLACEHOLDERS.intel}<span class="ph__label">${App.t("ui.illus")}</span></div>`;

  /* PDF report: one cover thumbnail that opens the PDF in a new tab */
  const pdfThumb = p => `<a class="pdf-thumb" href="${url(p.pdf.src)}" target="_blank" rel="noopener" aria-label="${App.t("ui.openPdf").replace(" ↗", "")}: ${esc(F(p, "title"))}">
      <img src="${url(p.cover)}" alt="" loading="lazy" decoding="async"></a>`;

  /* ---------- spotlight (first featured project) ---------- */
  const featured = projects.find(p => p.featured);
  function render() {
  if (spot && featured) {
    spot.innerHTML = `
      <article class="spot reveal">
        <div class="spot__media" role="button" tabindex="0" aria-label="View ${esc(featured.title)} screenshots" data-gallery="${esc(featured.id)}">
          <span class="spot__label">${App.t("ui.featured")}</span>
          ${media(featured)}
        </div>
        <div class="spot__body">
          <span class="spot__case">${featured.category.map(cat).join(" · ")} · ${esc(F(featured, "year"))}</span>
          <h3 class="spot__title">${esc(F(featured, "title"))}</h3>
          <p class="spot__sub">${esc(F(featured, "subtitle"))}</p>
          <p class="spot__summary">${esc(F(featured, "summary"))}</p>
          <div class="spot__stats">${statsOf(featured).map(([n, l]) => `<div><strong>${esc(n)}</strong><span>${esc(l)}</span></div>`).join("")}</div>
          <div class="spot__actions">
            <button class="btn btn--primary btn--sm magnetic" data-open="${esc(featured.id)}">${App.t("ui.view")}</button>
            ${linksOf(featured).slice(0, 1).map(l => `<a class="btn btn--ghost btn--sm magnetic" href="${url(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}
          </div>
        </div>
      </article>`;
  }

  /* ---------- evidence cards ---------- */
  grid.innerHTML = projects.filter(p => p !== featured).map((p, i) => `
    <article class="evidence reveal" style="--d:${i % 3}" data-cats="${esc(p.category.join(" "))}">
      <div class="evidence__media${p.doc ? " evidence__media--doc" : ""}${p.pdf ? " evidence__media--pdf" : ""}">${p.pdf ? pdfThumb(p) : media(p)}${p.video ? `<span class="media-badge">${App.t("ui.demo")}</span>` : ""}${p.doc ? `<span class="media-badge">${App.t("ui.guide")} · ${(p.images || []).length} ${App.lang === "ar" ? "صفحة" : "pages"}</span>` : ""}${p.pdf ? `<span class="media-badge">${App.t("ui.report")} · ${App.t("ui.pages", { n: p.pdf.pages })}</span>` : ""}</div>
      <div class="evidence__body">
        <p class="evidence__meta">${p.category.map(c => `<b class="${c === "ai-security" ? "ai" : ""}">${cat(c)}</b>`).join(" · ")} <span>${esc(F(p, "year"))}</span></p>
        <h3>${esc(F(p, "title"))}</h3>
        <p class="evidence__sub">${esc(F(p, "subtitle"))}</p>
        <p class="evidence__summary">${esc(F(p, "summary"))}</p>
        <ul class="tags">${p.tech.slice(0, 5).map(t => `<li>${esc(t)}</li>`).join("")}${p.tech.length > 5 ? `<li>+${p.tech.length - 5}</li>` : ""}</ul>
        <button class="evidence__open" data-open="${esc(p.id)}" aria-label="${App.t(p.doc ? "ui.read" : "ui.view")}: ${esc(F(p, "title"))}">${App.t(p.doc ? "ui.read" : "ui.view")}</button>
      </div>
    </article>`).join("");

  window.App.observeReveal(spot);
  window.App.observeReveal(grid);
  }
  render();

  /* ---------- filtering (featured project counts too) ---------- */
  const countEl = $("#projectCount");
  const updateCount = (shown) => { if (countEl) countEl.textContent = App.t("ui.count", { a: shown, b: projects.length }); };
  updateCount(projects.length);

  $$(".filter").forEach(btn => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    $$(".filter").forEach(b => { const on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
    let shown = 0;
    $$(".evidence", grid).forEach(card => {
      const match = f === "all" || card.dataset.cats.split(" ").includes(f);
      if (match) shown++;
      card.classList.add("is-filtering");
      setTimeout(() => {
        card.classList.toggle("is-hidden", !match);
        requestAnimationFrame(() => card.classList.remove("is-filtering"));
        card.classList.add("is-in");
      }, 180);
    });
    const featMatch = featured && (f === "all" || featured.category.includes(f));
    if (spot) spot.style.display = featMatch ? "" : "none";
    updateCount(shown + (featMatch ? 1 : 0));
  }));

  /* ---------- modal ---------- */
  const modal = $("#projectModal");
  const body = $("#modalBody");
  let lastFocus = null, untrap = null, currentId = null, galleryKeys = null;

  const list = arr => `<ul class="m-list">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;

  function open(id) {
    const p = projects.find(x => x.id === id);
    if (!p) return;
    lastFocus = document.activeElement;
    currentId = p.id;
    const imgs = caps(p);
    const impl = F(p, "implementation") || [];
    const outcomes = F(p, "outcomes") || [];
    body.innerHTML = `
      <div class="m-hero">
        <span class="m-case">${p.category.map(cat).join(" · ")} · ${esc(F(p, "year"))}</span>
        <h2 class="m-title" id="modalTitle">${esc(F(p, "title"))}</h2>
        <p class="m-sub">${esc(F(p, "subtitle"))}</p>
      </div>
      ${p.video ? `
      <div class="m-video">
        <video controls playsinline muted loop preload="metadata" poster="${url(p.video.poster)}" aria-label="${esc(F({ v: p.video.cap }, "v", { v: AR[p.id] && AR[p.id].videoCap }))}">
          <source src="${url(p.video.src)}" type="video/mp4">
        </video>
        <p class="m-gallery__cap">${esc(F({ v: p.video.cap }, "v", { v: AR[p.id] && AR[p.id].videoCap }))}</p>
      </div>` : ""}
      ${imgs.length ? `
      <div class="m-gallery${p.doc ? " m-gallery--doc" : ""}">
        <div class="m-gallery__stage">
          <div class="m-gallery__main" role="button" tabindex="0" aria-label="Open image full screen" data-gallery="${esc(p.id)}" data-index="0">
            <img id="mMainImg" src="${url(imgs[0].src)}" alt="${esc(imgs[0].cap)}">
          </div>
          ${imgs.length > 1 ? `
          <button class="m-nav m-nav--prev" data-step="-1" aria-label="${App.t("ui.prev")}">‹</button>
          <button class="m-nav m-nav--next" data-step="1" aria-label="${App.t("ui.next")}">›</button>` : ""}
        </div>
        <p class="m-gallery__cap"><span id="mCap">${esc(imgs[0].cap)}</span>${imgs.length > 1 && !p.doc ? ` <span class="m-count" id="mCount">${App.t("ui.page", { a: 1, b: imgs.length })}</span>` : ""}</p>
        ${imgs.length > 1 ? `<div class="m-thumbs">${imgs.map((im, i) => `<button class="${i ? "" : "is-active"}" data-thumb="${i}" aria-label="${esc(im.cap)}"><img src="${url(im.thumb || im.src)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      </div>` : p.pdf ? `
      <div class="m-report">
        ${pdfThumb(p)}
        <div class="m-report__info">
          <p>${App.t("ui.report")} · ${App.t("ui.pages", { n: p.pdf.pages })}</p>
          <a class="btn btn--primary btn--sm" href="${url(p.pdf.src)}" target="_blank" rel="noopener">${App.t("ui.openPdf")}</a>
        </div>
      </div>` : `
      <div class="m-gallery"><div class="m-gallery__main" style="cursor:default">${media(p)}</div>
      <p class="m-gallery__cap">${App.t("ui.noshots")}</p></div>`}
      <div class="m-grid">
        <div>
          <div class="m-block"><h4>${App.t("ui.overview")}</h4><p>${esc(F(p, "summary"))}</p></div>
          <div class="m-block"><h4>${App.t("ui.problem")}</h4><p>${esc(F(p, "problem"))}</p></div>
          <div class="m-block"><h4>${App.t("ui.impl")}</h4>
            ${list(impl.slice(0, 3))}
            ${impl.length > 3 ? `<details class="m-expand"><summary>${App.t("ui.more", { n: impl.length - 3 })}</summary>${list(impl.slice(3))}</details>` : ""}
          </div>
          ${F(p, "note") ? `<p class="m-note">${esc(F(p, "note"))}</p>` : ""}
        </div>
        <aside class="m-side">
          <div class="m-block"><h4>${App.t("ui.tech")}</h4><ul class="tags">${p.tech.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
          ${F(p, "contribution") ? `<div class="m-block"><h4>${App.t("ui.contrib")}</h4><p>${esc(F(p, "contribution"))}</p></div>` : ""}
          ${outcomes.length ? `<div class="m-block"><h4>${App.t("ui.outcomes")}</h4><ul class="m-out">${outcomes.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>` : ""}
          ${linksOf(p).length ? `<div class="m-block"><h4>${App.t("ui.links")}</h4><div class="m-links">${linksOf(p).map(l => `<a class="btn btn--ghost btn--sm" href="${url(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div></div>` : ""}
        </aside>
      </div>`;

    // gallery: thumbnails, prev/next buttons and arrow keys switch the main image
    let cur = 0;
    const setImg = i => {
      if (!imgs.length) return;
      cur = (i + imgs.length) % imgs.length;
      const main = $("#mMainImg", body);
      main.src = url(imgs[cur].src); main.alt = imgs[cur].cap;
      $("#mCap", body).textContent = imgs[cur].cap;
      const cnt = $("#mCount", body); if (cnt) cnt.textContent = App.t("ui.page", { a: cur + 1, b: imgs.length });
      $(".m-gallery__main", body).dataset.index = cur;
      $$("[data-thumb]", body).forEach((x, k) => x.classList.toggle("is-active", k === cur));
      const tb = $$("[data-thumb]", body)[cur]; if (tb) tb.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (p.doc && imgs[cur + 1]) { const pre = new Image(); pre.src = url(imgs[cur + 1].src); }
    };
    $$("[data-thumb]", body).forEach(b => b.addEventListener("click", () => setImg(+b.dataset.thumb)));
    $$("[data-step]", body).forEach(b => b.addEventListener("click", e => { e.stopPropagation(); setImg(cur + (+b.dataset.step) * (App.lang === "ar" && !p.doc ? 1 : 1)); }));
    galleryKeys = e => {
      if (!$("#lightbox").hidden || imgs.length < 2) return;
      if (e.target.closest && e.target.closest("video")) return;
      const fwd = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      const back = fwd === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
      if (e.key === fwd) { e.preventDefault(); setImg(cur + 1); }
      if (e.key === back) { e.preventDefault(); setImg(cur - 1); }
    };

    modal.hidden = false;
    window.App.lockScroll(true);
    $(".modal__panel", modal).scrollTop = 0;
    $(".modal__close", modal).focus();
    if (untrap) untrap();
    untrap = window.App.trapFocus(modal);
    history.replaceState(null, "", "#project-" + p.id);
  }

  function close() {
    if (modal.hidden) return;
    currentId = null;
    const v = $("video", modal); if (v) v.pause();
    modal.hidden = true;
    window.App.lockScroll(false);
    if (untrap) untrap();
    history.replaceState(null, "", "#projects");
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", e => {
    const openBtn = e.target.closest("[data-open]");
    if (openBtn) { open(openBtn.dataset.open); return; }
    if (e.target.closest("[data-close]")) close();
    const gal = e.target.closest("[data-gallery]");
    if (gal) {
      const p = projects.find(x => x.id === gal.dataset.gallery);
      if (p && p.images && p.images.length && window.App.openLightbox) {
        window.App.openLightbox(caps(p).map(i => ({ src: i.src, cap: `${F(p, "title")} — ${i.cap}` })), +(gal.dataset.index || 0));
      }
    }
  });
  document.addEventListener("keydown", e => {
    if (!modal.hidden && galleryKeys) galleryKeys(e);
    const g = e.target.closest && e.target.closest("[data-gallery]");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); g.click(); }
    if (e.key === "Escape" && !modal.hidden && $("#lightbox").hidden) close();
  });

  App.onLang(() => {
    render();
    const active = $(".filter.is-active");
    if (active && active.dataset.filter !== "all") active.click(); else updateCount(projects.length);
    if (currentId && !modal.hidden) { const keep = lastFocus; open(currentId); lastFocus = keep; }
  });

  window.App.openProject = open;
  window.App.closeProject = close;

  // deep link: index.html#project-hudhud
  const m = location.hash.match(/^#project-(.+)$/);
  if (m) setTimeout(() => open(m[1]), 400);
})();
