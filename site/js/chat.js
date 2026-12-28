/* =========================================================
   Nuro — Neural Cloud's on-site assistant (rule-based)
   Answers from data.js, captures leads, hands off to WhatsApp/email.
   To connect a real AI later, replace reply() with a call to your backend.
   ========================================================= */
{
  const C = window.NCE_CONFIG, P = window.NCE_PLATFORMS, IND = window.NCE_INDUSTRIES, B = window.NCE_BOT;
  const { waLink, mailLink, sendLead, esc, icons } = window.NCE;
  const $ = s => document.querySelector(s);
  const chat = $("#chat"), log = $("#chatLog"), quick = $("#chatQuick"), form = $("#chatForm"), input = $("#chatInput"), fab = $("#botFab");
  const lead = { stage: null, name: "", contact: "", need: "" };
  let started = false;

  /* ---------- open / close ---------- */
  function openChat(skipGreeting) {
    chat.classList.add("open"); fab.setAttribute("aria-expanded", "true");
    fab.querySelector(".badge")?.remove(); $("#fabTip").classList.remove("show");
    if (!started) { started = true; if (!skipGreeting) botSay(B.greeting, B.quick); }
    setTimeout(() => input.focus(), 250);
  }
  // The "Ask Nuro" dock: typing a question there opens the chat and answers it
  const dockForm = $("#dockForm"), dockInput = $("#dockInput");
  dockForm && dockForm.addEventListener("submit", e => {
    e.preventDefault();
    const v = dockInput.value.trim();
    if (!v) { openChat(); return; }
    dockInput.value = ""; dockInput.blur();
    openChat(true); handle(v);
  });
  // Rotating example questions in the dock
  if (dockInput && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ex = ["Which platform fits my pharmacy?", "Do you offer outsourcing?", "How does pricing work?", "Is my data secure?", "Can I talk to a person?"];
    let k = 0; setInterval(() => { if (document.activeElement !== dockInput) dockInput.placeholder = ex[++k % ex.length]; }, 3500);
  }
  function closeChat() { chat.classList.remove("open"); fab.setAttribute("aria-expanded", "false"); if (chat.contains(document.activeElement)) fab.focus(); }
  fab.addEventListener("click", () => chat.classList.contains("open") ? closeChat() : openChat());
  // Close when clicking elsewhere (composedPath still includes elements that were removed during the click, e.g. quick replies)
  document.addEventListener("click", e => {
    if (!chat.classList.contains("open")) return;
    const path = e.composedPath();
    if (path.includes(chat) || path.some(n => n.closest && n.closest("#dock,[data-chat]"))) return;
    closeChat();
  });
  $("#chatClose").addEventListener("click", closeChat);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && chat.classList.contains("open")) closeChat(); });
  document.addEventListener("click", e => { if (e.target.closest("[data-chat]")) { e.preventDefault(); openChat(); } });

  // Friendly nudge after a while
  setTimeout(() => { if (!started) { const t = $("#fabTip"); t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 6000); } }, 12000);

  /* ---------- rendering ---------- */
  const scroll = () => log.scrollTop = log.scrollHeight;
  function add(html, who) {
    const d = document.createElement("div"); d.className = `msg ${who}`; d.innerHTML = html; log.appendChild(d); icons(); scroll(); return d;
  }
  function setQuick(arr = []) {
    quick.innerHTML = arr.map(q => `<button type="button">${esc(q)}</button>`).join("");
    quick.style.display = arr.length ? "flex" : "none";
  }
  function botSay(html, q) {
    setQuick([]);
    const t = add(`<span class="typing"><i></i><i></i><i></i></span>`, "bot"); t.style.padding = "0";
    const delay = Math.min(1400, 450 + html.length * 6);
    setTimeout(() => { t.style.padding = ""; t.innerHTML = html.replace(/\{email\}/g, esc(C.email)); icons(); scroll(); setQuick(q || []); }, delay);
  }
  quick.addEventListener("click", e => { const b = e.target.closest("button"); if (b) handle(b.textContent); });
  form.addEventListener("submit", e => { e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ""; handle(v); });

  /* ---------- brain ---------- */
  const has = (t, arr) => arr.some(k => t.includes(k));
  // Extra words that point to each platform
  const ALIAS = {
    nurodial: ["crm", "contact center", "contact centre", "help desk", "helpdesk", "omnichannel"],
    nuropharm: ["pharmacy", "pharmac", "drug store", "dispens", "expiry"],
    wholesale: ["wholesale", "distribution", "distributor", "fmcg", "warehouse", "route"],
    retail: ["retail", "point of sale", "pos system", "supermarket", "loyalty"],
    school: ["school", "college", "universit", "student", "exams"],
    nurospace: ["internet", "wifi", "wi-fi", "connectivity", "mesh", "network"],
    nova: ["course", "e-learning", "elearning", "academy", "certification", "upskill"],
    pay: ["payment", "wallet", "billing", "collections", "merchant", "gateway"],
    nep: ["erp", "payroll", "hrm", "all-in-one", "one login"]
  };
  const platLinks = list => `<div class="card-links">${list.map(p => `<a href="#platforms" data-open="${p.id}"><i data-lucide="${p.icon}"></i>${esc(p.name)} — ${esc(p.cat)}</a>`).join("")}</div>`;
  const handoff = (text) => `<div class="card-links"><a href="${waLink(text)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i>Continue on WhatsApp</a><a href="#contact"><i data-lucide="calendar"></i>Book a consultation</a></div>`;

  function handle(raw) {
    add(esc(raw), "me");
    const t = raw.toLowerCase();

    // Lead capture flow
    if (lead.stage) return leadFlow(raw);

    if (has(t, ["whatsapp", "human", "real person", "someone", "call me", "talk to"]))
      return botSay(`Of course. Our team is on WhatsApp at <b>${esc(C.phoneDisplay)}</b> and email at <a href="mailto:${esc(C.email)}">${esc(C.email)}</a>.${handoff("Hi Neural Cloud, I was chatting with Nuro on your website and would like to speak to someone.")}`, ["Leave my details instead", "Our platforms"]);

    if (has(t, ["consult", "book", "demo", "meeting", "leave my details", "contact me", "proposal", "get started"]))
      return startLead();

    if (/^(hi|hello|hey|hiya|howdy|good (morning|afternoon|evening))\b/.test(t) && t.length < 25)
      return botSay("Hello! 👋 Are you exploring our platforms, looking to outsource a function, or after something specific?", B.quick);

    if (/\b(thanks?|thank you|great|awesome|cool)\b/.test(t) && t.length < 30)
      return botSay("You're welcome! Anything else I can help with?", ["Book a consultation", "Talk on WhatsApp"]);

    if (has(t, ["which fit", "recommend", "not sure", "help me choose", "best for"]))
      return botSay(`Which sector are you in?`, IND.slice(0, 8).map(d => d.name));

    // Specific platform (by name or by what it does)
    const p = P.find(p => t.includes(p.name.toLowerCase()) || t.includes(p.id) || (ALIAS[p.id] || []).some(a => t.includes(a)));
    if (p) return botSay(`<b>${esc(p.name)}</b> — ${esc(p.cat)}.<br>${esc(p.desc)}<br><br><b>Built for:</b> ${esc(p.who)}${platLinks([p])}`, [`Book a ${p.name} demo`, "Pricing", "Other platforms"]);

    // Industry
    const d = IND.find(d => t.includes(d.name.toLowerCase()) || d.name.toLowerCase().split(/[ &]+/).some(w => w.length > 3 && t.includes(w.replace(/s$/, ""))));
    if (d) {
      const stack = P.filter(p => d.stack.includes(p.name));
      return botSay(`For <b>${esc(d.name.toLowerCase())}</b>, the usual challenge is: ${esc(d.challenge.charAt(0).toLowerCase() + d.challenge.slice(1))}<br><br>We help with: ${esc(d.solution)}${stack.length ? platLinks(stack) : ""}`, ["Book a consultation", "Pricing", "Talk on WhatsApp"]);
    }

    const bpo = B.intents.find(i => i.k.includes("bpo"));
    if (bpo && has(t, ["bpo", "outsourc", "telemarket", "call center", "call centre", "it support", "market research", "graphic design", "content creation"]))
      return botSay(bpo.a, ["Book a consultation", "Pricing", "Talk on WhatsApp"]);

    if (has(t, ["platform", "product", "software", "saas", "what do you", "what does", "offer"]))
      return botSay(`We build a family of industry platforms that work as one ecosystem:${platLinks(P)}Tap any to see details.`, ["Which fits my business?", "BPO services", "Pricing"]);

    // Generic intents from data.js
    const it = B.intents.find(i => has(t, i.k));
    if (it) return botSay(it.a, it.lead ? ["Yes, take my details", "Talk on WhatsApp", "Our platforms"] : ["Book a consultation", "Our platforms", "Talk on WhatsApp"]);

    if (has(t, ["yes", "sure", "ok", "okay", "take my"])) return startLead();

    botSay(`I'm not sure I caught that — I'm a simple assistant. I can tell you about our platforms, BPO services, industries or pricing, or put you in touch with our team.`, B.quick);
  }

  function startLead() {
    lead.stage = "name";
    botSay("Great — I'll pass this to our team. First, what's your name?");
  }
  async function leadFlow(raw) {
    const v = raw.trim();
    if (/^(cancel|stop|never ?mind)$/i.test(v)) { lead.stage = null; return botSay("No problem — cancelled. What else can I help with?", B.quick); }
    if (lead.stage === "name") {
      lead.name = v.slice(0, 80); lead.stage = "contact";
      return botSay(`Nice to meet you, ${esc(lead.name.split(" ")[0])}! What's the best email or WhatsApp number to reach you?`);
    }
    if (lead.stage === "contact") {
      const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), phone = v.replace(/\D/g, "").length >= 7;
      if (!email && !phone) return botSay("Hmm, that doesn't look like an email or phone number. Could you try again? (Or type <i>cancel</i>.)");
      lead.contact = v.slice(0, 120); lead.stage = "need";
      return botSay("Thanks! In a sentence, what would you like help with?", ["A CRM / contact center", "Outsourcing (BPO)", "Payments", "Connectivity", "A website or app", "Training"]);
    }
    if (lead.stage === "need") {
      lead.need = v.slice(0, 500); lead.stage = null;
      const ok = await sendLead("chatbot", { name: lead.name, contact: lead.contact, need: lead.need });
      const text = `Hi Neural Cloud, I'm ${lead.name} (${lead.contact}). I'd like help with: ${lead.need}`;
      return botSay(ok
        ? `All set, ${esc(lead.name.split(" ")[0])} ✅ Our team will reach out within one business day.${handoff(text)}`
        : `Thanks, ${esc(lead.name.split(" ")[0])}! Tap below to send this to our team now — WhatsApp is fastest:<div class="card-links"><a href="${waLink(text)}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i>Send on WhatsApp</a><a href="${mailLink("Enquiry from " + lead.name, text)}"><i data-lucide="mail"></i>Send by email</a></div>`,
        ["Our platforms", "BPO services"]);
    }
  }

  // Links inside chat that jump to page sections close the chat on small screens
  log.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a && innerWidth < 700) closeChat(); });
}
