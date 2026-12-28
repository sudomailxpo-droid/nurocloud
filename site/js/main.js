/* =========================================================
   Neural Cloud Enterprise — site behaviour (v3, light redesign)
   Content comes from data.js, product logos from logos.js.
   ========================================================= */
{
  const C = window.NCE_CONFIG, P = window.NCE_PLATFORMS, SV = window.NCE_SERVICES, SAAS = window.NCE_SAAS || [],
        IND = window.NCE_INDUSTRIES, M = window.NCE_MODELS, FAQ = window.NCE_FAQ, AB = window.NCE_ABOUT, PX = window.NCE_PX || {}, L = window.NCE_LOGO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icons = () => window.lucide && window.lucide.createIcons();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pById = id => P.find(p => p.id === id), pByName = n => P.find(p => p.name === n);
  const img = s => /^https?:/.test(s) ? s : `assets/media/${s}.jpg`;
  const GROUP_LABEL = { "Enterprise software": "Business software", "Connectivity & cloud": "Cloud, internet & voice", "AI, learning & commerce": "Data, AI, payments & learning" };
  const groups = [...new Set(P.map(p => p.group))];

  /* ---------- Shared helpers (chat.js uses these too) ---------- */
  const waLink = (text = "Hi Neural Cloud, I'd like to learn more about your solutions.") => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailLink = (subject, body) => `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3200); };
  async function sendLead(type, data) {
    try { const k = "nce_leads", a = JSON.parse(localStorage.getItem(k) || "[]"); a.push({ type, at: new Date().toString(), ...data }); localStorage.setItem(k, JSON.stringify(a.slice(-20))); } catch (e) {}
    if (!C.formEndpoint) return false;
    try { const r = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ _type: type, ...data }) }); return r.ok; }
    catch (e) { return false; }
  }
  window.NCE = { waLink, mailLink, toast, sendLead, esc, icons, openPlatform: id => openProduct(id) };
  $$("[data-wa]").forEach(a => a.href = waLink());
  $("#yr").textContent = new Date().getFullYear();
  $("#ftrMail").href = `mailto:${C.email}`; $("#ftrMail").textContent = C.email;

  /* ---------- Smooth scrolling ---------- */
  let lenis = null;
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ lerp: .11, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.2 });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }
  const headH = () => $("#hdr").offsetHeight;
  const goTo = el => {
    if (!el) return;
    const y = el.getBoundingClientRect().top + scrollY - headH() + 1;
    lenis ? lenis.scrollTo(y, { duration: 1.1, force: true }) : scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  };
  const lock = on => { document.documentElement.classList.toggle("locked", on); lenis && (on ? lenis.stop() : lenis.start()); };
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute("data-open")) return;
    const id = a.getAttribute("href"); if (id.length < 2) return;
    const t = document.getElementById(id.slice(1)); if (!t) return;
    e.preventDefault(); setNav(false); setMenu(false); goTo(t); history.replaceState(null, "", id);
  });
  if (location.hash) addEventListener("load", () => goTo(document.getElementById(location.hash.slice(1))));

  /* ---------- Header ---------- */
  const hdr = $("#hdr");
  let scrolled = null;
  const onScroll = () => { const s = scrollY > 8; if (s !== scrolled) { hdr.classList.toggle("scrolled", s); scrolled = s; } };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Products menu
  const menu = $("#menuProducts"), hasMenu = $(".has-menu"), menuBtn = $(".has-menu > button");
  menu.innerHTML = `<div class="menu-cols">${groups.map(g => `<div><h5>${esc(GROUP_LABEL[g] || g)}</h5>${P.filter(p => p.group === g).map(p =>
    `<a href="#products" data-open="${p.id}">${L.mark(p.id, 34)}<span><b>${esc(p.name)}${p.soon ? ' <em class="soon">Soon</em>' : ""}</b><small>${esc(p.short)}</small></span></a>`).join("")}</div>`).join("")}</div>
    <div class="menu-foot"><a href="#products">See all products <i data-lucide="arrow-right"></i></a><a href="#services">Outsourcing &amp; digital services <i data-lucide="arrow-right"></i></a><a class="btn btn-sun btn-sm" href="#contact">Book a consultation</a></div>`;
  function setMenu(o) { hasMenu.classList.toggle("open", o); menuBtn.setAttribute("aria-expanded", o); }
  // Hover opens it on desktop; a click right after a hover-open must not close it again
  let hoverAt = 0;
  menuBtn.addEventListener("click", e => { e.stopPropagation(); const open = hasMenu.classList.contains("open"); setMenu(open && performance.now() - hoverAt < 600 ? true : !open); });
  hasMenu.addEventListener("mouseenter", () => { if (matchMedia("(hover:hover)").matches && !hasMenu.classList.contains("open")) { hoverAt = performance.now(); setMenu(true); } });
  hasMenu.addEventListener("mouseleave", () => setMenu(false));
  document.addEventListener("click", e => { if (!hasMenu.contains(e.target)) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  // Mobile menu
  const burger = $(".burger"), mnav = $("#mnav");
  function setNav(o) { mnav.classList.toggle("open", o); burger.classList.toggle("x", o); burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Close menu" : "Open menu"); lock(o && innerWidth <= 960); }
  burger.addEventListener("click", () => setNav(!mnav.classList.contains("open")));

  /* ---------- Hero: product logo wall ---------- */
  const flagship = P.filter(p => p.dial !== false).slice(0, 9);
  $("#heroLogos").innerHTML = flagship.map((p, i) => `<span class="hv-tile" style="--d:${(i % 3) * .35 + (i / 3 | 0) * .2}s">${L.mark(p.id, 54)}<small>${esc(p.name)}</small></span>`).join("");

  /* ---------- Products ---------- */
  const filters = ["All", ...groups];
  const pf = $("#prodFilter"), pg = $("#prodGrid");
  pf.innerHTML = filters.map((g, i) => `<button type="button" role="tab" class="chip" aria-selected="${i === 0}" data-g="${esc(g)}">${esc(g === "All" ? "All products" : GROUP_LABEL[g] || g)}</button>`).join("");
  const card = p => `<article class="pcard" data-group="${esc(p.group)}">
      <div class="pc-top">${L.mark(p.id, 52)}${p.soon ? '<em class="soon">Coming soon</em>' : ""}</div>
      <h3>${L.word(p.name)}</h3><p class="pc-cat">${esc(p.cat)}</p><p class="pc-d">${esc(p.short)}</p>
      <ul class="pc-feats">${p.feats.slice(0, 3).map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <button class="pc-more" type="button" data-open="${p.id}">Learn more <i data-lucide="arrow-right"></i></button>
    </article>`;
  pg.innerHTML = P.map(card).join("");
  function setFilter(g) {
    $$(".chip", pf).forEach(c => c.setAttribute("aria-selected", c.dataset.g === g));
    $$(".pcard", pg).forEach(c => c.hidden = !(g === "All" || c.dataset.group === g));
  }
  pf.addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) setFilter(c.dataset.g); });
  document.addEventListener("click", e => { const a = e.target.closest("[data-filter]"); if (a) setFilter(a.dataset.filter); });

  /* ---------- Services & industry SaaS ---------- */
  $("#svcGroups").innerHTML = [...new Set(SV.map(s => s.grp))].map(g => `<div class="sg rv"><h3>${esc(g)}</h3><ul>${SV.filter(s => s.grp === g).map(s =>
    `<li><button type="button" data-svc="${esc(s.name)}"><span class="sg-ic"><i data-lucide="${s.icon}"></i></span><span><b>${esc(s.name)}</b><small>${esc(s.d)}</small></span></button></li>`).join("")}</ul></div>`).join("");
  $("#saasList").innerHTML = SAAS.map(s => `<button type="button" data-svc="${esc(s.name)}" data-kind="saas"><i data-lucide="${s.icon}"></i>${esc(s.name.replace(/ SaaS$/, ""))}</button>`).join("");

  /* ---------- Industries ---------- */
  const IMG = { telecom: PX.tower || "agents", health: "doctor", finance: PX.mobile || "women", gov: PX.gov || "city", edu: "classroom", wholesale: PX.warehouse || "dar", retail: "market", agri: "farmer", ngo: "students", logistics: PX.truck || "dar", ecom: PX.marketWoman || "market", bpo: "callcenter" };
  const it = $("#indTabs"), ip = $("#indPanel");
  it.innerHTML = IND.map((d, i) => `<button type="button" role="tab" class="itab" id="it-${d.id}" aria-selected="${i === 0}" data-i="${i}"><i data-lucide="${d.icon}"></i>${esc(d.name)}</button>`).join("");
  function showInd(i) {
    const d = IND[i];
    $$(".itab", it).forEach((t, k) => t.setAttribute("aria-selected", k === i));
    ip.setAttribute("aria-labelledby", `it-${d.id}`);
    const stack = d.stack.map(n => { const p = pByName(n); return p ? `<button type="button" class="stk" data-open="${p.id}">${L.mark(p.id, 30)}<span>${esc(p.name)}</span></button>` : `<span class="stk plain"><i data-lucide="sparkles"></i><span>${esc(n)}</span></span>`; }).join("");
    ip.innerHTML = `<div class="ip-photo"><img src="${img(IMG[d.id] || "team")}" alt="" decoding="async"><span class="ip-tag"><i data-lucide="${d.icon}"></i>${esc(d.name)}</span></div>
      <div class="ip-body">
        <div class="ip-row"><span class="ip-k ip-prob">The problem</span><p>${esc(d.challenge)}</p></div>
        <div class="ip-row"><span class="ip-k ip-sol">How we solve it</span><p>${esc(d.solution)}</p></div>
        <div class="ip-row"><span class="ip-k">What you get</span><ul class="ip-out">${d.outcomes.map(o => `<li><i data-lucide="check"></i>${esc(o)}</li>`).join("")}</ul></div>
        <div class="ip-row"><span class="ip-k">Products involved</span><div class="ip-stack">${stack}</div></div>
        <div class="cta-row"><a class="btn btn-navy" href="#contact" data-msg="Sector: ${esc(d.name)}">Talk to us about ${esc(d.name.toLowerCase())} <i data-lucide="arrow-right"></i></a>
        <a class="btn btn-line" href="${waLink(`Hi Neural Cloud, I work in ${d.name.toLowerCase()} and would like to know how you can help.`)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> WhatsApp</a></div>
      </div>`;
    ip.classList.remove("swap"); void ip.offsetWidth; ip.classList.add("swap");
    icons();
  }
  it.addEventListener("click", e => { const b = e.target.closest(".itab"); if (b) showInd(+b.dataset.i); });
  it.addEventListener("keydown", e => {
    if (!/Arrow(Left|Right)/.test(e.key)) return;
    const c = $$(".itab", it).findIndex(t => t.getAttribute("aria-selected") === "true"), n = (c + (e.key === "ArrowRight" ? 1 : -1) + IND.length) % IND.length;
    showInd(n); $$(".itab", it)[n].focus();
  });
  showInd(0);

  /* ---------- How we work, about, FAQ ---------- */
  $("#models").innerHTML = M.map((m, i) => `<div class="model rv ${["", "d1", "d2"][i % 3]}"><span class="m-ic"><i data-lucide="${m.icon}"></i></span><div><h4>${esc(m.name)} <small>${esc(m.tag)}</small></h4><p>${esc(m.d)}</p></div></div>`).join("");
  $("#mission").textContent = AB.mission;
  $("#why").innerHTML = AB.pillars.map((x, i) => `<div class="wy rv ${["", "d1", "d2", "d3", "d1"][i]}"><span class="wy-ic"><i data-lucide="${x.icon}"></i></span><h4>${esc(x.h)}</h4><p>${esc(x.d)}</p></div>`).join("");
  {
    const Y = `<span class="yes" aria-label="Yes"><i data-lucide="check"></i></span>`, N = `<span class="no" aria-label="No">—</span>`, Pt = `<span class="part">Partly</span>`;
    const rows = [["Software built for your industry", Y, N, Y], ["People to run the work for you", N, Y, Y], ["Data, dashboards and AI", Pt, N, Y],
      ["Cloud hosting and connectivity", Pt, N, Y], ["Training for your team", N, Pt, Y], ["One account manager for everything", N, Pt, Y], ["Local presence, global standards", Pt, Pt, Y]];
    $("#cmpTable tbody").innerHTML = rows.map(r => `<tr>${r.map((c, i) => i ? `<td class="${i === 3 ? "us" : ""}">${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("");
  }
  $("#faqList").innerHTML = FAQ.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${esc(q)}<span class="pm" aria-hidden="true"></span></summary><div class="fa"><p>${esc(a)}</p></div></details>`).join("");
  $("#faqList").addEventListener("toggle", e => { if (e.target.open) $$("#faqList details").forEach(d => d !== e.target && (d.open = false)); }, true);

  /* ---------- Detail sheets ---------- */
  const modal = $("#modal"), mBody = $("#modalBody");
  let lastFocus;
  function showModal() {
    icons(); modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); lock(true);
    $(".modal-box", modal).scrollTop = 0; setTimeout(() => $(".m-x", modal).focus({ preventScroll: true }), 60);
  }
  function closeModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); lock(false); lastFocus && lastFocus.focus({ preventScroll: true }); }
  function openProduct(id) {
    const p = pById(id); if (!p) return; lastFocus = document.activeElement;
    mBody.innerHTML = `<div class="m-head">${L.mark(p.id, 64, p.name)}<div><p class="m-cat">${esc(p.cat)}${p.soon ? ' · <em class="soon">Coming soon</em>' : ""}</p><h3 id="m-title">${L.word(p.name)}</h3></div></div>
      <p class="m-desc">${esc(p.desc)}</p>
      <h4 class="m-h">What it does</h4><div class="m-feats">${p.feats.map(f => `<span><i data-lucide="check"></i>${esc(f)}</span>`).join("")}</div>
      <h4 class="m-h">Built for</h4><p class="m-who">${esc(p.who)}</p>
      <div class="cta-row"><a class="btn btn-sun" href="#contact" data-prod="${esc(p.name)}" data-close>${p.soon ? "Register interest" : "Book a free demo"} <i data-lucide="arrow-right"></i></a>
      <a class="btn btn-wa" href="${waLink(`Hi Neural Cloud, I'd like to learn more about ${p.name}.`)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Ask on WhatsApp</a></div>`;
    showModal();
  }
  function openService(name, kind) {
    const s = (kind === "saas" ? SAAS : SV).find(v => v.name === name); if (!s) return; lastFocus = document.activeElement;
    const how = kind === "saas" ? "Configured from our platforms and adapted to your sector's rules, with onboarding, training and support included."
      : "Run by our Lusaka-based team on a monthly contract, a fixed project or a retainer, with a dedicated account manager and clear service levels.";
    mBody.innerHTML = `<div class="m-head"><span class="m-svc"><i data-lucide="${s.icon}"></i></span><div><p class="m-cat">${kind === "saas" ? "Industry software" : esc(s.grp)}</p><h3 id="m-title">${esc(s.name)}</h3></div></div>
      <p class="m-desc">${esc(s.d)}</p><p class="m-who">${esc(how)}</p>
      <div class="cta-row"><a class="btn btn-sun" href="#contact" data-prod="${esc(s.name)}" data-close>Request a proposal <i data-lucide="arrow-right"></i></a>
      <a class="btn btn-wa" href="${waLink(`Hi Neural Cloud, I'm interested in ${s.name}. Can we talk?`)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Ask on WhatsApp</a></div>`;
    showModal();
  }
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); setMenu(false); setNav(false); openProduct(o.dataset.open); return; }
    const s = e.target.closest("[data-svc]"); if (s) { e.preventDefault(); openService(s.dataset.svc, s.dataset.kind); }
  });

  /* ---------- Contact ---------- */
  const fProd = $("#f-prod");
  fProd.insertAdjacentHTML("beforeend", `<optgroup label="Products">${P.map(p => `<option>${esc(p.name)}</option>`).join("")}</optgroup><optgroup label="Services">${SV.map(s => `<option>${esc(s.name)}</option>`).join("")}</optgroup><optgroup label="Industry software">${SAAS.map(s => `<option>${esc(s.name)}</option>`).join("")}</optgroup>`);
  const needFor = name => { const p = pByName(name); if (p) return p.group === "Enterprise software" ? "Business software" : p.group === "Connectivity & cloud" ? "Cloud, internet or voice" : "Data, AI or payments";
    const s = SV.find(x => x.name === name); if (s) return { "Marketing & sales": "Marketing, design or website", "Creative & design": "Marketing, design or website", "Education & training": "Training" }[s.grp] || "Outsourcing (BPO)";
    return SAAS.some(x => x.name === name) ? "Business software" : ""; };
  // Any CTA can pre-fill the form: data-prod (product/service), data-need, data-msg
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-prod],[data-need],[data-msg]"); if (!a || !a.matches('a[href="#contact"]')) return;
    if (a.dataset.prod) { fProd.value = a.dataset.prod; $("#f-need").value = needFor(a.dataset.prod) || $("#f-need").value; }
    if (a.dataset.need) $("#f-need").value = a.dataset.need;
    if (a.dataset.msg && !$("#f-msg").value) $("#f-msg").value = a.dataset.msg + ". ";
    setTimeout(() => $("#f-name").focus({ preventScroll: true }), 900);
  });
  $("#ccards").innerHTML = `
    <a class="cc wide" href="mailto:${esc(C.email)}"><i data-lucide="mail"></i><span><b>Email</b><small>${esc(C.email)}</small></span></a>
    <a class="cc" href="tel:+${esc(C.whatsapp)}"><i data-lucide="phone"></i><span><b>Call us</b><small>${esc(C.phoneDisplay)}</small></span></a>
    <div class="cc"><i data-lucide="clock"></i><span><b>Hours</b><small>${esc(C.hours)}</small></span></div>
    <div class="cc wide"><i data-lucide="map-pin"></i><span><b>Where we are</b><small>${esc(C.location)}</small></span></div>`;

  const form = $("#cForm");
  const setErr = (el, m) => { const f = el.closest(".field"); f.classList.toggle("err", !!m); $(".msg", f).textContent = m || ""; };
  function valid() {
    let ok = true;
    const chk = (el, m) => { setErr(el, m); if (m && ok) { el.focus(); ok = false; } };
    const n = $("#f-name"), ph = $("#f-phone"), em = $("#f-email"), nd = $("#f-need");
    chk(n, n.value.trim() ? "" : "Please tell us your name.");
    chk(ph, ph.value.replace(/\D/g, "").length >= 7 ? "" : "Please enter a phone or WhatsApp number.");
    chk(em, !em.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value) ? "" : "That email doesn't look right.");
    chk(nd, nd.value ? "" : "Please choose one.");
    return ok;
  }
  form.addEventListener("input", e => { const f = e.target.closest(".field.err"); if (f) setErr(e.target, ""); });
  form.addEventListener("submit", async e => {
    e.preventDefault(); if (!valid()) return;
    const d = { name: $("#f-name").value.trim(), phone: $("#f-phone").value.trim(), email: $("#f-email").value.trim(), organization: $("#f-org").value.trim(),
      need: $("#f-need").value, product: fProd.value, message: $("#f-msg").value.trim() };
    const btn = $("#fSubmit"); btn.disabled = true; btn.textContent = "Sending…";
    const ok = await sendLead("consultation", d);
    const sum = `Consultation request\n\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email || "-"}\nOrganisation: ${d.organization || "-"}\nNeed: ${d.need}\nProduct/service: ${d.product || "-"}\n\n${d.message}`;
    const first = esc(d.name.split(" ")[0]), done = $("#formDone");
    form.hidden = true; done.hidden = false;
    done.innerHTML = ok
      ? `<div class="done"><span class="done-ic"><i data-lucide="check"></i></span><h3>Thank you, ${first}!</h3><p>We've got your request and will reply within one business day.</p>
         <div class="cta-row center"><a class="btn btn-wa" href="${waLink(sum)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Also send on WhatsApp</a><button class="btn btn-line" type="button" id="again">New request</button></div></div>`
      : `<div class="done"><span class="done-ic alt"><i data-lucide="send"></i></span><h3>One last step, ${first}</h3><p>Send your request to our team with one tap. WhatsApp is fastest.</p>
         <div class="cta-row center"><a class="btn btn-wa" href="${waLink(sum)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Send on WhatsApp</a><a class="btn btn-sun" href="${mailLink("Consultation request: " + (d.organization || d.name), sum)}"><i data-lucide="mail"></i> Send by email</a></div>
         <pre class="summary">${esc(sum)}</pre><button class="link" type="button" id="again">Start again</button></div>`;
    btn.disabled = false; btn.innerHTML = `Send request <i data-lucide="send"></i>`; icons();
    $("#again").addEventListener("click", () => { form.reset(); form.hidden = false; done.hidden = true; });
  });

  /* ---------- Newsletter ---------- */
  $("#newsForm").addEventListener("submit", async e => {
    e.preventDefault();
    const inp = $("#n-email"), note = $("#newsNote");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value)) { note.className = "note"; note.textContent = "Please enter a valid email address."; inp.focus(); return; }
    const ok = await sendLead("newsletter", { email: inp.value.trim() });
    note.className = "note ok";
    note.innerHTML = ok ? "You're on the list. Welcome aboard." : `Almost done: <a href="${mailLink("Subscribe to the Neural brief", "Please add " + inp.value.trim() + " to the Neural brief.")}">confirm by email</a>.`;
    if (ok) inp.value = "";
  });

  /* ---------- Footer columns ---------- */
  $("#ftrCols").innerHTML = groups.map(g => `<div><h5>${esc(GROUP_LABEL[g] || g)}</h5><ul>${P.filter(p => p.group === g).map(p => `<li><a href="#products" data-open="${p.id}">${esc(p.name)}</a></li>`).join("")}</ul></div>`).join("")
    + `<div><h5>Services</h5><ul>${[...new Set(SV.map(s => s.grp))].map(g => `<li><a href="#services">${esc(g)}</a></li>`).join("")}</ul>
       <h5 class="h5b">Company</h5><ul><li><a href="#about">About us</a></li><li><a href="#how">How we work</a></li><li><a href="#faq">FAQ</a></li><li><a href="#contact">Contact &amp; careers</a></li></ul></div>`;

  /* ---------- Socials & funnels (only filled-in links are shown) ---------- */
  const SOC = [["linkedin", "LinkedIn", "linkedin"], ["facebook", "Facebook", "facebook"], ["instagram", "Instagram", "instagram"], ["x", "X (Twitter)", "twitter"],
    ["tiktok", "TikTok", "music-2"], ["youtube", "YouTube", "youtube"], ["whatsappChannel", "WhatsApp Channel", "radio"]];
  const soc = [{ k: "whatsapp", l: "WhatsApp", i: "message-circle", u: waLink() }, ...SOC.filter(([k]) => C.socials && C.socials[k]).map(([k, l, i]) => ({ k, l, i, u: C.socials[k] }))];
  $$("[data-socials]").forEach(el => el.innerHTML = soc.map(s => `<a class="soc soc-${s.k}" href="${esc(s.u)}" target="_blank" rel="noopener" aria-label="${esc(s.l)}" title="${esc(s.l)}"><i data-lucide="${s.i}"></i></a>`).join(""));
  const FUN = (C.funnels || []).filter(f => f && f.url);
  $$("[data-funnels]").forEach(el => {
    if (!FUN.length) { el.hidden = true; return; }
    el.innerHTML = FUN.map(f => `<a class="fun" href="${esc(f.url)}" target="_blank" rel="noopener"><i data-lucide="${esc(f.icon || "arrow-up-right")}"></i><span><b>${esc(f.label)}</b>${f.d ? `<small>${esc(f.d)}</small>` : ""}</span></a>`).join("");
  });

  /* ---------- Reveal on scroll (transform + opacity only) ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px 15% 0px", threshold: 0 });
  $$(".rv, .sec-head, .pcard, .svc-top, .about, .steps, .ind-panel, .contact, .cmp").forEach(el => { el.classList.add("rv"); io.observe(el); });

  icons();
  requestAnimationFrame(() => document.documentElement.classList.add("ready"));
}
