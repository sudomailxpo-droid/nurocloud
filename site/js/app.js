/* =========================================================
   Neural Cloud Enterprise — page interactions
   ========================================================= */
{
  const C = window.NCE_CONFIG, P = window.NCE_PLATFORMS, S = window.NCE_SERVICES, ST = window.NCE_STORY,
        DI = window.NCE_DISTRICTS, ASK = window.NCE_ASK, IND = window.NCE_INDUSTRIES, M = window.NCE_MODELS, FAQ = window.NCE_FAQ;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icons = () => window.lucide && window.lucide.createIcons();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shot = /[?&]shot/.test(location.search);
  if (shot) document.documentElement.classList.add("shot");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const wide = () => matchMedia("(min-width: 961px)").matches;
  const pById = id => P.find(p => p.id === id);
  const DP = P.filter(p => p.dial !== false);   // the nine flagship platforms on the scroll dial
  const SV = window.NCE_SERVICES, SAAS = window.NCE_SAAS || [], AB = window.NCE_ABOUT;
  const img = s => /^https?:/.test(s) ? s : `assets/media/${s}.jpg`;
  const app = (id, cls = "") => { const s = ST[id] || { tint: ["#5271FF", "#06B6D4"] }, p = pById(id); return `<span class="app ${cls}" style="--a:${s.tint[0]};--b:${s.tint[1]}"><i data-lucide="${p ? p.icon : "sparkles"}"></i></span>`; };

  /* ---------- Smooth scroll (Lenis), with a native fallback ---------- */
  let lenis = null;
  if (!reduced && !shot && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: .95, touchMultiplier: 1.4 });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.documentElement.classList.add("ls-on");
    window.NCE_LENIS = lenis;
  }
  const scrollToY = (y, instant) => lenis ? lenis.scrollTo(y, { immediate: !!instant, duration: 1.4, force: true }) : scrollTo({ top: y, behavior: instant || reduced ? "auto" : "smooth" });
  const scrollToEl = el => { if (!el) return; const y = el.getBoundingClientRect().top + scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--head")) || 70) + 1; scrollToY(y); };
  const lockScroll = on => { document.body.style.overflow = on ? "hidden" : ""; lenis && (on ? lenis.stop() : lenis.start()); };
  // In-page anchors glide instead of jumping
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || a.hasAttribute("data-open")) return;
    const id = a.getAttribute("href"); if (id.length < 2) return;
    const t = document.getElementById(id.slice(1)); if (!t) return;
    e.preventDefault(); scrollToEl(t); history.replaceState(null, "", id);
  });

  /* ---------- Shared helpers (also used by chat.js) ---------- */
  const waLink = (text = "Hi Neural Cloud, I'd like to learn more about your solutions.") =>
    `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailLink = (subject, body) => `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const toast = msg => {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3200);
  };
  // Stores the last 20 leads locally, then posts to the configured endpoint. Resolves true only if the backend accepted it.
  async function sendLead(type, data) {
    try { const k = "nce_leads", a = JSON.parse(localStorage.getItem(k) || "[]"); a.push({ type, at: new Date().toString(), ...data }); localStorage.setItem(k, JSON.stringify(a.slice(-20))); } catch (e) {}
    if (!C.formEndpoint) return false;
    try {
      const r = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ _type: type, ...data }) });
      return r.ok;
    } catch (e) { return false; }
  }
  window.NCE = { waLink, mailLink, toast, sendLead, esc, icons, openPlatform: id => openModal(id) };

  $$("[data-wa]").forEach(a => a.href = waLink());
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- Word splitting for blur reveals ---------- */
  function splitWords(el, cls = "w") {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span class="${cls}" style="transition-delay:${i * 70}ms">${esc(w)}</span>`).join(" ");
  }
  $$(".blurwords").forEach(el => splitWords(el));

  /* ---------- Loader ---------- */
  {
    const ld = $("#loader"), pct = $("#ldPct");
    const finish = () => {
      ld.classList.add("done"); document.documentElement.classList.add("ready");
      // Deep links (e.g. /#contact): land on the section once layout has settled
      const h = location.hash && document.getElementById(location.hash.slice(1));
      if (h) requestAnimationFrame(() => { const y = h.getBoundingClientRect().top + scrollY - 70; lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); });
      // Stop drawing the loader globe once it has faded, and free the layer
      setTimeout(() => { ldG && ldG.stop(); ld.remove(); }, 900);
    };
    let ldG = null;
    if (shot) { finish(); }
    else {
      lockScroll(true);
      ldG = NCEGlobe($("#loaderGlobe"), { lat: 0, lon: 10, spin: 40, body: false, glow: .35, rim: .5, sparks: false, arcs: false, orbits: true, r: .44, lights: .7 });
      let lp = 0, loaded = false;
      // Fonts + first paint are all we need; videos and lazy images keep loading behind the scenes
      Promise.race([Promise.all([document.fonts ? document.fonts.ready : 0, new Promise(r => document.readyState === "complete" ? r() : addEventListener("load", r))]), new Promise(r => setTimeout(r, 2200))]).then(() => loaded = true);
      const step = () => {
        lp = Math.min(100, lp + (loaded ? Math.max(3, (100 - lp) * .2) : Math.max(.4, (88 - lp) * .05)));
        pct.textContent = Math.round(lp);
        if (lp < 100) requestAnimationFrame(step); else setTimeout(() => { lockScroll(false); finish(); }, 200);
      };
      requestAnimationFrame(step);
    }
  }

  /* ---------- Header ---------- */
  const head = $("#head");
  // Glass bar once scrolled; tucks away while reading downwards, returns on any scroll up
  let lastY = 0, hScrolled = null, hHide = false;
  const onHead = () => {
    const y = scrollY, sc = y > 10;
    if (sc !== hScrolled) { head.classList.toggle("scrolled", sc); hScrolled = sc; }
    if (Math.abs(y - lastY) > 6) {
      const hide = y > lastY && y > 600 && !head.querySelector(".open");
      if (hide !== hHide) { head.classList.toggle("hide", hide); hHide = hide; }
      lastY = y;
    }
  };
  onHead();

  const groups = [...new Set(P.map(p => p.group))];
  $("#mega").innerHTML = groups.map(g => `<div class="col"><h5>${esc(g)}</h5>${P.filter(p => p.group === g).map(p =>
    `<a href="#platforms" data-open="${p.id}">${app(p.id, "sm")}<span><b>${esc(p.name)}${p.soon ? ' <em class="soon">Soon</em>' : ""}</b><small>${esc(p.short)}</small></span></a>`).join("")}</div>`).join("")
    + `<div class="mega-foot"><a href="#catalogue" data-cat="services"><i data-lucide="users"></i><span><b>BPO &amp; digital services</b><small>IT, contact centre, marketing, design, training</small></span></a><a href="#catalogue" data-cat="saas"><i data-lucide="layout-grid"></i><span><b>Industry SaaS</b><small>Finance, health, agriculture, government and more</small></span></a><a class="btn sun sm" href="#contact">Book a consultation</a></div>`;
  const mega = $(".has-mega"), megaBtn = $(".has-mega > button");
  const setMega = o => { mega.classList.toggle("open", o); megaBtn.setAttribute("aria-expanded", o); };
  megaBtn.addEventListener("click", e => { e.stopPropagation(); setMega(!mega.classList.contains("open")); });
  mega.addEventListener("mouseenter", () => matchMedia("(hover:hover)").matches && setMega(true));
  mega.addEventListener("mouseleave", () => setMega(false));
  document.addEventListener("click", e => { if (!mega.contains(e.target)) setMega(false); });

  const mBtn = $(".menu-btn"), mNav = $("#mnav");
  const setNav = o => { mNav.classList.toggle("open", o); mBtn.setAttribute("aria-expanded", o); mBtn.innerHTML = `<i data-lucide="${o ? "x" : "menu"}"></i>`; icons(); lockScroll(o); };
  mBtn.addEventListener("click", () => setNav(!mNav.classList.contains("open")));
  $$("a", mNav).forEach(a => a.addEventListener("click", () => setNav(false)));

  /* ---------- Hero ---------- */
  const heroG = NCEGlobe($("#heroGlobe"), { lat: 6, lon: 16, spin: 2.2, fps: 30 });
  function heroLayout() {
    const W = innerWidth, H = $("#top").offsetHeight, m = Math.min(W, H);
    if (W > 960) heroG.set({ cx: .77, cy: .5, r: Math.min(H * .64, W * .36) / m });
    else heroG.set({ cx: .5, cy: (H + W * .28) / H, r: (W * .82) / m });
  }
  heroLayout();
  {
    const words = ["software", "cloud", "data", "payments", "connectivity", "learning", "outsourcing"];
    const el = $("#heroWord"); let i = 0, heroIn = true;
    new IntersectionObserver(es => heroIn = es[0].isIntersecting).observe($("#top"));
    if (!reduced) setInterval(() => {
      if (!heroIn || document.hidden) return;
      el.classList.add("out");
      setTimeout(() => { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove("out"); }, 450);
    }, 2600);
  }

  /* ---------- Journey: statement → zoom → clouds ---------- */
  const jSec = $("#journey"), jText = $("#jText"), jDisc = $("#jDisc"), jVid = $("#jClouds");
  {
    const tpl = jText.dataset.text.split(/\s+/);
    const ids = ["nurodial", "nuropharm", "pay", "school", "nurospace"];
    jText.innerHTML = tpl.map(w => w === "{icons}" ? `<span class="j-icons">${ids.map(id => app(id)).join("")}</span>`
      : `<span class="w${/^(doing|everything\.|designed|Africa\.)$/.test(w) ? " soft" : ""}">${esc(w)}</span>`).join(" ");
  }
  const jWords = $$(".w", jText);
  let jLit = -1;
  const jG = NCEGlobe($("#jGlobe"), { lat: 0, lon: -6, spin: 0, cy: 1.4 });
  let vidReady = false;
  function journey() {
    const r = jSec.getBoundingClientRect(), total = jSec.offsetHeight - innerHeight;
    if (r.bottom < -50 || r.top > innerHeight + 50) { if (!jVid.paused) jVid.pause(); return; }   // off screen: skip all work
    const p = clamp(-r.top / Math.max(1, total));
    const W = innerWidth, H = innerHeight, m = Math.min(W, H), dsk = W > H;
    // words: only touch the DOM when the count changes
    const k = clamp((p - .02) / .34);
    const lit = reduced ? jWords.length : Math.round(k * jWords.length);
    if (lit !== jLit) { jWords.forEach((w, i) => w.classList.toggle("on", i < lit)); jLit = lit; }
    // text out
    const tOut = clamp((p - .4) / .1);
    jText.style.opacity = 1 - tOut; jText.style.translate = `-50% calc(-55% - ${tOut * 60}px)`;
    // globe: rise → full → zoom into Zambia
    const R0 = dsk ? H * .66 : W * .95, R1 = m * .4;
    const a = ease(clamp(p / .42)), b = ease(clamp((p - .42) / .14)), z = ease(clamp((p - .55) / .2));
    let R = lerp(R0, R0 * .92, a), cy = lerp(H + R0 * .55, H * .5 + R0 * .62, a);
    R = lerp(R, R1, b); cy = lerp(cy, H * .5, b);
    R = lerp(R, R1 * 6, z);
    jG.set({ r: R / m, cy: cy / H, cx: .5, lon: lerp(-6, 28, clamp(p / .7)), lat: lerp(0, -12, clamp((p - .4) / .35)),
      opacity: 1 - clamp((p - .66) / .1), glow: 1 - z * .8, sparks: z < .3, arcs: z < .6 });
    // clouds
    const c = clamp((p - .6) / .14), out = 0;
    if (c > 0 && !vidReady) { vidReady = true; const s = $("source", jVid); s.src = s.dataset.src; jVid.load(); }
    jVid.style.opacity = c * (1 - out); jVid.style.scale = lerp(1.3, 1, ease(c));
    if (c > 0 && c * (1 - out) > 0 && jVid.paused && !reduced) jVid.play().catch(() => {});
    if ((c === 0 || out === 1) && !jVid.paused) jVid.pause();
    const d = clamp((p - .72) / .1) * (1 - out);
    jDisc.style.opacity = d; jDisc.style.translate = `-50% ${(1 - d) * 40}px`;
  }

  /* ---------- Platform dial ---------- */
  const dial = $("#platforms"), ring = $("#ring"), panel = $("#dialPanel"), dLabel = $("#discLabel"), N = DP.length;
  dial.style.setProperty("--n", N);
  NCEGlobe($("#discGlobe"), { fps: 30, lat: 10, lon: 20, spin: 3, r: .5, glow: .25, sparks: false, arcs: true, orbits: false, rim: .45 });
  ring.innerHTML = DP.map((p, i) => `<span class="tk" data-i="${i}" title="${esc(p.name)}">${app(p.id)}</span>`).join("");

  const MOCK = {
    nurodial: () => `<div class="mock">
      <div class="mc"><h5>Inbox <span class="tag">Today · 212</span></h5><div class="convo">
        <div class="ci on"><span class="av">MB</span><span><b>Mutale B.</b><small>Is my order on the way?</small></span><span class="ch-ico"><i data-lucide="message-circle"></i></span></div>
        <div class="ci"><span class="av" style="background:linear-gradient(135deg,#f59e0b,#b45309)">JP</span><span><b>John P.</b><small>Card payment declined twice</small></span><span class="ch-ico"><i data-lucide="phone"></i></span></div>
        <div class="ci"><span class="av" style="background:linear-gradient(135deg,#ec4899,#9d174d)">NK</span><span><b>Natasha K.</b><small>Request for a quotation</small></span><span class="ch-ico"><i data-lucide="mail"></i></span></div>
        <div class="ci"><span class="av" style="background:linear-gradient(135deg,#16a34a,#065f46)">LC</span><span><b>Live chat</b><small>Visitor on pricing page</small></span><span class="ch-ico"><i data-lucide="monitor"></i></span></div>
      </div></div>
      <div class="mc"><h5>Mutale B. <span class="chip g"><i data-lucide="message-circle"></i>WhatsApp</span></h5>
        <div class="bub">Hi, is my order on the way?</div>
        <div class="bub ai"><b style="font-weight:500">AI suggestion</b><br>Yes! Order #4821 left our Ndola depot at 09:40 and arrives this afternoon.</div>
        <div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip y"><i data-lucide="sparkles"></i>Send</span><span class="chip">Edit</span><span class="chip">Assign</span></div>
      </div></div>`,
    nuropharm: () => `<div class="mock">
      <div class="mc"><h5>Amoxicillin 500mg · 100 caps <span class="tag">SKU 20418</span></h5>
        <div class="row sp" style="margin-bottom:8px"><span>Batch B-2291</span><span class="chip r"><i data-lucide="clock"></i>Expires in 21 days</span></div>
        <div class="meter r" style="margin-bottom:16px"><i style="width:82%"></i></div>
        <div class="list">
          <div class="li"><span class="row"><i data-lucide="map-pin" style="width:15px"></i>Kabwata</span><span class="chip r">12 · Low</span></div>
          <div class="li"><span class="row"><i data-lucide="map-pin" style="width:15px"></i>Woodlands</span><span class="chip g">148</span></div>
          <div class="li"><span class="row"><i data-lucide="map-pin" style="width:15px"></i>Cairo Road</span><span class="chip g">96</span></div>
        </div></div>
      <div class="mc dark"><h5>Expiry alert <span class="chip y">3 batches</span></h5>
        <p style="margin-bottom:14px">Three batches expire within 30 days. Move them forward or transfer stock to Kabwata?</p>
        <div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip y"><i data-lucide="repeat"></i>Transfer 40</span><span class="chip">Front shelf</span></div>
        <div class="row sp" style="margin-top:18px"><span class="mut">Sales today</span><b style="font-weight:500">K 18,420</b></div>
      </div></div>`,
    wholesale: () => `<div class="mock">
      <div class="mc"><h5>Route 7 · Lusaka West <span class="chip g">On time</span></h5>
        <svg class="route-svg" viewBox="0 0 300 150" aria-hidden="true">
          <path id="rt7" d="M20 120 C70 120 60 40 120 50 S190 120 230 80 S270 30 285 26" fill="none" stroke="rgba(255,214,70,.35)" stroke-width="3" stroke-dasharray="6 6"/>
          ${[[20, 120, "Depot"], [120, 50, "Matero"], [230, 80, "Chilenje"], [285, 26, "Kafue Rd"]].map(([x, y, l]) => `<circle cx="${x}" cy="${y}" r="6" fill="#ffde59"/><text x="${x}" y="${y + 22}" font-size="11" fill="currentColor" text-anchor="middle" opacity=".7">${l}</text>`).join("")}
          <circle r="8" fill="#fff" stroke="#ffde59" stroke-width="3"><animateMotion dur="7s" repeatCount="indefinite"><mpath href="#rt7"/></animateMotion></circle>
        </svg></div>
      <div class="mc"><h5>Today <span class="tag">24 drops</span></h5>
        <div class="row sp"><span>Delivered</span><b style="font-weight:500">18 / 24</b></div><div class="meter g" style="margin:8px 0 16px"><i style="width:75%"></i></div>
        <div class="row sp"><span>Phiri Traders · credit</span><b style="font-weight:500">84%</b></div><div class="meter" style="margin:8px 0 10px"><i style="width:84%"></i></div>
        <span class="chip y"><i data-lucide="bell"></i>Collect before next order</span>
      </div></div>`,
    retail: () => `<div class="mock">
      <div class="mc"><h5>Till 2 · Receipt <span class="tag">14:32</span></h5>
        <div class="list">
          <div class="li"><span>Mealie meal 25kg</span><span>K 289.00</span></div>
          <div class="li"><span>Cooking oil 2L</span><span>K 98.50</span></div>
          <div class="li"><span>Sugar 2kg</span><span>K 64.00</span></div>
          <div class="li"><span>Bread</span><span>K 35.00</span></div>
        </div>
        <div class="row sp" style="margin-top:14px;padding-top:12px;border-top:1px dashed rgba(127,127,127,.4)"><b style="font-weight:500">Total</b><span class="big" style="font-size:30px">K 486.50</span></div>
        <div class="row" style="gap:6px;margin-top:12px;flex-wrap:wrap"><span class="chip">Cash</span><span class="chip">Card</span><span class="chip y">Mobile money</span></div></div>
      <div class="mc"><h5>Loyalty <span class="chip y"><i data-lucide="star"></i>Gold</span></h5>
        <div class="row" style="margin-bottom:14px"><span class="av" style="background:linear-gradient(135deg,#ffde59,#f5b400);color:#1b1500">GM</span><span><b style="font-weight:500">Grace M.</b><br><span class="mut">1,240 points</span></span></div>
        <div class="mut" style="font-size:12px;margin-bottom:6px">Sales this week</div>
        <div class="mini-bars">${[40, 55, 48, 70, 62, 88, 76].map(h => `<i style="height:${h}%"></i>`).join("")}</div>
      </div></div>`,
    school: () => `<div class="mock">
      <div class="mc"><h5>Student <span class="tag">Grade 10 B</span></h5>
        <div class="row" style="margin-bottom:16px"><span class="av" style="background:linear-gradient(135deg,#8b5cf6,#5b21b6)">TK</span><span><b style="font-weight:500">Thandiwe K.</b><br><span class="mut">Term 2 · Attendance 96%</span></span></div>
        <div class="row sp"><span>Fees paid</span><b style="font-weight:500">K 4,500 / 6,000</b></div><div class="meter g" style="margin:8px 0 16px"><i style="width:75%"></i></div>
        <div class="mut" style="font-size:12px;margin-bottom:6px">Results · Maths, English, Science, Geography</div>
        <div class="mini-bars" style="height:60px">${[78, 84, 71, 90].map(h => `<i style="height:${h}%"></i>`).join("")}</div></div>
      <div class="mc"><h5>Parent portal <span class="chip g">Sent</span></h5>
        <div class="bub">Thandiwe's Term 2 report card is ready. View it on the parent portal.</div>
        <div class="bub me">Thank you! Paying the balance now.</div>
        <div class="mut" style="font-size:12px;margin-top:6px">Delivered to 412 parents</div>
      </div></div>`,
    nurospace: () => `<div class="mock">
      <div class="mc"><h5>Campus mesh <span class="chip g">41 / 42 online</span></h5>
        <div class="nodes"><svg viewBox="0 0 300 170" aria-hidden="true">
          ${[[150, 85], [50, 40], [250, 40], [40, 135], [260, 135], [150, 20], [150, 155]].slice(1).map(([x, y]) => `<line x1="150" y1="85" x2="${x}" y2="${y}" stroke="#06b6d4" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 5"><animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.2s" repeatCount="indefinite"/></line>`).join("")}
          ${[[150, 85, "Core", 1], [50, 40, "Library"], [250, 40, "Hostel A"], [40, 135, "Clinic"], [260, 135, "Labs"], [150, 20, "Admin"], [150, 155, "Sports"]].map(([x, y, l, c]) => `<circle cx="${x}" cy="${y}" r="${c ? 18 : 9}" fill="${c ? "#00214d" : "#06b6d4"}" stroke="#ffde59" stroke-width="${c ? 3 : 0}"/><text x="${x + (c ? 0 : 14)}" y="${y + 4}" font-size="11" fill="currentColor" opacity=".75" text-anchor="${c ? "middle" : "start"}">${c ? "" : l}</text>`).join("")}
        </svg></div></div>
      <div class="mc"><h5>Network <span class="tag">Live</span></h5>
        <div class="list">
          <div class="li"><span>Uptime · 30 days</span><b style="font-weight:500">99.6%</b></div>
          <div class="li"><span>Users online</span><b style="font-weight:500">1,284</b></div>
          <div class="li"><span>Bandwidth used</span><b style="font-weight:500">62%</b></div>
        </div><div class="meter" style="margin-top:10px"><i style="width:62%"></i></div>
        <span class="chip y" style="margin-top:14px"><i data-lucide="wrench"></i>Library node 7 · technician sent</span>
      </div></div>`,
    nova: () => `<div class="mock">
      <div class="mc"><h5>Customer Experience Essentials <span class="tag">6 modules</span></h5>
        <div class="list">${["Listening that resolves", "Handling difficult calls", "WhatsApp etiquette", "Measuring satisfaction"].map((m, i) => `<div class="li"><span class="row"><i data-lucide="${i < 3 ? "circle-check" : "circle"}" style="width:16px;color:${i < 3 ? "#ffde59" : "inherit"}"></i>${m}</span><span class="mut">${12 + i * 4} min</span></div>`).join("")}</div>
        <div class="row sp" style="margin-top:14px"><span>Progress</span><b style="font-weight:500">68%</b></div><div class="meter" style="margin-top:6px"><i style="width:68%"></i></div></div>
      <div class="mc"><h5>Team learning <span class="tag">Q3</span></h5>
        <div class="cert" style="margin-bottom:14px"><i data-lucide="award"></i><span><b style="font-weight:500">Certificate earned</b><br><span class="mut">Data Analytics Foundations</span></span></div>
        <div class="row sp"><span>Staff certified</span><b style="font-weight:500">24 / 30</b></div><div class="meter g" style="margin-top:6px"><i style="width:80%"></i></div>
      </div></div>`,
    pay: () => `<div class="mock">
      <div class="mc"><h5>Business wallet <span class="tag">ZMW</span></h5>
        <div class="mut" style="font-size:13px">Available balance</div><div class="pay-amt">K 128,450<span class="mut" style="font-size:22px">.20</span></div>
        <div class="qa"><span><i data-lucide="arrow-down-left"></i>Collect</span><span><i data-lucide="arrow-up-right"></i>Pay out</span><span><i data-lucide="send"></i>Send</span><span><i data-lucide="receipt"></i>Bills</span></div></div>
      <div class="mc"><h5>Activity <span class="chip g">Live</span></h5>
        <div class="list">
          <div class="li"><span class="row"><i data-lucide="graduation-cap" style="width:15px"></i>School fees</span><b style="font-weight:500;color:#22c55e">+K 1,500</b></div>
          <div class="li"><span class="row"><i data-lucide="smartphone" style="width:15px"></i>Mobile money</span><b style="font-weight:500;color:#22c55e">+K 320</b></div>
          <div class="li"><span class="row"><i data-lucide="credit-card" style="width:15px"></i>Card</span><b style="font-weight:500;color:#22c55e">+K 845</b></div>
          <div class="li"><span class="row"><i data-lucide="truck" style="width:15px"></i>Supplier payout</span><b style="font-weight:500">−K 12,000</b></div>
        </div></div></div>`,
    nep: () => `<div class="mock">
      <div class="mc"><h5>Your apps <span class="tag">One login</span></h5>
        <div class="appgrid">${[["CRM", "headset", "#5271ff", "#06b6d4"], ["ERP", "boxes", "#f59e0b", "#b45309"], ["HR", "users", "#ec4899", "#9d174d"], ["Payroll", "calendar-check", "#8b5cf6", "#5b21b6"],
          ["Finance", "landmark", "#16a34a", "#065f46"], ["Procure", "shopping-cart", "#06b6d4", "#0e7490"], ["Projects", "kanban", "#ffde59", "#f5b400"], ["Analytics", "chart-line", "#5271ff", "#00214d"]].map(([n, i, a, b]) =>
          `<span><span class="app sm" style="--a:${a};--b:${b}"><i data-lucide="${i}"></i></span>${n}</span>`).join("")}</div></div>
      <div class="mc"><h5>Signed in <span class="chip g">SSO</span></h5>
        <div class="row" style="margin-bottom:14px"><span class="av" style="background:linear-gradient(135deg,#ffde59,#f5b400);color:#1b1500">CM</span><span><b style="font-weight:500">Chanda M.</b><br><span class="mut">Operations lead</span></span></div>
        <div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip">Approve orders</span><span class="chip">View payroll</span><span class="chip y">Admin: HR</span></div>
        <div class="mut" style="font-size:12px;margin-top:14px">Role-based access · audit trail on</div>
      </div></div>`
  };

  let cur = -1;
  function placeTicks() {
    const R = ring.clientWidth / 2, step = 360 / N, point = wide() ? 0 : -90;
    $$(".tk", ring).forEach((t, k) => {
      const a = ((k - Math.max(0, cur)) * step + 540) % 360 - 180 + point;
      t.style.transform = `rotate(${a}deg) translate(${R}px) rotate(${-a}deg)`;
      t.classList.toggle("on", k === cur);
    });
  }
  function renderPanel(i) {
    const p = DP[i], s = ST[p.id];
    return `<div class="dp" data-i="${i}" aria-hidden="true">
      <div class="dp-top"><span class="pill">${String(i + 1).padStart(2, "0")} · ${esc(s.tag)}</span>
        <div class="arrows"><button type="button" data-step="-1" aria-label="Previous platform"><i data-lucide="arrow-left"></i></button><button type="button" data-step="1" aria-label="Next platform"><i data-lucide="arrow-right"></i></button></div></div>
      <div class="dp-brand">${app(p.id, "sm")}<b>${esc(p.name)}</b><small>${esc(p.cat)}</small></div>
      <h3>${esc(s.h[0])} <u>${esc(s.h[1])}</u></h3>
      ${MOCK[p.id]()}
      <div class="dp-cta"><button class="btn sun" type="button" data-open="${p.id}">Explore ${esc(p.name)} <i data-lucide="arrow-up-right"></i></button><a class="btn line" href="#contact" data-interest="${esc(p.name)}">Book a demo</a></div>
      <p class="fine" style="margin-top:14px">Illustrative product screens.</p></div>`;
  }
  function setDial(i, force) {
    i = (i + N) % N;
    if (i === cur && !force) return;
    const first = cur < 0; cur = i;
    placeTicks();
    const p = DP[i], s = ST[p.id];
    dial.dataset.theme = s.theme;
    dLabel.innerHTML = `<small>${esc(s.tag)}</small><b>${esc(p.name)}</b>`;
    // All nine panels are built once; switching is a cheap class change + cross-fade
    $$(".dp", panel).forEach((d, k) => { const on = k === i; d.classList.toggle("on", on); d.setAttribute("aria-hidden", !on); d.inert = !on; });
  }
  panel.innerHTML = DP.map((_, i) => renderPanel(i)).join("");
  function goDial(i) {
    i = (i + N) % N;
    if (wide() && !reduced) {
      const top = dial.getBoundingClientRect().top + scrollY, total = dial.offsetHeight - innerHeight;
      scrollToY(top + total * ((i + .5) / N));
    } else setDial(i);
  }
  function dialScroll() {
    if (!wide()) return;
    const r = dial.getBoundingClientRect(), total = dial.offsetHeight - innerHeight;
    if (r.top > innerHeight || r.bottom < 0) return;
    setDial(Math.min(N - 1, Math.floor(clamp(-r.top / Math.max(1, total)) * N)));
  }
  panel.addEventListener("click", e => { const b = e.target.closest("[data-step]"); if (b) goDial(cur + +b.dataset.step); });
  ring.addEventListener("click", e => { const t = e.target.closest(".tk"); if (t) goDial(+t.dataset.i); });
  new ResizeObserver(placeTicks).observe(ring);
  setDial(0);

  /* ---------- Route: districts, exits and the flight path ---------- */
  const route = $("#route");
  {
    let n = 0;
    const media = d => {
      const m = d.media;
      if (m.type === "arches") return `<div class="d-media arches"><span class="shelf"></span>${m.imgs.map(s => `<span class="arch"><img src="${img(s)}" alt="" loading="lazy" decoding="async"></span>`).join("")}</div>`;
      if (m.type === "video") return `<div class="d-media"><video muted loop playsinline preload="none" poster="assets/media/${m.poster}.jpg" data-src="assets/media/${m.src}.mp4" aria-hidden="true"></video></div>`;
      return `<div class="d-media"><img src="${img(m.src)}" alt="" loading="lazy" decoding="async" data-par=".08"></div>`;
    };
    $("#districts").innerHTML = DI.map((d, i) => {
      const exits = d.exits.map(e => {
        n++;
        if (typeof e === "string") { const p = pById(e);
          return `<button class="exit" type="button" data-open="${p.id}"><span class="ex-n">Exit ${n}</span>${app(p.id, "sm")}<span><b>${esc(p.name)}${p.soon ? ' <em class="soon">Soon</em>' : ""}</b><small>${esc(p.short)}</small></span><i data-lucide="arrow-up-right"></i></button>`; }
        return `<a class="exit" href="#contact" data-interest="${esc(e.interest)}"><span class="ex-n">Exit ${n}</span><span class="app sm" style="--a:${d.color};--b:#1a1f2e"><i data-lucide="${e.icon}"></i></span><span><b>${esc(e.name)}</b><small>${esc(e.d)}</small></span><i data-lucide="arrow-up-right"></i></a>`;
      }).join("");
      return `<div class="district${i % 2 ? " alt" : ""}" style="--c:${d.color}" id="d-${d.id}">
        <span class="d-tag"><i></i>${esc(d.name)}</span>
        <div class="d-card rv">${media(d)}<div class="lamps" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="d-body"><small>${esc(d.name)} · ${d.exits.length} exits</small><h3>${esc(d.title)}</h3><p>${esc(d.sub)}</p>
          <div class="chips">${d.chips.map(c => `<span>${esc(c)}</span>`).join("")}</div></div></div>
        <div class="d-gut"></div>
        <div class="exits">${exits}</div></div>`;
    }).join("");
  }
  // Lazy-play district videos
  const vidObs = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!reduced) v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: "200px" });
  $$("video[data-src]", route).forEach(v => vidObs.observe(v));

  const road = $("#road"), plane = $("#plane");
  let roadPath = null, roadGlow = null, roadLen = 0, samples = [], lastProg = -1;
  function buildRoad() {
    const rb = route.getBoundingClientRect();
    const pts = $$(".d-gut", route).map(g => { const r = g.getBoundingClientRect(); return { x: r.left + r.width / 2 - rb.left, top: r.top - rb.top, bot: r.bottom - rb.top }; });
    if (!pts.length) return;
    const mob = !wide();
    let d = `M${pts[0].x},${pts[0].top + (mob ? 10 : 40)}`;
    pts.forEach((p, i) => {
      const nx = pts[i + 1];
      if (!nx) { d += ` L${p.x},${p.bot - 40}`; return; }
      const midY = (p.bot + nx.top) / 2, dx = nx.x - p.x;
      if (Math.abs(dx) < 2) { d += ` L${nx.x},${midY}`; return; }
      const s = Math.sign(dx), R = Math.min(90, Math.abs(dx) / 2, (nx.top - p.bot) / 2 + 60);
      d += ` L${p.x},${midY - R} Q${p.x},${midY} ${p.x + s * R},${midY} L${nx.x - s * R},${midY} Q${nx.x},${midY} ${nx.x},${midY + R}`;
    });
    const w = mob ? 12 : 26;
    road.setAttribute("viewBox", `0 0 ${rb.width} ${rb.height}`);
    road.innerHTML = `<path d="${d}" fill="none" stroke="rgba(255,214,70,.07)" stroke-width="${w * 2.6}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="#ebe5d4" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>
      <path id="roadGlow" d="${d}" fill="none" stroke="rgba(255,214,70,.28)" stroke-width="${w * 2.2}" stroke-linecap="round" stroke-linejoin="round"/>
      <path id="roadDone" d="${d}" fill="none" stroke="#ffd84a" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="#17140c" stroke-width="${mob ? 1.5 : 2.5}" stroke-dasharray="${mob ? "8 8" : "14 12"}" stroke-linecap="round" stroke-linejoin="round"/>`;
    roadPath = $("#roadDone"); roadGlow = $("#roadGlow"); roadLen = roadPath.getTotalLength();
    roadPath.style.strokeDasharray = roadGlow.style.strokeDasharray = `${roadLen} ${roadLen}`;
    samples = [];
    for (let l = 0; l <= roadLen; l += 6) { const q = roadPath.getPointAtLength(l); samples.push([l, q.x, q.y]); }
    lastProg = -1; flyPlane();
  }
  function flyPlane() {
    if (!roadPath || !samples.length) return;
    const rb = route.getBoundingClientRect();
    if (rb.bottom < -200 || rb.top > innerHeight + 200) return;
    const target = innerHeight * .55 - rb.top;
    let k = samples.findIndex(s => s[2] >= target);
    if (k < 0) k = samples.length - 1;
    // follow path monotonically: never jump back to an earlier y on the same scroll position
    const [l, x, y] = samples[Math.max(0, k)];
    const prog = Math.max(0, l);
    if (prog === lastProg) return; lastProg = prog;
    roadPath.style.strokeDashoffset = roadGlow.style.strokeDashoffset = roadLen - prog;
    const a = samples[Math.max(0, k - 2)], b = samples[Math.min(samples.length - 1, k + 2)];
    const ang = Math.atan2(b[2] - a[2], b[1] - a[1]) * 180 / Math.PI;
    plane.style.transform = `translate3d(${x}px,${y}px,0)`;
    plane.firstElementChild && (plane.firstElementChild.style.transform = `rotate(${ang + 45}deg)`);
  }

  /* ---------- Enterprise dashboard ---------- */
  {
    const a = [30, 38, 35, 48, 44, 56, 52, 64, 61, 72, 70, 84], b = [22, 25, 28, 27, 33, 35, 34, 40, 42, 41, 46, 49];
    const path = d => d.map((v, i) => `${i ? "L" : "M"}${(i / (d.length - 1)) * 400},${125 - v * 1.3}`).join("");
    $("#nepChart").innerHTML = `<defs><linearGradient id="ng" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffde59" stop-opacity=".3"/><stop offset="1" stop-color="#ffde59" stop-opacity="0"/></linearGradient></defs>
      ${[30, 65, 100].map(y => `<line x1="0" x2="400" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.06)"/>`).join("")}
      <path d="${path(a)}L400,130L0,130Z" fill="url(#ng)"/><path d="${path(a)}" fill="none" stroke="#ffde59" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
      <path d="${path(b)}" fill="none" stroke="#5271ff" stroke-width="2" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>`;
    const tiles = [["For you", "sparkles", "Every platform, one place"], ["Sell", "headset", "CRM, quotes and orders"], ["Stock", "boxes", "Inventory and deliveries"],
      ["People", "users", "HR and payroll"], ["Money", "wallet", "Neural Pay and finance"], ["Learn", "graduation-cap", "Nova Academia courses"], ["Connect", "radio-tower", "NuroSpace networks"]];
    const box = $("#nepApps");
    box.innerHTML = tiles.map(([n, i, d], k) => `<div class="b-app${k ? "" : " on"}"><i data-lucide="${i}"></i><b>${n}</b><small>${d}</small></div>`).join("");
    const words = ["CRM, ERP and HR", "Payroll and finance", "Stock and deliveries", "Payments and learning"], w = $("#nepWord");
    let t = 0;
    const nepSec = $("#enterprise"); let nepIn = false;
    new IntersectionObserver(es => nepIn = es[0].isIntersecting).observe(nepSec);
    const tilesShown = () => innerWidth <= 1100 ? 4 : 7;   // matches the CSS grid
    if (!reduced) setInterval(() => {
      if (document.hidden || !nepIn) return;
      t++; const all = $$(".b-app", box), vis = all.slice(0, tilesShown());
      all.forEach(x => x.classList.remove("on")); if (vis.length) vis[t % vis.length].classList.add("on");
      w.classList.add("out"); setTimeout(() => { w.textContent = words[t % words.length]; w.classList.remove("out"); }, 350);
    }, 2400);
  }

  /* ---------- Nuro ---------- */
  const nuro = $("#nuro"), nLines = $$(".nl", nuro), nApps = $("#nuroApps");
  const nSphere = NCESphere($("#nuroSphere"), { n: 950, r: .34 });
  nApps.innerHTML = DP.map(p => app(p.id)).join("");
  function placeNuroApps(on) {
    const vis = $(".nuro-vis"), R = vis.clientWidth * .47;
    $$(".app", nApps).forEach((a, i) => {
      const ang = (-80 + i * (160 / (N - 1))) * Math.PI / 180;
      a.style.transform = on ? `translate(${Math.cos(ang) * R}px,${Math.sin(ang) * R}px)` : "translate(0,0) scale(.3)";
    });
    nApps.classList.toggle("on", on);
  }
  let nOn = null;
  function nuroScroll() {
    if (!wide()) { if (nOn !== true) { nSphere.set({ state: 2 }); placeNuroApps(true); nOn = true; } return; }
    const r = nuro.getBoundingClientRect(), total = nuro.offsetHeight - innerHeight;
    if (r.top > innerHeight || r.bottom < 0) return;
    const p = clamp(-r.top / Math.max(1, total));
    nSphere.set({ state: clamp((p - .22) / .2) + clamp((p - .58) / .16) });
    const li = p < .38 ? 0 : p < .7 ? 1 : 2;
    nLines.forEach((l, i) => l.classList.toggle("on", i === li));
    const on = p > .72; if (on !== nOn) { placeNuroApps(on); nOn = on; }
  }

  /* ---------- Ask board ---------- */
  {
    const qs = $("#askQs"), as = $("#askAs"), core = $(".ask-core"), lines = $("#askLines");
    NCESphere($("#askSphere"), { n: 760, r: .4, state: 2, spin: .3, fps: 30 });
    qs.innerHTML = ASK.map((q, i) => `<li${i ? "" : ' class="on"'}><button type="button" data-q="${i}">“${esc(q.q)}”</button></li>`).join("");
    const ansIcon = { "NuroPharm OS": "nuropharm", NuroDial: "nurodial", "School OS": "school", NuroSpace: "nurospace" };
    as.innerHTML = ASK.map((q, i) => `<div class="ans${i ? "" : " on"}">${app(ansIcon[q.t], "sm")}<div><b>${esc(q.t)}</b><p>${esc(q.a)}</p></div></div>`).join("");
    let ai = 0, timer;
    const setAsk = i => {
      ai = i;
      $$("li", qs).forEach((l, k) => l.classList.toggle("on", k === i));
      $$(".ans", as).forEach((a, k) => a.classList.toggle("on", k === i));
      drawLines();
    };
    function drawLines() {
      if (!wide()) { lines.innerHTML = ""; return; }
      const cb = core.getBoundingClientRect(), cx = cb.width / 2, cy = cb.height / 2, R = cb.width * .42;
      const out = [];
      $$("li button", qs).forEach((b, k) => {
        const r = b.getBoundingClientRect(), x = r.right - cb.left + 14, y = r.top + r.height / 2 - cb.top;
        const ang = Math.atan2(y - cy, x - cx), ex = cx + Math.cos(ang) * R, ey = cy + Math.sin(ang) * R;
        out.push(`<path d="M${x},${y} C${x + 60},${y} ${ex - 40},${ey} ${ex},${ey}" class="${k === ai ? "on" : ""}"/>`);
      });
      $$(".ans", as).forEach((a, k) => {
        const r = a.getBoundingClientRect(), x = r.left - cb.left - 14, y = r.top + r.height / 2 - cb.top;
        const ang = Math.atan2(y - cy, x - cx), ex = cx + Math.cos(ang) * R, ey = cy + Math.sin(ang) * R;
        out.push(`<path d="M${ex},${ey} C${ex + 40},${ey} ${x - 60},${y} ${x},${y}" class="${k === ai ? "on" : ""}"/>`);
      });
      lines.innerHTML = `<style>#askLines path{fill:none;stroke:rgba(255,214,70,.22);stroke-width:2.2;stroke-dasharray:.1 7;stroke-linecap:round}#askLines path.on{stroke:#ffde59;stroke-width:2.8}</style>` + out.join("");
    }
    const auto = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => !document.hidden && setAsk((ai + 1) % ASK.length), 3800); };
    qs.addEventListener("click", e => { const b = e.target.closest("[data-q]"); if (b) { setAsk(+b.dataset.q); auto(); } });
    new ResizeObserver(drawLines).observe(document.querySelector(".ask-board"));
    auto();
  }

  /* ---------- Comparison table ---------- */
  {
    const Y = `<span class="yes"><i data-lucide="check"></i></span>`, N0 = `<span class="no">–</span>`, Pt = `<span class="part">Partly</span>`;
    const rows = [["Industry-specific software", Y, N0, Y], ["People to run operations", N0, Y, Y], ["Data, analytics and AI", Pt, N0, Y],
      ["Cloud hosting and connectivity", Pt, N0, Y], ["Training for your teams", N0, Pt, Y], ["One account manager for everything", N0, Pt, Y], ["Local presence, global standards", Pt, Pt, Y]];
    $("#cmpTable tbody").innerHTML = rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row" style="text-align:left;padding-left:0;font-weight:400;color:#e8e8ec;font-size:15px;border-top:1px solid var(--line)">${c}</th>` : `<td class="${i === 3 ? "us" : ""}">${c}</td>`).join("")}</tr>`).join("");
  }

  /* ---------- Industries ---------- */
  const PX = window.NCE_PX;
  const IMG = { telecom: PX.tower, health: "doctor", finance: PX.mobile, gov: PX.gov, edu: "classroom", wholesale: PX.warehouse, retail: "market", agri: "farmer", ngo: "students", logistics: PX.truck, ecom: PX.marketWoman, bpo: "callcenter" };
  const tabs = $("#indTabs"), ipanel = $("#indPanel");
  tabs.innerHTML = IND.map((d, i) => `<button class="tab" role="tab" id="tab-${d.id}" aria-selected="${i === 0}" aria-controls="indPanel" tabindex="${i ? -1 : 0}" data-i="${i}"><i data-lucide="${d.icon}"></i>${esc(d.name)}</button>`).join("");
  function showInd(i) {
    const d = IND[i];
    $$(".tab", tabs).forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
    ipanel.setAttribute("aria-labelledby", `tab-${d.id}`);
    ipanel.innerHTML = `<div class="ind-photo"><img src="${img(IMG[d.id] || "team")}" alt="" decoding="async">
        <div class="ind-out"><h4>Outcomes to expect</h4><ul>${d.outcomes.map(o => `<li><i data-lucide="check"></i><span>${esc(o)}</span></li>`).join("")}</ul>
        <a class="btn sun" href="#contact" data-industry="${esc(d.name)}">Talk to a specialist <i data-lucide="arrow-right"></i></a></div></div>
      <div class="ind-info"><span class="ibadge"><i data-lucide="${d.icon}"></i></span><h3>${esc(d.name)}</h3>
        <div><h5>The challenge</h5><p>${esc(d.challenge)}</p></div>
        <div><h5>How Neural helps</h5><p>${esc(d.solution)}</p></div>
        <div><h5>Your Neural stack</h5><div class="stack">${d.stack.map(s => { const p = P.find(x => x.name === s); return `<span><i data-lucide="${p ? p.icon : "sparkles"}"></i>${esc(s)}</span>`; }).join("")}</div></div></div>`;
    ipanel.style.animation = "none"; ipanel.offsetHeight; ipanel.style.animation = "";
    icons();
  }
  tabs.addEventListener("click", e => { const b = e.target.closest(".tab"); if (b) showInd(+b.dataset.i); });
  tabs.addEventListener("keydown", e => {
    if (!/Arrow(Left|Right)/.test(e.key)) return;
    const c = $$(".tab", tabs).findIndex(t => t.getAttribute("aria-selected") === "true");
    const n = (c + (e.key === "ArrowRight" ? 1 : -1) + IND.length) % IND.length;
    showInd(n); $$(".tab", tabs)[n].focus(); $$(".tab", tabs)[n].scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  showInd(0);

  /* ---------- About: mission + pillars ---------- */
  if (AB && $("#pillars")) {
    $("#mission").textContent = AB.mission;
    $("#pillars").innerHTML = AB.pillars.map((x, i) => `<div class="pillar rv ${["", "d1", "d2", "d3", "d1"][i]}"><span class="ibadge"><i data-lucide="${x.icon}"></i></span><h4>${esc(x.h)}</h4><p>${esc(x.d)}</p></div>`).join("");
  }
  /* capability marquee */
  $$("[data-marquee]").forEach(el => {
    const items = el.dataset.marquee.split("|");
    const row = items.map(t => `<span>${esc(t)}</span><i aria-hidden="true">✦</i>`).join("");
    el.innerHTML = `<div class="mq-track">${row}${row}</div>`;
  });

  /* ---------- Catalogue: everything we do ---------- */
  const cat = $("#catalogue");
  if (cat) {
    const grid = $("#catGrid"), tabsC = $("#catTabs");
    const svcCard = (x, kind) => `<button class="cat-card" type="button" data-svc="${esc(x.name)}" data-kind="${kind}">
        <span class="ibadge"><i data-lucide="${x.icon}"></i></span><span class="cc-t"><b>${esc(x.name)}</b><small>${esc(x.d)}</small></span>
        <span class="cc-go"><i data-lucide="arrow-up-right"></i></span></button>`;
    const VIEWS = {
      platforms: () => groups.map(g => `<div class="cat-grp"><h5>${esc(g)}</h5><div class="cat-cards">${P.filter(p => p.group === g).map(p =>
        `<button class="cat-card" type="button" data-open="${p.id}">${app(p.id, "sm")}<span class="cc-t"><b>${esc(p.name)}${p.soon ? ' <em class="soon">Soon</em>' : ""}</b><small>${esc(p.short)}</small></span><span class="cc-go"><i data-lucide="arrow-up-right"></i></span></button>`).join("")}</div></div>`).join(""),
      services: () => [...new Set(SV.map(x => x.grp))].map(g => `<div class="cat-grp"><h5>${esc(g)}</h5><div class="cat-cards">${SV.filter(x => x.grp === g).map(x => svcCard(x, "service")).join("")}</div></div>`).join(""),
      saas: () => `<div class="cat-grp"><h5>Industry SaaS, configured for your sector</h5><div class="cat-cards">${SAAS.map(x => svcCard(x, "saas")).join("")}</div></div>`
    };
    const setCat = k => {
      $$(".tab", tabsC).forEach(t => t.setAttribute("aria-selected", t.dataset.k === k));
      grid.innerHTML = VIEWS[k](); grid.style.animation = "none"; grid.offsetHeight; grid.style.animation = ""; icons();
    };
    tabsC.addEventListener("click", e => { const t = e.target.closest(".tab"); if (t) setCat(t.dataset.k); });
    document.addEventListener("click", e => { const a = e.target.closest("[data-cat]"); if (a) { setMega(false); setCat(a.dataset.cat); } });
    setCat("platforms");
    grid.addEventListener("pointermove", e => { const c = e.target.closest(".cat-card"); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty("--mx", `${e.clientX - r.left}px`); });
    $("#catCount").textContent = `${P.length} platforms · ${SV.length} services · ${SAAS.length} industry solutions`;
  }

  /* ---------- Models & FAQ ---------- */
  $("#models").innerHTML = M.map((m, i) => `<div class="model rv ${["", "d1", "d2"][i % 3]}"><div class="top"><i data-lucide="${m.icon}"></i><span class="tag">${esc(m.tag)}</span></div><h4>${esc(m.name)}</h4><p>${esc(m.d)}</p></div>`).join("");
  $("#faqList").innerHTML = FAQ.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}<span class="pm"><i data-lucide="plus"></i></span></summary><p>${esc(a)}</p></details>`).join("");

  /* ---------- Join globe & footer ---------- */
  const joinG = NCEGlobe($("#joinGlobe"), { lat: 25, lon: 22, spin: 1.5, sparks: true, orbits: false, fps: 30 });
  function joinLayout() {
    const c = $("#joinGlobe"), W = c.clientWidth, H = c.clientHeight, m = Math.min(W, H), R = Math.max(W * .55, 320);
    joinG.set({ r: R / m, cx: .5, cy: (H * .22 + R) / H });
  }
  joinLayout();

  $("#fCols").innerHTML = DI.map(d => `<div><h5>${esc(d.name.replace(/ (Avenue|Way|Street|Row)$/, ""))}</h5><ul>${d.exits.map(e => {
    if (typeof e === "string") { const p = pById(e); return `<li><a href="#platforms" data-open="${p.id}"><i class="d" style="--c:${d.color}"></i>${esc(p.name)}</a></li>`; }
    return `<li><a href="#contact" data-interest="${esc(e.interest)}"><i class="d" style="--c:${d.color}"></i>${esc(e.name)}</a></li>`;
  }).join("")}</ul></div>`).join("");
  $("#fSupport").innerHTML = `<li><a data-wa target="_blank" rel="noopener" href="${waLink()}">WhatsApp</a></li><li><a href="mailto:${esc(C.email)}">Email us</a></li><li><a href="tel:+${esc(C.whatsapp)}">Call ${esc(C.phoneDisplay)}</a></li>`;
  /* ---------- Socials & funnels (only filled-in links are shown) ---------- */
  const SOC = [["linkedin", "LinkedIn", "linkedin"], ["facebook", "Facebook", "facebook"], ["instagram", "Instagram", "instagram"], ["x", "X (Twitter)", "twitter"],
    ["tiktok", "TikTok", "music-2"], ["youtube", "YouTube", "youtube"], ["whatsappChannel", "WhatsApp Channel", "radio"]];
  const socialLinks = [{ k: "whatsapp", l: "WhatsApp", i: "message-circle", u: waLink() },
    ...SOC.filter(([k]) => C.socials && C.socials[k]).map(([k, l, i]) => ({ k, l, i, u: C.socials[k] }))];
  const socHTML = cls => socialLinks.map(s => `<a class="${cls} soc-${s.k}" href="${esc(s.u)}" target="_blank" rel="noopener" aria-label="${esc(s.l)}" title="${esc(s.l)}"><i data-lucide="${s.i}"></i></a>`).join("");
  $$("[data-socials]").forEach(el => el.innerHTML = socHTML("icon-btn"));
  const FUN = (C.funnels || []).filter(f => f && f.url);
  $$("[data-funnels]").forEach(el => {
    if (!FUN.length) { el.hidden = true; return; }
    el.innerHTML = FUN.map(f => `<a class="funnel" href="${esc(f.url)}" target="_blank" rel="noopener"><span class="ibadge"><i data-lucide="${esc(f.icon || "arrow-up-right")}"></i></span><span><b>${esc(f.label)}</b>${f.d ? `<small>${esc(f.d)}</small>` : ""}</span><i data-lucide="arrow-up-right"></i></a>`).join("");
  });
  NCEDotText($("#dotWord"), "Neural Cloud", { gap: 8, fps: 24 });

  /* ---------- Contact cards ---------- */
  $("#ccards").innerHTML = `
    <a class="ccard wa" href="${waLink()}" target="_blank" rel="noopener"><span class="ibadge"><i data-lucide="message-circle"></i></span><span><b>WhatsApp</b><small>${esc(C.phoneDisplay)} · fastest reply</small></span></a>
    <a class="ccard" href="mailto:${esc(C.email)}"><span class="ibadge"><i data-lucide="mail"></i></span><span><b>Email</b><small>${esc(C.email)}</small></span></a>
    <a class="ccard" href="tel:+${esc(C.whatsapp)}"><span class="ibadge"><i data-lucide="phone"></i></span><span><b>Call ${esc(C.phoneDisplay)}</b><small>${esc(C.hours)}</small></span></a>
    <div class="ccard"><span class="ibadge"><i data-lucide="map-pin"></i></span><span><b>Where we are</b><small>${esc(C.location)}</small></span></div>`;

  /* ---------- Platform modal ---------- */
  const modal = $("#modal");
  let lastFocus;
  function openModal(id) {
    const p = pById(id); if (!p) return;
    lastFocus = document.activeElement;
    $("#modalBody").innerHTML = `${app(p.id, "lg")}<div class="m-cat">${esc(p.cat)}${p.soon ? ' · <em class="soon">Coming soon</em>' : ""}</div><h3 id="m-title">${esc(p.name)}</h3><p class="desc">${esc(p.desc)}</p>
      <div class="feat-grid">${p.feats.map(f => `<div><i data-lucide="check"></i>${esc(f)}</div>`).join("")}</div>
      <p class="who"><b>Built for:</b> ${esc(p.who)}</p>
      <div class="cta-row"><a class="btn sun" href="#contact" data-interest="${esc(p.name)}" data-close>${p.soon ? "Register interest" : "Book a demo"} <i data-lucide="arrow-right"></i></a>
      <a class="btn wa" href="${waLink(`Hi Neural Cloud, I'd like to learn more about ${p.name}.`)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Ask on WhatsApp</a></div>`;
    showModal();
  }
  function showModal() {
    icons(); modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    lockScroll(true); $(".modal-box", modal).scrollTop = 0;
    setTimeout(() => $(".x", modal).focus({ preventScroll: true }), 50);
  }
  // Services and industry SaaS open the same sheet, with a WhatsApp enquiry ready to send
  function openService(name, kind) {
    const x = (kind === "saas" ? SAAS : SV).find(v => v.name === name); if (!x) return;
    lastFocus = document.activeElement;
    const interest = x.interest || "BPO services";
    const related = kind === "saas" ? "Configured from our platforms and adapted to your sector's rules, with onboarding, training and support included."
      : "Delivered by our Zambia-based team on a contract, project or retainer basis, with a dedicated account manager and clear SLAs.";
    $("#modalBody").innerHTML = `<span class="app lg" style="--a:#ffde59;--b:#c48a00"><i data-lucide="${x.icon}"></i></span>
      <div class="m-cat">${kind === "saas" ? "Industry SaaS" : esc(x.grp)}</div><h3 id="m-title">${esc(x.name)}</h3><p class="desc">${esc(x.d)}</p>
      <p class="who" style="margin-top:16px">${esc(related)}</p>
      <div class="cta-row"><a class="btn sun" href="#contact" data-interest="${esc(interest)}" data-close>Request a proposal <i data-lucide="arrow-right"></i></a>
      <a class="btn wa" href="${waLink(`Hi Neural Cloud, I'm interested in ${x.name}. Can we talk?`)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Ask on WhatsApp</a></div>`;
    showModal();
  }
  function closeModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); lockScroll(false); lastFocus && lastFocus.focus({ preventScroll: true }); }
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); setMega(false); openModal(o.dataset.open); return; }
    const v = e.target.closest("[data-svc]"); if (v) { e.preventDefault(); openService(v.dataset.svc, v.dataset.kind); }
  });

  /* ---------- Prefill consultation from CTAs ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-interest],[data-industry]"); if (!a) return;
    if (a.dataset.interest) { const cb = $$("#c-interests input").find(i => i.value === a.dataset.interest); if (cb) cb.checked = true; }
    if (a.dataset.industry) $("#c-industry").value = a.dataset.industry;
  });

  /* ---------- Consultation form (multi-step funnel) ---------- */
  const interests = [...P.map(p => p.name), "BPO services", "Data & analytics", "AI solutions", "Cloud hosting", "Digital marketing", "Web & app design", "Training", "Consulting", "Customization & integration"];
  $("#c-interests").innerHTML = interests.map((x, i) => `<label><input type="checkbox" id="ci-${i}" value="${esc(x)}">${esc(x)}</label>`).join("");
  $("#c-industry").insertAdjacentHTML("beforeend", IND.map(d => `<option>${esc(d.name)}</option>`).join("") + "<option>Other</option>");

  const form = $("#consultForm"), panes = $$(".f-pane", form), dots = $$(".f-steps span", form);
  let fs = 0;
  const setErr = (el, m) => { const f = el.closest(".field"); if (!f) return; f.classList.toggle("err", !!m); const s = $(".msg", f); if (s) s.textContent = m || ""; };
  function validStep(i) {
    let ok = true;
    $$("[required]", panes[i]).forEach(el => {
      if (el.type === "checkbox") return;
      let m = "";
      if (!el.value.trim()) m = "Please fill this in.";
      else if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value)) m = "Please enter a valid email.";
      else if (el.type === "tel" && el.value.replace(/\D/g, "").length < 7) m = "Please enter a valid phone number.";
      setErr(el, m); if (m) ok = false;
    });
    if (i === 2) {
      const any = $$("#c-interests input:checked").length > 0;
      $("#interest-msg").textContent = any ? "" : "Pick at least one area.";
      const c = $("#c-consent").checked;
      $("#consent-msg").textContent = c ? "" : "Please confirm we may contact you.";
      ok = ok && any && c;
    }
    if (!ok) { const f = $(".err input, .err select", panes[i]); f && f.focus(); }
    return ok;
  }
  function goStep(i) {
    fs = i;
    panes.forEach((p, k) => p.classList.toggle("on", k === i));
    dots.forEach((d, k) => { d.classList.toggle("on", k === i); d.classList.toggle("done", k < i); });
    $("#fBack").hidden = i === 0; $("#fNext").hidden = i === 2; $("#fSubmit").hidden = i !== 2;
  }
  $("#fNext").addEventListener("click", () => validStep(fs) && goStep(fs + 1));
  $("#fBack").addEventListener("click", () => goStep(fs - 1));
  form.addEventListener("input", e => { if (e.target.closest(".field.err")) setErr(e.target, ""); });
  form.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.tagName === "INPUT" && fs < 2) { e.preventDefault(); $("#fNext").click(); } });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!validStep(2)) return;
    const d = {
      name: $("#c-name").value.trim(), email: $("#c-email").value.trim(), phone: $("#c-phone").value.trim(), title: $("#c-title").value.trim(),
      organization: $("#c-org").value.trim(), country: $("#c-country").value, industry: $("#c-industry").value, size: $("#c-size").value,
      interests: $$("#c-interests input:checked").map(i => i.value).join(", "), projectType: $("#c-type").value, timeline: $("#c-time").value, message: $("#c-msg").value.trim()
    };
    const btn = $("#fSubmit"); btn.disabled = true; btn.textContent = "Sending…";
    const ok = await sendLead("consultation", d);
    const summary = `Consultation request\n\nName: ${d.name}\nTitle: ${d.title || "-"}\nEmail: ${d.email}\nPhone: ${d.phone}\nOrganization: ${d.organization}\nCountry: ${d.country}\nIndustry: ${d.industry}\nSize: ${d.size || "-"}\nInterests: ${d.interests}\nProject type: ${d.projectType || "-"}\nTimeline: ${d.timeline || "-"}\n\n${d.message}`;
    form.hidden = true;
    const done = $("#formDone"); done.hidden = false;
    const first = esc(d.name.split(" ")[0]);
    done.innerHTML = ok
      ? `<div class="success"><div class="big"><i data-lucide="check"></i></div><h3>Thank you, ${first}!</h3><p>We've received your request and will reply within one business day. Want to speed things up?</p>
         <div class="cta-row"><a class="btn wa" href="${waLink(summary)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Continue on WhatsApp</a><button class="btn line" type="button" id="again">New request</button></div></div>`
      : `<div class="success"><div class="big alt"><i data-lucide="send"></i></div><h3>Almost there, ${first}</h3><p>Your request is ready. Choose how to send it to our team:</p>
         <div class="cta-row"><a class="btn wa" href="${waLink(summary)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Send via WhatsApp</a><a class="btn sun" href="${mailLink("Consultation request: " + d.organization, summary)}"><i data-lucide="mail"></i> Send via email</a></div>
         <div class="summary">${esc(summary)}</div>
         <div class="cta-row" style="margin-top:12px"><button class="btn sm line" type="button" id="copySum"><i data-lucide="copy"></i> Copy details</button><button class="btn sm line" type="button" id="again">Start over</button></div>
         <p class="fine" style="margin-top:12px">Email not opening? Send the details to ${esc(C.email)}.</p></div>`;
    btn.disabled = false; btn.innerHTML = `Request consultation <i data-lucide="send"></i>`;
    icons();
    const cp = $("#copySum");
    cp && cp.addEventListener("click", async () => { try { await navigator.clipboard.writeText(summary); toast("Details copied"); } catch (e) { toast("Copy isn't available here. Select the text instead."); } });
    $("#again").addEventListener("click", () => { form.reset(); form.hidden = false; done.hidden = true; goStep(0); });
    done.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  });

  /* ---------- Newsletter ---------- */
  $("#newsForm").addEventListener("submit", async e => {
    e.preventDefault();
    const inp = $("#n-email"), note = $("#newsNote");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value)) { note.className = "note"; note.textContent = "Please enter a valid email address."; inp.focus(); return; }
    const ok = await sendLead("newsletter", { email: inp.value.trim() });
    note.className = "note ok";
    note.innerHTML = ok ? "You're on the list. Welcome aboard."
      : `Almost done: <a href="${mailLink("Subscribe to the Neural brief", "Please add " + inp.value.trim() + " to the Neural brief.")}">send your subscription by email</a>.`;
    if (ok) inp.value = "";
  });

  /* ---------- Solution finder (quiz funnel) ---------- */
  const goals = [
    { k: "grow", l: "Win more customers", i: "rocket" }, { k: "cx", l: "Better customer experience", i: "heart-handshake" },
    { k: "control", l: "Control stock, cash & operations", i: "gauge" }, { k: "data", l: "Decisions from data", i: "chart-line" },
    { k: "outsource", l: "Outsource a function", i: "users" }, { k: "connect", l: "Connectivity & cloud", i: "wifi" }];
  const sizes = [{ k: "sme", l: "Small business (1–50)", i: "store" }, { k: "mid", l: "Growing (51–250)", i: "building-2" }, { k: "ent", l: "Enterprise (250+)", i: "factory" }, { k: "pub", l: "Public sector / NGO", i: "landmark" }];
  const qs = [
    { q: "Which sector are you in?", opts: IND.map(d => ({ k: d.id, l: d.name, i: d.icon })) },
    { q: "What's your top goal right now?", opts: goals },
    { q: "How big is your organization?", opts: sizes }];
  const ans = [];
  let qi = 0;
  const quiz = $("#quiz");
  function renderQ() {
    if (qi >= qs.length) return renderResult();
    const q = qs[qi];
    quiz.innerHTML = `<div class="progress"><i style="width:${(qi / qs.length) * 100 + 8}%"></i></div>
      <div class="q-step">Question ${qi + 1} of ${qs.length}</div><h4>${esc(q.q)}</h4>
      <div class="opts">${q.opts.map(o => `<button class="opt ${ans[qi] === o.k ? "sel" : ""}" type="button" data-k="${o.k}"><i data-lucide="${o.i}"></i>${esc(o.l)}</button>`).join("")}</div>
      <div class="q-nav">${qi ? `<button class="btn sm line" type="button" data-q="back"><i data-lucide="arrow-left"></i> Back</button>` : "<span></span>"}<span class="fine" style="align-self:center">Tap an answer to continue</span></div>`;
    icons();
  }
  function recommend() {
    const ind = IND.find(d => d.id === ans[0]), g = ans[1], sz = ans[2];
    const pick = new Set();
    ind.stack.forEach(s => P.find(p => p.name === s) && pick.add(s));
    const ctl = { health: "NuroPharm OS", retail: "Retail OS", ecom: "Retail OS", edu: "School OS", gov: "Neural GovTech", telecom: "NuroDial", bpo: "NuroDial" }[ans[0]] || "Wholesale OS";
    const byGoal = { grow: ["NuroDial", "Digital marketing"], cx: ["NuroDial", "Neural AI Labs"], control: [ctl], data: ["Neural Data Intelligence"], outsource: ["BPO services"], connect: ["NuroSpace", "Neural Cloud Platform"] }[g];
    const list = [...new Set([...byGoal, ...pick])];
    if (sz === "ent" || sz === "pub") list.push("Neural Enterprise Platform");
    return { ind, list: [...new Set(list)].slice(0, 4) };
  }
  const extra = {
    "Data & analytics": { icon: "chart-line", short: "Dashboards, KPI monitoring, forecasting and churn prediction." },
    "BPO services": { icon: "headset", short: "IT support, telemarketing, research and customer service teams." },
    "Digital marketing": { icon: "megaphone", short: "SEO, social and content campaigns that bring in qualified leads." },
    "AI solutions": { icon: "bot", short: "AI agents and automation that support customers around the clock." },
    "Cloud hosting": { icon: "cloud", short: "Managed hosting, backups and disaster recovery." } };
  function renderResult() {
    const { ind, list } = recommend();
    const goal = goals.find(x => x.k === ans[1]).l, size = sizes.find(x => x.k === ans[2]).l;
    quiz.innerHTML = `<div class="progress"><i style="width:100%"></i></div><div class="result">
      <div class="q-step">Your recommendation</div><h4>Your Neural stack for ${esc(ind.name.toLowerCase())}</h4>
      <p class="fine" style="font-size:15px">Goal: ${esc(goal.toLowerCase())} · ${esc(size)}</p>
      <div class="rec">${list.map(n => { const p = P.find(x => x.name === n); return p ? `<div>${app(p.id, "sm")}<span><b>${esc(p.name)}</b><small>${esc(p.short)}</small></span></div>`
        : `<div><span class="ibadge"><i data-lucide="${extra[n].icon}"></i></span><span><b>${esc(n)}</b><small>${esc(extra[n].short)}</small></span></div>`; }).join("")}</div>
      <div class="cta-row"><a class="btn sun" href="#contact" id="useRec">Book a free consultation <i data-lucide="arrow-right"></i></a>
      <a class="btn wa" href="${waLink(`Hi Neural Cloud! I used your solution finder. Sector: ${ind.name}. Goal: ${goal}. Size: ${size}. Recommended: ${list.join(", ")}. I'd like to discuss.`)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Discuss on WhatsApp</a></div>
      <button class="link-btn" type="button" data-q="restart" style="margin-top:16px">Start again</button></div>`;
    icons();
    sendLead("finder", { sector: ind.name, goal, size, recommended: list.join(", ") });
    $("#useRec").addEventListener("click", () => {
      $("#c-industry").value = ind.name;
      const sz = { sme: "11–50 people", mid: "51–250 people", ent: "1,000+ people" }[ans[2]]; if (sz) $("#c-size").value = sz;
      $$("#c-interests input").forEach(i => { if (list.includes(i.value)) i.checked = true; });
      $("#c-msg").value ||= `From the solution finder. Goal: ${goal}.`;
    });
  }
  quiz.addEventListener("click", e => {
    const o = e.target.closest(".opt");
    if (o) { ans[qi] = o.dataset.k; o.classList.add("sel"); setTimeout(() => { qi++; renderQ(); }, 220); return; }
    const n = e.target.closest("[data-q]"); if (!n) return;
    if (n.dataset.q === "back") qi--; else { qi = 0; ans.length = 0; }
    renderQ();
  });
  renderQ();

  /* ---------- Reveals ---------- */
  const rvObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rvObs.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  $$(".rv, .blurwords").forEach(el => rvObs.observe(el));

  /* ---------- Dock opens near the end of the page ---------- */
  const dock = $("#dock");
  const dockCheck = () => dock.classList.toggle("open", scrollY + innerHeight > document.documentElement.scrollHeight - 260);

  /* ---------- Parallax photos & scroll progress ---------- */
  const parObs = new IntersectionObserver(es => es.forEach(e => e.target.__in = e.isIntersecting), { rootMargin: "100px" });
  const watchPar = () => $$("[data-par]").forEach(el => { if (!el.__w) { el.__w = 1; parObs.observe(el); } });
  watchPar(); new MutationObserver(watchPar).observe($("#main"), { childList: true, subtree: true });
  function parallax() {
    if (reduced) return;
    const H = innerHeight;
    $$("[data-par]").forEach(el => {
      if (!el.__in) return;
      const r = el.parentElement.getBoundingClientRect(), k = parseFloat(el.dataset.par) || .1;
      const c = (r.top + r.height / 2 - H / 2) / H;           // -1 … 1 across the viewport
      el.style.transform = `translate3d(0,${(c * k * 100).toFixed(2)}%,0) scale(${1 + k * 1.6})`;
    });
  }
  const prog = $("#progress");
  const progress = () => { const h = document.documentElement.scrollHeight - innerHeight; prog && (prog.style.transform = `scaleX(${clamp(scrollY / Math.max(1, h))})`); };

  /* ---------- Scroll & resize loop ---------- */
  let ticking = false;
  const frame = () => { ticking = false; onHead(); journey(); dialScroll(); flyPlane(); nuroScroll(); parallax(); progress(); dockCheck(); };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { heroLayout(); joinLayout(); buildRoad(); placeTicks(); setDial(cur, true); frame(); }, 120); });
  icons();
  // Build the road once layout (fonts, images) has settled; rebuild only when the route's size really changes
  let rbW = 0, rbH = 0, rbT;
  const roadIfChanged = () => { const w = route.offsetWidth, h = route.offsetHeight; if (w === rbW && h === rbH) return; rbW = w; rbH = h; buildRoad(); };
  roadIfChanged();
  document.fonts && document.fonts.ready.then(roadIfChanged);
  addEventListener("load", () => { roadIfChanged(); frame(); });
  new ResizeObserver(() => { clearTimeout(rbT); rbT = setTimeout(roadIfChanged, 150); }).observe(route);
  frame();
}
