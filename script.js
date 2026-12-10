/* TV Ingeniería · «Plano vivo» — script.js
   Sin librerías externas. Todo el contenido es visible sin JS; aquí solo se mejora. */

// ---- Datos editables (única fuente) ----
const WHATSAPP_NUMBER = "525591969662"; // si queda vacío, se ocultan botón, CTA y envío
const BRAND = "TV Ingeniería";

(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HOVER = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const rnd = (n) => Math.floor(Math.random() * n);

  root.classList.add("js");

  /* ---------- WhatsApp ---------- */
  const waHref = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  if (!WHATSAPP_NUMBER) {
    root.classList.add("no-wa");
  } else {
    $$("[data-wa]").forEach((a) => {
      a.href = waHref(a.dataset.wa);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
  }

  /* ---------- Cargador «cierre de interruptor» ---------- */
  const L = $("#loader");
  const lc = $("#lcount");
  let loaded = document.readyState === "complete";
  addEventListener("load", () => { loaded = true; geoReveal(); setTimeout(geoReveal, 300); });
  let opened = false;
  function finishLoader() {
    if (opened) return;
    opened = true;
    if (lc) lc.textContent = "100";
    L.classList.add("on", "flash");
    setTimeout(() => { L.classList.add("open"); root.classList.add("ready"); }, RM ? 0 : 80);
    setTimeout(() => L.classList.add("done"), RM ? 50 : 760);
  }
  if (RM) {
    setTimeout(finishLoader, 300);
  } else {
    const T0 = performance.now(), DUR = 1200;
    const step = (now) => {
      if (opened) return;
      const t = clamp((now - T0) / DUR);
      const pct = Math.floor((1 - Math.pow(1 - t, 3)) * 100);
      if (lc) lc.textContent = String(pct).padStart(3, "0");
      if (pct >= 70) L.classList.add("on");
      if (t >= 1 && (loaded || now - T0 >= 1700)) return finishLoader();
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(finishLoader, 1700);
  }
  setTimeout(() => root.classList.add("ready"), 2400); // respaldo del arranque del hero
  setTimeout(() => L && L.classList.add("done"), 2600);

  /* ---------- Revelados con respaldo por geometría ---------- */
  const rvEls = $$(".rv, [data-io]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rvEls.forEach((el) => io.observe(el));
  } else {
    rvEls.forEach((el) => el.classList.add("in"));
  }
  function geoReveal() {
    const vh = innerHeight;
    rvEls.forEach((el) => {
      if (el.classList.contains("in")) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > 0) el.classList.add("in");
    });
  }
  setTimeout(geoReveal, 2000);

  /* ---------- Manifiesto: palabras ---------- */
  const words = [];
  const mt = $("[data-words]");
  if (mt) {
    [...mt.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.append(t); return; }
          const s = document.createElement("span");
          s.className = "wd"; s.textContent = t; frag.append(s); words.push(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) { n.classList.add("wd"); words.push(n); }
    });
  }

  /* ---------- Referencias ---------- */
  const header = $(".site-header");
  const bar = $("#progress");
  const scr = $$("[data-scrub]");
  const frames = $$(".frame");
  const track = $("#track");
  const gcount = $("#gcount");
  const openTxt = $("#opentxt");
  const lotoEl = $("#loto");
  const lsteps = $$(".ls");
  const steps = $$(".step");
  const diagGroups = $$(".uni g[data-step]");
  const nodes = $$(".nodes b");
  const diagCap = $("#diagcap");
  const stepNames = ["Diseño y proyecto", "Trámites y gestoría", "Ejecución", "Mantenimiento eléctrico industrial"];
  const pcards = $$(".pcard");
  const railLinks = $$("#rail a");
  const railSecs = railLinks.map((a) => $(a.getAttribute("href")));
  let pcTop = [];
  function calcStack() { pcTop = pcards.map((c) => parseFloat(getComputedStyle(c).top) || 0); }
  calcStack();

  /* ---------- Motor de scroll (un solo rAF) ---------- */
  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  function update() {
    ticking = false;
    const vh = innerHeight, vw = innerWidth, sy = scrollY;

    header.classList.toggle("scrolled", sy > 80);
    const max = document.documentElement.scrollHeight - vh;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? clamp(sy / max).toFixed(4) : 0})`;

    // sección activa (riel)
    let act = 0;
    railSecs.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= vh * 0.4) act = i; });
    railLinks.forEach((a, i) => a.classList.toggle("act", i === act));

    // progreso por elemento
    scr.forEach((el) => {
      const r = el.getBoundingClientRect();
      let p;
      if (el.dataset.scrub === "sticky") {
        const span = r.height - vh;
        p = span > 0 ? clamp(-r.top / span) : 0;
      } else {
        p = clamp((vh - r.top) / (vh + r.height));
      }
      el.style.setProperty("--p", p.toFixed(4));
      const near = r.bottom > -vh && r.top < vh * 2;
      if (!near) return;

      if (el.id === "manifiesto" && words.length) {
        const n = words.length;
        words.forEach((w, i) => {
          const t = clamp((p * 1.12 * n - i) / 3);
          w.style.opacity = (0.15 + 0.85 * t).toFixed(3);
        });
        const m = $$("mark", el);
        m.forEach((k) => k.classList.toggle("on", p > 0.9));
      } else if (el.id === "obra" && track) {
        const dist = Math.max(0, track.scrollWidth - vw);
        track.style.setProperty("--tx", `${(-p * dist).toFixed(1)}px`);
        let best = 0, bd = 1e9;
        frames.forEach((f, i) => {
          const fr = f.getBoundingClientRect();
          const d = Math.abs(fr.left + fr.width / 2 - vw / 2);
          f.style.setProperty("--c", clamp(1 - d / (vw * 0.45)).toFixed(3));
          if (d < bd) { bd = d; best = i; }
        });
        if (gcount) gcount.textContent = String(best + 1).padStart(2, "0");
      } else if (el.id === "cobertura") {
        const e = RM ? 1 : Math.min(1, p * 1.7);
        el.style.setProperty("--e", e.toFixed(4));
        if (openTxt) openTxt.classList.toggle("on", RM || p > 0.55);
      } else if (el === lotoEl) {
        el.style.setProperty("--k", clamp(p * 1.6).toFixed(3));
        lsteps.forEach((s) => s.classList.toggle("on", p >= parseFloat(s.dataset.at)));
      }
    });

    // pasos del diagrama eléctrico
    if (steps.length) {
      const first = steps[0].getBoundingClientRect();
      let a = 0;
      if (first.top < vh * 0.7) {
        a = steps.length;
        for (let i = 0; i < steps.length; i++) {
          if (steps[i].getBoundingClientRect().bottom > vh * 0.5) { a = i + 1; break; }
        }
      }
      steps.forEach((s, i) => s.classList.toggle("act", i + 1 === Math.max(1, a)));
      diagGroups.forEach((g) => g.classList.toggle("on", Number(g.dataset.step) <= a));
      nodes.forEach((b) => b.classList.toggle("on", Number(b.dataset.n) <= a));
      if (diagCap && a > 0) diagCap.textContent = `Paso ${a} · ${stepNames[a - 1]}`;
    }

    // pila de tarjetas
    pcards.forEach((c, i) => {
      const next = pcards[i + 1];
      if (!next) return;
      const h = c.offsetHeight;
      const nt = next.getBoundingClientRect().top;
      const s = clamp((pcTop[i] + h + 18 - nt) / h);
      c.style.setProperty("--s", s.toFixed(3));
    });

    geoReveal();
  }
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", () => { calcStack(); req(); });
  update();
  setTimeout(update, 600);

  /* ---------- Menú móvil ---------- */
  const burger = $("#burger");
  if (burger) {
    const setMenu = (open) => {
      header.classList.toggle("menu", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      document.body.style.overflow = open ? "hidden" : "";
    };
    burger.addEventListener("click", () => setMenu(!header.classList.contains("menu")));
    $$("#mnav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    addEventListener("resize", () => { if (innerWidth >= 900) setMenu(false); });
  }

  /* ---------- Acordeón de Seguridad ---------- */
  const rows = $$(".acc-row");
  rows.forEach((row) => {
    const btn = $("button", row);
    btn.addEventListener("click", () => {
      const willOpen = !row.classList.contains("open");
      rows.forEach((r) => { r.classList.remove("open"); $("button", r).setAttribute("aria-expanded", "false"); });
      if (willOpen) { row.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ---------- Tilt 3D de tarjetas ---------- */
  if (HOVER && !RM) {
    $$(".card").forEach((c) => {
      c.addEventListener("pointermove", (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
        c.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 9}deg`);
      });
      c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
    });
    // botón magnético
    const mag = $(".magnetic"), cl = $(".close");
    if (mag && cl) {
      cl.addEventListener("pointermove", (e) => {
        const r = mag.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        if (Math.hypot(dx, dy) < 180) { mag.style.setProperty("--mx", `${dx * 0.3}px`); mag.style.setProperty("--my", `${dy * 0.3}px`); }
        else { mag.style.setProperty("--mx", "0px"); mag.style.setProperty("--my", "0px"); }
      });
      cl.addEventListener("pointerleave", () => { mag.style.setProperty("--mx", "0px"); mag.style.setProperty("--my", "0px"); });
    }
  }

  /* ---------- Hero: circuito vivo, onda trifásica, foco de luz ---------- */
  const hero = $("#inicio");
  const cv = $("#circuit");
  const spot = $("#spot");
  const visor = $("#visor");
  const wp = [$("#w1"), $("#w2"), $("#w3")];
  let heroVis = true, pageVis = true;
  let traces = [], CW = 0, CH = 0, ctx = null;
  const G = 48;

  function buildCircuit() {
    if (!cv) return;
    ctx = cv.getContext("2d");
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const r = cv.getBoundingClientRect();
    CW = r.width; CH = r.height;
    cv.width = Math.round(CW * dpr); cv.height = Math.round(CH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cols = Math.floor(CW / G), rows = Math.floor(CH / G);
    const n = clamp(Math.round(CW / 55), 18, 24);
    traces = [];
    for (let i = 0; i < n; i++) {
      let x = rnd(cols + 1) * G, y = rnd(rows + 1) * G, horiz = Math.random() < 0.5;
      const pts = [[x, y]];
      const segs = 3 + rnd(5);
      for (let s = 0; s < segs; s++) {
        const len = (2 + rnd(7)) * G * (Math.random() < 0.5 ? -1 : 1);
        if (horiz) x = clamp(x + len, 0, cols * G); else y = clamp(y + len, 0, rows * G);
        const lp = pts[pts.length - 1];
        if (lp[0] !== x || lp[1] !== y) pts.push([x, y]);
        horiz = !horiz;
      }
      if (pts.length < 2) continue;
      const cum = [0];
      for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.abs(pts[k][0] - pts[k - 1][0]) + Math.abs(pts[k][1] - pts[k - 1][1]));
      traces.push({ pts, cum, total: cum[cum.length - 1], d: Math.random() * cum[cum.length - 1], v: 50 + Math.random() * 90, amber: Math.random() < 0.35 });
    }
  }
  function posAt(t, d) {
    d = ((d % t.total) + t.total) % t.total;
    let k = 1;
    while (k < t.cum.length - 1 && t.cum[k] < d) k++;
    const f = (d - t.cum[k - 1]) / (t.cum[k] - t.cum[k - 1] || 1);
    const a = t.pts[k - 1], b = t.pts[k];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  }
  function drawCircuit(dt) {
    if (!ctx) return;
    ctx.clearRect(0, 0, CW, CH);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(159,178,211,.11)";
    traces.forEach((t) => {
      ctx.beginPath();
      t.pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      ctx.stroke();
    });
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    traces.forEach((t) => {
      t.d += t.v * dt;
      const col = t.amber ? "255,180,0" : "70,150,255";
      let prev = posAt(t, t.d);
      for (let k = 1; k <= 14; k++) {
        const cur = posAt(t, t.d - k * 7);
        ctx.strokeStyle = `rgba(${col},${(1 - k / 15) * 0.85})`;
        ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(cur[0], cur[1]); ctx.stroke();
        prev = cur;
      }
      const h = posAt(t, t.d);
      ctx.fillStyle = `rgba(${col},1)`;
      ctx.shadowColor = `rgba(${col},1)`; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(h[0], h[1], 2.6, 0, 6.2832); ctx.fill();
      ctx.shadowBlur = 0;
    });
  }
  function drawWave(t) {
    const N = 60, W = 1200;
    wp.forEach((p, k) => {
      if (!p) return;
      const ph = (k * 2 * Math.PI) / 3;
      let d = "";
      for (let i = 0; i <= N; i++) {
        const x = (i / N) * W;
        const y = 70 + Math.sin((i / N) * Math.PI * 4.4 - t * 1.5 + ph) * 38;
        d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      }
      p.setAttribute("d", d);
    });
  }

  let tx = 0.5, ty = 0.35, cx = 0.5, cy = 0.35, pointerOn = false;
  if (hero && HOVER) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; pointerOn = true;
      if (visor && innerWidth >= 1024 && !RM) {
        visor.style.setProperty("--vy", `${(tx - 0.5) * 9}deg`);
        visor.style.setProperty("--vx", `${-(ty - 0.5) * 7}deg`);
      }
    });
    hero.addEventListener("pointerleave", () => {
      pointerOn = false;
      if (visor) { visor.style.setProperty("--vy", "0deg"); visor.style.setProperty("--vx", "0deg"); }
    });
  }

  let last = performance.now();
  function heroLoop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (heroVis && pageVis) {
      const t = now / 1000;
      if (!pointerOn) { tx = 0.5 + 0.28 * Math.sin(t * 0.22); ty = 0.38 + 0.16 * Math.cos(t * 0.17); }
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      if (spot) { spot.style.setProperty("--mx", `${(cx * 100).toFixed(1)}%`); spot.style.setProperty("--my", `${(cy * 100).toFixed(1)}%`); }
      drawCircuit(dt);
      drawWave(t);
    }
    requestAnimationFrame(heroLoop);
  }
  buildCircuit();
  drawWave(0);
  if (RM) {
    drawCircuit(0);
  } else {
    requestAnimationFrame(heroLoop);
  }
  let rzT;
  addEventListener("resize", () => { clearTimeout(rzT); rzT = setTimeout(() => { buildCircuit(); if (RM) drawCircuit(0); }, 200); });
  document.addEventListener("visibilitychange", () => { pageVis = !document.hidden; });
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver((es) => { heroVis = es[0].isIntersecting; }).observe(hero);
  }

  /* ---------- Formulario → WhatsApp ---------- */
  const form = $("#form");
  if (form) {
    const setErr = (id, msg) => {
      const f = $("#" + id).closest(".fld");
      f.classList.toggle("bad", !!msg);
      const e = $(".err", f);
      if (e) e.textContent = msg || "";
    };
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const nombre = $("#f-nombre").value.trim();
      const empresa = $("#f-empresa").value.trim();
      const area = $("#f-area").value;
      const serv = $("#f-serv").value;
      const msg = $("#f-msg").value.trim();
      setErr("f-nombre", nombre ? "" : "Escribe tu nombre para saber cómo llamarte.");
      setErr("f-area", area ? "" : "Elige el área que te interesa.");
      if (!nombre) { $("#f-nombre").focus(); return; }
      if (!area) { $("#f-area").focus(); return; }
      if (!WHATSAPP_NUMBER) return;
      let text = `Hola, soy ${nombre}${empresa ? " de " + empresa : ""}. Me interesa ${area}${serv ? " – " + serv : ""}.`;
      if (msg) text += ` ${msg}`;
      text += ` (Vi su página de ${BRAND})`;
      const w = window.open(waHref(text), "_blank");
      if (w) w.opener = null; else location.href = waHref(text);
    });
  }

  /* ---------- Botón flotante: burbuja ---------- */
  const wab = $("#wab"), wax = $("#wax");
  if (wab && WHATSAPP_NUMBER) {
    let closed = false;
    setTimeout(() => { if (!closed) wab.classList.add("show"); }, 4000);
    if (wax) wax.addEventListener("click", () => { closed = true; wab.classList.remove("show"); });
  }

  /* ---------- Año ---------- */
  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
