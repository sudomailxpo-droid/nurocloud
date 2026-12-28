/* =========================================================
   Neural Cloud product logos
   One family: a rounded tile in a brand colour (navy, periwinkle or sun)
   with a geometric symbol, plus a wordmark set in Ubuntu.
   NCE_LOGO.mark(id, size)  -> <svg> symbol tile
   NCE_LOGO.word(name)      -> HTML wordmark ("Nuro" light + "Dial" bold)
   NCE_LOGO.full(id, size)  -> tile + wordmark lockup
   ========================================================= */
(() => {
  const C = { navy: "#00214D", navy2: "#0B3A7A", sun: "#FFDE59", sun2: "#F5B400", peri: "#5271FF", peri2: "#2F47D6", white: "#FFFFFF", sky: "#AFC0FF" };
  const TILE = {
    navy: [C.navy2, C.navy], peri: ["#6B86FF", C.peri2], sun: ["#FFE98A", C.sun2]
  };
  // Each symbol is drawn on a 48×48 grid
  const G = {
    nurodial: { t: "navy", g: `
      <path d="M12 13h24a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H22l-7 6v-6h-3a4 4 0 0 1-4-4V17a4 4 0 0 1 4-4z" fill="${C.sun}"/>
      <circle cx="17.5" cy="23" r="2.4" fill="${C.navy}"/><circle cx="24" cy="23" r="2.4" fill="${C.navy}"/><circle cx="30.5" cy="23" r="2.4" fill="${C.navy}"/>` },
    nuropharm: { t: "peri", g: `
      <g transform="rotate(-45 24 24)"><path d="M17 16.5h7v15h-7a7.5 7.5 0 0 1 0-15z" fill="${C.white}"/><path d="M24 16.5h7a7.5 7.5 0 0 1 0 15h-7z" fill="${C.sun}"/></g>
      <path d="M35 9v6M32 12h6" stroke="${C.white}" stroke-width="2.2" stroke-linecap="round"/>` },
    wholesale: { t: "sun", g: `
      <path d="M24 9l13 6.5-13 6.5-13-6.5z" fill="${C.navy}"/>
      <path d="M11 15.5v15l13 6.5V22z" fill="${C.navy}" opacity=".78"/>
      <path d="M37 15.5v15L24 37V22z" fill="${C.navy}" opacity=".55"/>` },
    retail: { t: "navy", g: `
      <path d="M12.5 19h23l-2.2 19.5H14.7z" fill="${C.sun}"/>
      <path d="M18.5 19v-3a5.5 5.5 0 0 1 11 0v3" fill="none" stroke="${C.white}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="24" cy="28.5" r="3" fill="${C.navy}"/>` },
    school: { t: "peri", g: `
      <path d="M24 12l17 7.5-17 7.5-17-7.5z" fill="${C.white}"/>
      <path d="M15 24v6.5c0 3 4 5.5 9 5.5s9-2.5 9-5.5V24l-9 4z" fill="${C.sun}"/>
      <path d="M39 20.5v8.5" stroke="${C.sun}" stroke-width="2" stroke-linecap="round"/><circle cx="39" cy="30.5" r="2" fill="${C.sun}"/>` },
    nurospace: { t: "navy", g: `
      <path d="M6.5 15.5a24.7 24.7 0 0 1 35 0" fill="none" stroke="${C.white}" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
      <path d="M11.5 20.5a17.7 17.7 0 0 1 25 0" fill="none" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/>
      <path d="M16.5 25.5a10.6 10.6 0 0 1 15 0" fill="none" stroke="${C.sun}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="24" cy="33" r="3.4" fill="${C.sun}"/>` },
    nova: { t: "sun", g: `
      <path d="M24 4.5l1.8 5.2 5.2 1.8-5.2 1.8L24 18.5l-1.8-5.2-5.2-1.8 5.2-1.8z" fill="${C.navy}"/>
      <path d="M10 21c5-2 10-1 14 2v16c-4-3-9-4-14-2z" fill="${C.navy}"/>
      <path d="M38 21c-5-2-10-1-14 2v16c4-3 9-4 14-2z" fill="${C.navy}" opacity=".72"/>` },
    pay: { t: "navy", g: `
      <rect x="8" y="13" width="30" height="21" rx="4" fill="${C.sun}"/>
      <rect x="8" y="18" width="30" height="4.5" fill="${C.navy}"/>
      <rect x="12" y="26" width="8" height="4.5" rx="1.5" fill="${C.navy}" opacity=".55"/>
      <circle cx="35" cy="33" r="7" fill="${C.peri}" stroke="${C.navy}" stroke-width="2.4"/>
      <path d="M35 29.5v7M32.5 31.5h4a1.5 1.5 0 0 1 0 3h-3" fill="none" stroke="${C.white}" stroke-width="1.6" stroke-linecap="round"/>` },
    nep: { t: "peri", g: `
      <path d="M24 9.5l14.5 7.25L24 24 9.5 16.75z" fill="${C.white}"/>
      <path d="M9.5 23.5L24 30.75l14.5-7.25" fill="none" stroke="${C.sun}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.5 30.25L24 37.5l14.5-7.25" fill="none" stroke="${C.white}" stroke-opacity=".7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` },
    gov: { t: "navy", g: `
      <path d="M24 8.5L39.5 17h-31z" fill="${C.sun}"/>
      <rect x="12" y="19.5" width="4" height="14" rx="1" fill="${C.white}"/><rect x="18.7" y="19.5" width="4" height="14" rx="1" fill="${C.white}"/>
      <rect x="25.3" y="19.5" width="4" height="14" rx="1" fill="${C.white}"/><rect x="32" y="19.5" width="4" height="14" rx="1" fill="${C.white}"/>
      <rect x="8.5" y="35" width="31" height="4.5" rx="1.5" fill="${C.sun}"/>` },
    cloudp: { t: "peri", g: `
      <circle cx="29" cy="20.5" r="8" fill="${C.navy}"/><circle cx="36" cy="26.5" r="5.5" fill="${C.navy}"/><rect x="22" y="25" width="19.5" height="8" rx="4" fill="${C.navy}"/>
      <circle cx="18.5" cy="26" r="8" fill="${C.sun}"/><circle cx="28" cy="29" r="5.5" fill="${C.sun}"/><rect x="9.5" y="28.5" width="24" height="6.5" rx="3.25" fill="${C.sun}"/>` },
    voice: { t: "sun", g: `
      <rect x="10" y="20" width="4" height="8" rx="2" fill="${C.navy}"/><rect x="16.5" y="15" width="4" height="18" rx="2" fill="${C.navy}"/>
      <rect x="23" y="10" width="4" height="28" rx="2" fill="${C.navy}"/><rect x="29.5" y="15" width="4" height="18" rx="2" fill="${C.navy}" opacity=".75"/>
      <rect x="36" y="19" width="4" height="10" rx="2" fill="${C.navy}" opacity=".55"/>` },
    managed: { t: "navy", g: `
      <path d="M24 7.5l13 5v10.5c0 8-5.5 14-13 17.5-7.5-3.5-13-9.5-13-17.5V12.5z" fill="${C.peri}"/>
      <path d="M17.5 24l4.5 4.5 8.5-9" fill="none" stroke="${C.sun}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    data: { t: "peri", g: `
      <rect x="10.5" y="27" width="5.5" height="11" rx="1.6" fill="${C.white}" opacity=".7"/>
      <rect x="19.5" y="22" width="5.5" height="16" rx="1.6" fill="${C.white}" opacity=".85"/>
      <rect x="28.5" y="17" width="5.5" height="21" rx="1.6" fill="${C.white}"/>
      <path d="M9.5 21.5l9-6.5 8 4 11-9" fill="none" stroke="${C.sun}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="38" cy="10" r="2.8" fill="${C.sun}"/>` },
    ailabs: { t: "navy", g: `
      <path d="M36 24L30 34.4H18L12 24l6-10.4h12z" fill="none" stroke="${C.white}" stroke-opacity=".35" stroke-width="1.6"/>
      <path d="M24 24L36 24M24 24L30 34.4M24 24L18 34.4M24 24L12 24M24 24L18 13.6M24 24L30 13.6" stroke="${C.sky}" stroke-width="1.8"/>
      <circle cx="36" cy="24" r="2.8" fill="${C.white}"/><circle cx="30" cy="34.4" r="2.8" fill="${C.sky}"/><circle cx="18" cy="34.4" r="2.8" fill="${C.white}"/>
      <circle cx="12" cy="24" r="2.8" fill="${C.sky}"/><circle cx="18" cy="13.6" r="2.8" fill="${C.white}"/><circle cx="30" cy="13.6" r="2.8" fill="${C.sky}"/>
      <circle cx="24" cy="24" r="4.6" fill="${C.sun}"/>` },
    yowifi: { t: "sun", g: `
      <path d="M12.5 20h23l-2.2 18.5H14.7z" fill="${C.navy}"/>
      <path d="M18.5 20v-3a5.5 5.5 0 0 1 11 0v3" fill="none" stroke="${C.navy}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M17 28a9.9 9.9 0 0 1 14 0" fill="none" stroke="${C.sun}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M20.5 31.5a5 5 0 0 1 7 0" fill="none" stroke="${C.white}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="24" cy="34.6" r="1.8" fill="${C.sun}"/>` }
  };
  let uid = 0;
  function mark(id, size = 48, title) {
    const s = G[id] || G.nep, [a, b] = TILE[s.t], k = "lg" + (++uid);
    return `<svg class="pmark" width="${size}" height="${size}" viewBox="0 0 48 48" role="img" aria-label="${title ? title + " logo" : ""}"${title ? "" : ' aria-hidden="true"'}>
      <defs><linearGradient id="${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
      <rect width="48" height="48" rx="13" fill="url(#${k})"/>
      <rect x=".75" y=".75" width="46.5" height="46.5" rx="12.25" fill="none" stroke="#fff" stroke-opacity="${s.t === "sun" ? ".45" : ".14"}" stroke-width="1.5"/>
      ${s.g}</svg>`;
  }
  // "NuroDial" -> Nuro + Dial; "Neural Pay" -> Neural + Pay; "Retail OS" -> Retail + OS
  function word(name) {
    let m;
    if ((m = name.match(/^(Nuro)(.+)$/))) return `<span class="wm"><span class="wm-a">${m[1]}</span><b>${m[2].trim()}</b></span>`;
    if ((m = name.match(/^(Neural)\s+(.+)$/))) return `<span class="wm"><span class="wm-a">${m[1]}</span> <b>${m[2]}</b></span>`;
    if ((m = name.match(/^(.+?)\s+(OS)$/))) return `<span class="wm"><b>${m[1]}</b> <span class="wm-a">${m[2]}</span></span>`;
    if ((m = name.match(/^(\S+)\s+(.+)$/))) return `<span class="wm"><b>${m[1]}</b> <span class="wm-a">${m[2]}</span></span>`;
    return `<span class="wm"><b>${name}</b></span>`;
  }
  const full = (id, name, size = 40) => `<span class="lockup">${mark(id, size)}${word(name)}</span>`;
  window.NCE_LOGO = { mark, word, full, ids: Object.keys(G) };
})();
