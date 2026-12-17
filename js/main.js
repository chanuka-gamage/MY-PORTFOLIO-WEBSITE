/* =========================================================
   Chanuka Gamage Portfolio – main.js
   ========================================================= */
(() => {
  "use strict";
  const D = window.PORTFOLIO;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- Render data-driven sections ---------------- */
  const tile = (it, i, extra = "") =>
    `<div class="tile ${extra}" style="--i:${(i * 0.05).toFixed(2)}s" title="${it.name}"><i class="${it.icon}"></i><span>${it.name}</span></div>`;

  $("#interests").innerHTML = D.interests.map((x, i) => tile(x, i)).join("");
  $("#values").innerHTML    = D.values.map((x, i) => tile(x, i, "heartbeat")).join("");
  $("#technical").innerHTML = D.technical.map((x, i) => tile(x, i)).join("");
  $("#soft").innerHTML      = D.soft.map((x, i) =>
    `<div class="soft-item" style="--i:${(i * 0.05).toFixed(2)}s"><i class="${x.icon}"></i><span>${x.name}</span></div>`).join("");
  $("#tools").innerHTML     = D.tools.map((x, i) => tile(x, i)).join("");

  $("#projectList").innerHTML = D.projects.map(p => `
    <article class="glass card project tilt" style="--h:${p.hue}">
      <div class="p-thumb"><span class="bar"></span><span class="bar"></span><span class="bar"></span><i class="${p.icon}"></i></div>
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
      <div class="p-tech">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="p-btns">
        <a class="btn-primary btn-sm" href="${p.live}" target="_blank" rel="noopener">Live Demo <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        <a class="btn-outline btn-sm" href="${p.github}" target="_blank" rel="noopener">GitHub <i class="fa-brands fa-github"></i></a>
      </div>
    </article>`).join("");

  $("#eduList").innerHTML = D.education.map((e, i) => `
    <div class="t-item" style="--i:${(i * 0.07).toFixed(2)}s">
      <span class="t-dot"></span>
      <b><span>${e.title}</span><span class="badge ${e.status === "Ongoing" ? "ongoing" : "done"}">${e.status}</span></b>
      <small>${e.place}</small>${e.period ? `<small>${e.period}</small>` : ""}
    </div>`).join("");

  $("#expList").innerHTML = D.experience.map(x => `
    <div class="exp-item"><i class="fa-regular fa-building"></i>
      <div><b>${x.role}</b><small>${x.company} · ${x.period}</small></div></div>`).join("");

  $("#certList").innerHTML = D.certificates.map((c, i) => `
    <button class="cert" data-cert="${i}" style="--c:${c.color};--i:${(i * 0.06).toFixed(2)}s">
      <span class="cert-ic"><i class="${c.icon}"></i></span>
      <span><b>${c.name}</b><small>${c.short}</small><span class="tags">${c.tags.map(t => `<span>${t}</span>`).join("")}</span></span>
      <span class="view-pill">View <i class="fa-solid fa-eye"></i></span>
    </button>`).join("");

  $$("[data-social]").forEach(box => {
    box.innerHTML = D.socials.map(s =>
      `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" title="${s.name}" style="--c:${s.color};color:${s.color}"><i class="${s.icon}"></i></a>`).join("");
  });

  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Continuous scroll navigation + scroll-spy ---------------- */
  const sections = $$(".tab-section");
  const navLinks = $("#nav-links");
  const navAnchors = $$("#nav-links a[data-tab]");

  function setActive(id) {
    navAnchors.forEach(a => a.classList.toggle("active", a.dataset.tab === id));
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  }
  // clicks: let the browser smooth-scroll to the section, just close the mobile menu
  $$("[data-tab]").forEach(a => a.addEventListener("click", e => {
    const target = document.getElementById(a.dataset.tab);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    navLinks.classList.remove("open");
    setActive(a.dataset.tab);
  }));
  $("#menu-btn").addEventListener("click", () => navLinks.classList.toggle("open"));
  document.addEventListener("click", e => {
    if (!e.target.closest("#nav-links, #menu-btn")) navLinks.classList.remove("open");
  });

  // scroll-spy: highlight the section crossing the middle of the viewport
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  // reveal-on-scroll with small stagger inside each section
  sections.forEach(sec => $$(".reveal", sec).forEach((el, i) => el.style.setProperty("--d", Math.min(i * 0.07, 0.5).toFixed(2) + "s")));
  const rv = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      if (en.target.classList.contains("stats")) runCounters();
      rv.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(el => rv.observe(el));

  /* ---------------- Navbar / progress / to-top ---------------- */
  const navbar = $("#navbar"), prog = $("#scroll-progress"), toTop = $("#to-top");
  window.addEventListener("scroll", () => {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    navbar.classList.toggle("scrolled", y > 20);
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    toTop.classList.toggle("show", y > 400);
  }, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------------- Typing effect ---------------- */
  (function typing() {
    const el = $("#typed"); let r = 0, c = 0, del = false;
    function tick() {
      const word = D.roles[r];
      el.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
      if (del && c === 0) { del = false; r = (r + 1) % D.roles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    }
    tick();
  })();

  /* ---------------- Counters ---------------- */
  function runCounters() {
    $$(".count").forEach(el => {
      const to = +el.dataset.to, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1400;
      (function step(t) {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }

  /* ---------------- Home photo: sparks + 3D parallax ---------------- */
  (function photoFX() {
    const sparks = $("#sparks");
    for (let i = 0; i < 18; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      s.style.left = 8 + Math.random() * 84 + "%";
      s.style.setProperty("--x", (Math.random() * 80 - 40) + "px");
      s.style.setProperty("--t", (3 + Math.random() * 4) + "s");
      s.style.setProperty("--dl", (Math.random() * 5) + "s");
      s.style.width = s.style.height = (2 + Math.random() * 4) + "px";
      sparks.appendChild(s);
    }
    const stage = $("#photo-stage");
    if (matchMedia("(hover:hover)").matches) {
      stage.parentElement.addEventListener("mousemove", e => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        stage.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
      });
      stage.parentElement.addEventListener("mouseleave", () => stage.style.transform = "");
    }
  })();

  /* ---------------- 3D tilt on cards ---------------- */
  if (matchMedia("(hover:hover)").matches) {
    document.addEventListener("mousemove", e => {
      const el = e.target.closest && e.target.closest(".tilt");
      $$(".tilt.tilting").forEach(t => { if (t !== el) { t.classList.remove("tilting"); t.style.transform = ""; } });
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.classList.add("tilting");
      el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
  }

  /* ---------------- Cursor glow ---------------- */
  const glow = $("#cursor-glow");
  window.addEventListener("mousemove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });

  /* ---------------- Horizontal scroll: arrows + drag ---------------- */
  $$("[data-scroll-prev]").forEach(b => b.addEventListener("click", () => scrollBy(b.dataset.scrollPrev, -1)));
  $$("[data-scroll-next]").forEach(b => b.addEventListener("click", () => scrollBy(b.dataset.scrollNext, 1)));
  function scrollBy(sel, dir) {
    const el = $(sel);
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 200), behavior: "smooth" });
  }
  $$(".h-scroll").forEach(el => {
    let down = false, sx = 0, sl = 0, moved = false;
    el.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; sx = e.clientX; sl = el.scrollLeft;
    });
    window.addEventListener("pointermove", e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 5) { moved = true; el.classList.add("dragging"); }
      el.scrollLeft = sl - dx;
    });
    window.addEventListener("pointerup", () => { down = false; el.classList.remove("dragging"); });
    el.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  });

  /* ---------------- Certificate modal ---------------- */
  const modal = $("#cert-modal");

  // auto-generated certificate image (used when no real image path is set)
  function certSVG(c) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="640" viewBox="0 0 900 640">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#150a3a"/><stop offset="1" stop-color="#2a0f5e"/></linearGradient></defs>
      <rect width="900" height="640" fill="url(#g)"/>
      <rect x="24" y="24" width="852" height="592" fill="none" stroke="${c.color}" stroke-width="4" rx="10"/>
      <rect x="40" y="40" width="820" height="560" fill="none" stroke="#b44dff" stroke-width="1.5" rx="6"/>
      <text x="450" y="130" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#c9b8ff" letter-spacing="8">CERTIFICATE</text>
      <text x="450" y="170" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#9b8fd0">OF COMPLETION</text>
      <text x="450" y="250" text-anchor="middle" font-family="Arial" font-size="18" fill="#a9a0cf">This is proudly presented to</text>
      <text x="450" y="315" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="46" fill="#ffffff">Chanuka Gamage</text>
      <line x1="230" y1="335" x2="670" y2="335" stroke="${c.color}" stroke-width="2"/>
      <text x="450" y="395" text-anchor="middle" font-family="Arial" font-size="20" fill="#d9d2ff">${esc(c.name)}</text>
      <text x="450" y="440" text-anchor="middle" font-family="Arial" font-size="16" fill="#a9a0cf">Issued by ${esc(c.issuer)}</text>
      <circle cx="450" cy="520" r="38" fill="none" stroke="${c.color}" stroke-width="3"/>
      <text x="450" y="528" text-anchor="middle" font-size="24" fill="${c.color}">★</text>
      <text x="450" y="590" text-anchor="middle" font-family="Arial" font-size="12" fill="#7c70b0">Placeholder – replace with your certificate image in js/data.js</text>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  function openCert(id) {
    const c = D.certificates[Number(id)]; if (!c) return;
    const img = $("#m-img");
    img.onerror = () => { img.onerror = null; img.src = certSVG(c); };
    img.src = c.img || certSVG(c);
    $("#m-issuer").textContent = c.issuer;
    $("#m-title").textContent = c.name;
    $("#m-short").textContent = c.short;
    $("#m-value").textContent = c.value;
    $("#m-sig").textContent = c.significance;
    $("#m-tags").innerHTML = c.tags.map(t => `<span class="tag">${t}</span>`).join("");
    const link = $("#m-link");
    link.style.display = c.link && c.link !== "" ? "" : "none";
    link.href = c.link || "#";
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeCert() {
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  $("#certList").addEventListener("click", e => {
    const b = e.target.closest("[data-cert]"); if (b) openCert(b.dataset.cert);
  });
  $$("[data-close]", modal).forEach(el => el.addEventListener("click", closeCert));
  window.addEventListener("keydown", e => { if (e.key === "Escape") closeCert(); });

  /* ---------------- Contact form (opens email client) ---------------- */
  const form = $("#contact-form"), status = $("#form-status");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#cf-name"), email = $("#cf-email"), msg = $("#cf-msg");
    let ok = true;
    [name, email, msg].forEach(f => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.closest(".field").classList.toggle("err", bad);
      if (bad) ok = false;
    });
    if (!ok) { status.style.color = "#ff5470"; status.textContent = "Please fill in all fields correctly."; return; }
    const body = `${msg.value}\n\n— ${name.value} (${email.value})`;
    location.href = `mailto:shashiduchanuka@gmail.com?subject=${encodeURIComponent("Portfolio message from " + name.value)}&body=${encodeURIComponent(body)}`;
    status.style.color = "#22ff88"; status.textContent = "Opening your email app… thank you!";
    form.reset();
  });

  /* ---------------- Particle network background ---------------- */
  (function particles() {
    const cv = $("#bg-canvas"), ctx = cv.getContext("2d");
    let W, H, pts = [], mouse = { x: -999, y: -999 };
    const N = () => Math.min(90, Math.floor(innerWidth * innerHeight / 18000));
    function resize() {
      W = cv.width = innerWidth; H = cv.height = innerHeight;
      pts = Array.from({ length: N() }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.8 + .6
      }));
    }
    window.addEventListener("resize", resize); resize();
    window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    (function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fillStyle = "rgba(200,160,255,.8)"; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) { ctx.strokeStyle = `rgba(150,90,255,${.22 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 160) { ctx.strokeStyle = `rgba(0,229,255,${.5 * (1 - dm / 160)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      });
      requestAnimationFrame(draw);
    })();
  })();

  /* ---------------- Init ---------------- */
  const startId = location.hash.slice(1);
  if (startId && document.getElementById(startId)) {
    window.addEventListener("load", () => document.getElementById(startId).scrollIntoView());
  }
  setActive(startId && document.getElementById(startId) ? startId : "home");
})();
