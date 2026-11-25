/* =====================================================================
   animations.js — neural-network canvas, hex column, split text,
   typing line, scroll reveal, counters, timeline progress
   ===================================================================== */
(() => {
  "use strict";
  const { $, $$, reducedMotion } = window.App;

  /* ---------- Neural / evidence network (canvas) ---------- */
  function Network(canvas, opts = {}) {
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const o = Object.assign({ density: 22000, maxDist: 140, mouseDist: 160, speed: .12, interactive: false }, opts);
    let w, h, dpr, nodes = [], packets = [], raf = null, visible = true;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(24, Math.min(120, Math.round((w * h) / o.density * (w < 720 ? .55 : 1))));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * o.speed, vy: (Math.random() - .5) * o.speed,
        r: Math.random() * 1.8 + .8, hub: Math.random() < .08, ai: Math.random() < .3
      }));
      packets = [];
    };

    const step = () => {
      ctx.clearRect(0, 0, w, h);
      // links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < o.maxDist) {
            const alpha = (1 - d / o.maxDist) * .35;
            ctx.strokeStyle = (a.ai && b.ai) ? `rgba(46,196,182,${alpha})` : `rgba(255,107,0,${alpha})`;
            ctx.lineWidth = .8;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            // occasionally emit a data packet along the edge
            if (!reducedMotion && packets.length < 18 && Math.random() < .0009) packets.push({ a, b, t: 0 });
          }
        }
        // mouse connections
        if (o.interactive) {
          const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (md < o.mouseDist) {
            ctx.strokeStyle = `rgba(255,140,51,${(1 - md / o.mouseDist) * .7})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
            // gentle attraction
            a.vx += (mouse.x - a.x) * .00003; a.vy += (mouse.y - a.y) * .00003;
          }
        }
      }
      // packets
      packets = packets.filter(p => {
        p.t += .012;
        const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = p.a.ai ? "rgba(160,240,232,.95)" : "rgba(255,200,150,.95)";
        ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
        return p.t < 1;
      });
      // nodes
      for (const n of nodes) {
        if (!reducedMotion) {
          n.x += n.vx; n.y += n.vy;
          n.vx *= .999; n.vy *= .999;
          if (Math.abs(n.vx) < .05) n.vx += (Math.random() - .5) * .02;
          if (Math.abs(n.vy) < .05) n.vy += (Math.random() - .5) * .02;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        ctx.fillStyle = n.hub ? (n.ai ? "#2EC4B6" : "#FF6B00") : (n.ai ? "rgba(46,196,182,.85)" : "rgba(255,150,80,.85)");
        if (n.hub) { ctx.shadowColor = n.ai ? "#2EC4B6" : "#FF6B00"; ctx.shadowBlur = 12; }
        ctx.beginPath(); ctx.arc(n.x, n.y, n.hub ? n.r + 1.6 : n.r, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }
      if (!reducedMotion && visible) raf = requestAnimationFrame(step);
    };

    resize(); step();
    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if (reducedMotion) step(); }, 150); });
    if (o.interactive) {
      const host = canvas.parentElement;
      host.addEventListener("mousemove", e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
      host.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
    }
    // pause when off-screen
    if ("IntersectionObserver" in window && !reducedMotion) {
      new IntersectionObserver(([en]) => {
        visible = en.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(step);
        if (!visible && raf) { cancelAnimationFrame(raf); raf = null; }
      }).observe(canvas);
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && raf) { cancelAnimationFrame(raf); raf = null; }
      else if (!document.hidden && visible && !raf && !reducedMotion) raf = requestAnimationFrame(step);
    });
  }

  Network($("#networkCanvas"));
  
  /* ---------- Hero: threat-intelligence globe (dot sphere + attack arcs) ---------- */
  (function globe() {
    const cv = $("#globeCanvas");
    if (!cv || !cv.getContext) return;
    const ctx = cv.getContext("2d");
    const TILT = -0.38, D2R = Math.PI / 180;
    const N = 1100, pts = [];
    for (let i = 0; i < N; i++) {                      // Fibonacci sphere
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    const city = (lat, lon) => { lat *= D2R; lon *= D2R; return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)]; };
    const HOME = city(24.7, 46.7);                      // Riyadh
    const NODES = [[51.5, -0.1], [40.7, -74], [1.35, 103.8], [55.7, 37.6], [-23.5, -46.6], [35.7, 139.7], [-26.2, 28], [-33.9, 151.2], [50.1, 8.7], [39.9, 116.4], [25.2, 55.3], [19.4, -99.1], [52.5, 13.4], [37.6, 127], [30, 31.2], [6.5, 3.4]].map(c => city(c[0], c[1]));
    let W, H, R, cx, cy, dpr, rot = 0.9, arcs = [], last = 0, raf = null, visible = true;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const b = cv.getBoundingClientRect(); W = b.width; H = b.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(W, H) * 0.38; cx = W / 2; cy = H / 2;
    };
    const proj = (v, lift = 0) => {                     // rotate (Y then tilt X), orthographic
      const cr = Math.cos(rot), sr = Math.sin(rot);
      let x = v[0] * cr + v[2] * sr, z = -v[0] * sr + v[2] * cr, y = v[1];
      const ct = Math.cos(TILT), st = Math.sin(TILT);
      const y2 = y * ct - z * st, z2 = y * st + z * ct;
      const k = 1 + lift;
      return [cx + x * R * k, cy - y2 * R * k, z2];
    };
    const slerp = (a, b, t) => {
      const d = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) || 1e-6;
      const s1 = Math.sin((1 - t) * d) / Math.sin(d), s2 = Math.sin(t * d) / Math.sin(d);
      return [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
    };
    const spawn = () => {
      const toHome = Math.random() < .55;
      const a = NODES[Math.floor(Math.random() * NODES.length)];
      let b = toHome ? HOME : NODES[Math.floor(Math.random() * NODES.length)];
      if (a === b) b = HOME;
      arcs.push({ a, b, t: 0, hot: toHome, life: 0 });
    };
    const light = () => document.documentElement.dataset.theme === "light";

    const draw = (dt) => {
      if (!W || !H) return;
      ctx.clearRect(0, 0, W, H);
      const L = light();
      // halo + rim
      const g = ctx.createRadialGradient(cx, cy, R * .7, cx, cy, R * 1.35);
      g.addColorStop(0, L ? "rgba(14,140,128,.10)" : "rgba(46,196,182,.10)"); g.addColorStop(1, "rgba(46,196,182,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = L ? "rgba(11,18,32,.12)" : "rgba(148,163,184,.18)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      // dots
      for (const p of pts) {
        const [x, y, z] = proj(p);
        if (z < -0.15) continue;
        const a = z > 0 ? .35 + z * .65 : .08;
        ctx.fillStyle = L ? `rgba(30,41,59,${a * .6})` : `rgba(170,184,204,${a * .95})`;
        ctx.fillRect(x - 1, y - 1, z > 0 ? 2 : 1.2, z > 0 ? 2 : 1.2);
      }
      // nodes
      for (const n of NODES) { const [x, y, z] = proj(n); if (z > 0) { ctx.fillStyle = L ? "rgba(11,18,32,.45)" : "rgba(226,232,240,.55)"; ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 6.3); ctx.fill(); } }
      // arcs
      const SEG = 40;
      arcs.forEach(arc => {
        arc.t = Math.min(1, arc.t + dt / 1500); if (arc.t >= 1) arc.life += dt;
        const head = arc.t, tail = Math.max(0, arc.t - .45 - arc.life / 900);
        const col = arc.hot ? "255,107,0" : (L ? "14,140,128" : "46,196,182");
        ctx.lineWidth = 2; ctx.lineCap = "round";
        let prev = null;
        for (let i = 0; i <= SEG; i++) {
          const t = tail + (head - tail) * (i / SEG);
          const p = proj(slerp(arc.a, arc.b, t), Math.sin(Math.PI * t) * .22);
          if (prev && p[2] > -0.05 && prev[2] > -0.05) {
            ctx.strokeStyle = `rgba(${col},${.15 + .75 * (i / SEG)})`;
            ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
          }
          prev = p;
        }
        if (arc.t < 1 && prev && prev[2] > 0) { ctx.fillStyle = `rgba(${col},1)`; ctx.beginPath(); ctx.arc(prev[0], prev[1], 2.6, 0, 6.3); ctx.fill(); }
        if (arc.t >= 1) {                                  // impact ring
          const [x, y, z] = proj(arc.b);
          if (z > 0) { const k = Math.min(1, arc.life / 700); ctx.strokeStyle = `rgba(${col},${1 - k})`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x, y, 3 + k * 14, 0, 6.3); ctx.stroke(); }
        }
      });
      arcs = arcs.filter(a => a.life < 900);
      // home: Riyadh
      const [hx, hy, hz] = proj(HOME);
      if (hz > 0) {
        const pulse = (performance.now() % 2000) / 2000;
        ctx.strokeStyle = L ? `rgba(14,140,128,${1 - pulse})` : `rgba(46,196,182,${1 - pulse})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(hx, hy, 4 + pulse * 16, 0, 6.3); ctx.stroke();
        ctx.fillStyle = L ? "#0E8C80" : "#2EC4B6"; ctx.beginPath(); ctx.arc(hx, hy, 3.6, 0, 6.3); ctx.fill();
      }
    };

    const loop = now => {
      const dt = Math.min(50, now - (last || now)); last = now;
      rot += dt * 0.00009;
      if (Math.random() < dt / 380 && arcs.length < 9) spawn();
      draw(dt);
      if (visible) raf = requestAnimationFrame(loop); else raf = null;
    };

    size();
    window.addEventListener("resize", () => { size(); if (reducedMotion) draw(0); });
    if (reducedMotion) {
      for (let i = 0; i < 4; i++) { spawn(); arcs[i].t = 1; }
      arcs.forEach(a => (a.life = 0)); draw(0); return;
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) { last = 0; raf = requestAnimationFrame(loop); } }).observe(cv);
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) { visible = false; } else { visible = true; if (!raf) { last = 0; raf = requestAnimationFrame(loop); } } });
    for (let i = 0; i < 4; i++) { spawn(); arcs[i].t = Math.random() * .8; }
    raf = requestAnimationFrame(loop);
  })();

  /* ---------- Hex dump column (hero) ---------- */
  const hexCol = $("#hexColumn");
  if (hexCol) {
    const hex = () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0").toUpperCase();
    const line = i => `${(i * 16).toString(16).padStart(8, "0").toUpperCase()}  ${Array.from({ length: 4 }, hex).join(" ")}`;
    let offset = 0x4D5A;
    const rows = 60;
    let lines = Array.from({ length: rows }, (_, i) => line(offset + i));
    // first bytes of a PE header, as a nod to real artifacts
    lines[6] = "00000000  4D 5A 90 00";
    hexCol.textContent = lines.join("\n");
    if (!reducedMotion) {
      setInterval(() => {
        offset++;
        lines.shift(); lines.push(line(offset + rows));
        hexCol.textContent = lines.join("\n");
      }, 140);
    }
  }

  /* ---------- Split hero title into characters ---------- */
  $$("[data-split]").forEach(el => {
    const text = el.textContent;
    el.textContent = "";
    el.setAttribute("aria-hidden", "true");
    [...text].forEach((ch, i) => {
      const s = document.createElement("span");
      s.className = "char";
      s.style.setProperty("--i", i + (el.classList.contains("split--outline") ? 5 : 0));
      s.textContent = ch;
      el.appendChild(s);
    });
  });

  /* ---------- Typing line (decorative) ---------- */
  const typeEl = $("#typeLine");
  const phrases = [
    "acquire  ->  verify sha256  ->  preserve chain of custody",
    "map behaviour to MITRE ATT&CK",
    "reconstruct the timeline, event by event",
    "detect prompt injection before the agent acts",
    "every flight leaves a trace"
  ];
  if (typeEl) {
    if (reducedMotion) typeEl.textContent = phrases[0];
    else {
      let p = 0, c = 0, del = false;
      const type = () => {
        const s = phrases[p];
        typeEl.textContent = s.slice(0, c);
        if (!del && c < s.length) { c++; setTimeout(type, 38 + Math.random() * 40); }
        else if (!del) { del = true; setTimeout(type, 1900); }
        else if (c > 0) { c--; setTimeout(type, 16); }
        else { del = false; p = (p + 1) % phrases.length; setTimeout(type, 350); }
      };
      setTimeout(type, 1400);
    }
  }

  /* ---------- Scroll reveal (exposed for dynamically added nodes) ---------- */
  let revealIO = null;
  if ("IntersectionObserver" in window) {
    revealIO = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); }
      });
    }, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  }
  window.App.observeReveal = (ctx = document) => {
    $$(".reveal, .reveal-left, .reveal-right, .img-reveal", ctx).forEach(el => {
      if (el.dataset.obs) return;
      el.dataset.obs = "1";
      if (revealIO) revealIO.observe(el); else el.classList.add("is-in");
    });
  };
  window.App.observeReveal();

  /* ---------- Counters ---------- */
  const counters = $$("[data-count]");
  const D = window.PORTFOLIO || {};
  counters.forEach(el => { if (el.dataset.from && D[el.dataset.from]) el.dataset.count = D[el.dataset.from].length; });
  const runCount = el => {
    const end = +el.dataset.count;
    if (reducedMotion) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1400;
    const f = t => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
    }), { threshold: .6 });
    counters.forEach(c => cio.observe(c));
  } else counters.forEach(c => (c.textContent = c.dataset.count));

  /* ---------- Timeline fill on scroll ---------- */
  window.App.initTimelineFill = () => {
    const tl = $("#timeline"), fill = $(".timeline__fill");
    if (!tl || !fill) return;
    const update = () => {
      const r = tl.getBoundingClientRect();
      const vh = window.innerHeight;
      const k = Math.min(1, Math.max(0, (vh * .6 - r.top) / r.height));
      fill.style.transform = `scaleY(${k})`;
      $$(".tl", tl).forEach(item => {
        const ir = item.getBoundingClientRect();
        item.classList.toggle("is-lit", ir.top < vh * .6);
      });
    };
    window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  };

  /* ---------- Skill card spotlight follows the mouse ---------- */
  $$(".skill-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
})();
