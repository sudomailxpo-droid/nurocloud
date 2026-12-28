/* =========================================================
   Neural Cloud — canvas graphics
   NCEGlobe:   dotted night-lights globe (land from Natural Earth, public domain)
   NCESphere:  dotted AI sphere that morphs sphere → grid → glowing core
   NCEDotText: dotted wordmark
   Each canvas only animates while it is on screen.
   ========================================================= */
(() => {
  const D2R = Math.PI / 180;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Capped pixel ratio: big full-screen canvases stay sharp without tripling the fill cost.
  const DPR = (area = 0) => Math.min(area > 900000 ? 1.25 : 1.5, window.devicePixelRatio || 1);
  // Pre-built colour strings for alpha buckets, so the draw loops never build strings per dot.
  const BK = 12;
  const ramp = (r, g, b) => Array.from({ length: BK + 1 }, (_, i) => `rgba(${r},${g},${b},${(i / BK).toFixed(3)})`);
  const SUN = ramp(255, 222, 89), GREY = ramp(150, 150, 140), HALO = ramp(255, 214, 60), PALE = ramp(255, 240, 170), GOLD = ramp(255, 214, 70);
  const bucket = a => Math.max(0, Math.min(BK, Math.round(a * BK)));
  const paths = n => Array.from({ length: n }, () => new Path2D());
  const vec = (lat, lon) => [Math.cos(lat * D2R) * Math.sin(lon * D2R), Math.sin(lat * D2R), Math.cos(lat * D2R) * Math.cos(lon * D2R)];

  // Cities used for "night lights" and network arcs
  const CITIES = {
    lusaka: [-15.4, 28.3], ndola: [-13, 28.6], kitwe: [-12.8, 28.2], livingstone: [-17.8, 25.9], lubumbashi: [-11.7, 27.5],
    lagos: [6.5, 3.4], abuja: [9.1, 7.5], kano: [12, 8.5], nairobi: [-1.3, 36.8], mombasa: [-4, 39.7], joburg: [-26.2, 28], durban: [-29.9, 31],
    capetown: [-33.9, 18.4], cairo: [30, 31.2], alex: [31.2, 29.9], kinshasa: [-4.3, 15.3], accra: [5.6, -0.2], abidjan: [5.3, -4],
    addis: [9, 38.7], dar: [-6.8, 39.3], luanda: [-8.8, 13.2], harare: [-17.8, 31], kampala: [0.3, 32.6], kigali: [-1.9, 30.1],
    casablanca: [33.6, -7.6], algiers: [36.8, 3], tunis: [36.8, 10.2], dakar: [14.7, -17.4], khartoum: [15.5, 32.5], maputo: [-25.9, 32.6],
    lilongwe: [-14, 33.8], gaborone: [-24.6, 25.9], windhoek: [-22.6, 17.1], antananarivo: [-18.9, 47.5],
    london: [51.5, -0.1], paris: [48.9, 2.3], madrid: [40.4, -3.7], rome: [41.9, 12.5], berlin: [52.5, 13.4], istanbul: [41, 29],
    dubai: [25.2, 55.3], riyadh: [24.7, 46.7], mumbai: [19, 72.8], delhi: [28.6, 77.2], newyork: [40.7, -74], saopaulo: [-23.5, -46.6],
    beijing: [39.9, 116.4], moscow: [55.8, 37.6]
  };
  const HUBS = ["lusaka", "lagos", "nairobi", "joburg", "cairo", "london", "dubai", "mumbai", "kinshasa", "accra"];
  const ARCS = [["lusaka", "lagos"], ["lusaka", "nairobi"], ["lusaka", "joburg"], ["lusaka", "london"], ["lusaka", "dubai"], ["lusaka", "cairo"], ["lusaka", "mumbai"], ["nairobi", "dubai"], ["lagos", "london"]];

  // Land points + precomputed "light" (closeness to a city)
  const LAND = window.NCE_LAND || [];
  const CV = Object.values(CITIES).map(([a, b]) => vec(a, b));
  const PTS = [];
  for (let i = 0; i < LAND.length; i += 2) {
    const v = vec(LAND[i], LAND[i + 1]);
    let light = 0;
    for (const c of CV) { const d = (v[0] - c[0]) ** 2 + (v[1] - c[1]) ** 2 + (v[2] - c[2]) ** 2; light += Math.exp(-d / 0.0016); }
    const h = Math.sin(i * 12.9898) * 43758.5453; const rnd = h - Math.floor(h);
    PTS.push({ v, light: Math.min(1, light), rnd });
  }

  // Shared visibility-driven animation loop
  const items = new Set();
  let running = false;
  function loop(t) {
    running = false;
    for (const it of items) if (it.visible && !document.hidden) {
      running = true;
      // Decorative canvases can run at a lower frame rate: an unchanged canvas costs the GPU nothing
      const fps = it.fps(); if (fps && t - (it.lastT || 0) < 1000 / fps - 4) continue;
      it.lastT = t; it.draw(t / 1000);
    }
    if (running) requestAnimationFrame(loop);
  }
  const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
  document.addEventListener("visibilitychange", kick);
  const io = new IntersectionObserver(es => es.forEach(e => { const it = e.target.__nce; if (it) { it.visible = e.isIntersecting; if (it.visible) kick(); } }), { rootMargin: "0px" });
  window.NCE_GFX = { items };   // for profiling in dev tools

  function setup(canvas, draw) {
    const ctx = canvas.getContext("2d");
    const it = { canvas, ctx, visible: false, w: 0, h: 0, draw: null, fps: () => 0 };
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = DPR(r.width * r.height);
      it.w = Math.max(1, r.width); it.h = Math.max(1, r.height);
      canvas.width = Math.round(it.w * d); canvas.height = Math.round(it.h * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (reduced || !running) it.draw && it.draw(performance.now() / 1000);
    };
    it.draw = t => { ctx.clearRect(0, 0, it.w, it.h); draw(ctx, it, t); };
    new ResizeObserver(size).observe(canvas);
    canvas.__nce = it; items.add(it); io.observe(canvas);
    it.stop = () => { items.delete(it); io.unobserve(canvas); };
    size();
    return it;
  }

  /* ---------------- Globe ---------------- */
  window.NCEGlobe = function (canvas, opts = {}) {
    const o = Object.assign({
      lat: 4, lon: 22, spin: 3, cx: .5, cy: .5, r: .42, // r = fraction of min(w,h)
      body: true, glow: 1, rim: 1, sparks: true, arcs: true, orbits: true, lights: 1, dot: 1, opacity: 1, zoom: 1, tilt: 0
    }, opts);
    const sparks = [];
    let last = 0;
    const g = { o, set(p) { Object.assign(o, p); if (reduced) it.draw(performance.now() / 1000); } };

    function draw(ctx, it, t) {
      const dt = Math.min(.05, t - (last || t)); last = t;
      const W = it.w, H = it.h, R = Math.min(W, H) * o.r * o.zoom, cx = W * o.cx, cy = H * o.cy;
      if (o.opacity <= 0.01 || R < 2) return;
      ctx.globalAlpha = o.opacity;
      const lon0 = (o.lon + (reduced ? 0 : t * o.spin)) * D2R, lat0 = o.lat * D2R;
      const cl = Math.cos(lon0), sl = Math.sin(lon0), ca = Math.cos(lat0), sa = Math.sin(lat0);
      const proj = v => { const x = v[0] * cl - v[2] * sl, z1 = v[2] * cl + v[0] * sl; return [x, v[1] * ca - z1 * sa, z1 * ca + v[1] * sa]; };

      // Back glow (sun-lit from the top right)
      if (o.glow) {
        const gx = cx + R * .2, gy = cy - R * .24;
        const gr = ctx.createRadialGradient(gx, gy, R * .85, gx, gy, R * 1.5);
        gr.addColorStop(0, `rgba(255,214,70,${.55 * o.glow})`); gr.addColorStop(.3, `rgba(255,190,40,${.2 * o.glow})`); gr.addColorStop(1, "rgba(255,180,30,0)");
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(gx, gy, R * 1.5, 0, 7); ctx.fill();
      }
      // Body
      if (o.body) {
        const b = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R);
        b.addColorStop(0, "#1a1d24"); b.addColorStop(.6, "#0b0d12"); b.addColorStop(1, "#040506");
        ctx.fillStyle = b; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      }
      // Land dots
      // Land dots, batched into one path per colour/alpha bucket (a handful of fills instead of thousands)
      const ds = Math.max(.9, R * .0068 * o.dot);
      const pS = paths(BK + 1), pG = paths(BK + 1), pH = paths(BK + 1);
      for (const p of PTS) {
        const v = p.v, x = v[0] * cl - v[2] * sl, z1 = v[2] * cl + v[0] * sl, z = z1 * ca + v[1] * sa;
        if (z < 0.03) continue;
        const y = v[1] * ca - z1 * sa;
        const sx = cx + x * R, sy = cy - y * R, s = ds * (.45 + .55 * z);
        if (sx < -8 || sy < -8 || sx > W + 8 || sy > H + 8) continue;   // off canvas
        const lit = p.light * o.lights;
        if (lit > .18 || p.rnd > .985) {
          pS[bucket(Math.min(1, (.45 + lit) * (.35 + .65 * z)))].rect(sx - s * .6, sy - s * .6, s * 1.2, s * 1.2);
          if (lit > .5) pH[bucket(.12 * z)].rect(sx - s * 1.8, sy - s * 1.8, s * 3.6, s * 3.6);
        } else pG[bucket(.10 + .22 * z)].rect(sx - s / 2, sy - s / 2, s, s);
      }
      for (let i = 1; i <= BK; i++) { ctx.fillStyle = HALO[i]; ctx.fill(pH[i]); ctx.fillStyle = GREY[i]; ctx.fill(pG[i]); ctx.fillStyle = SUN[i]; ctx.fill(pS[i]); }
      // Atmosphere inside the edge
      const at = ctx.createRadialGradient(cx, cy, R * .78, cx, cy, R);
      at.addColorStop(0, "rgba(255,222,89,0)"); at.addColorStop(1, `rgba(255,214,70,${.16 * o.rim})`);
      ctx.fillStyle = at; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();

      // Arcs between hubs
      if (o.arcs) {
        ctx.lineWidth = Math.max(.6, R * .0028);
        ARCS.forEach(([a, b], k) => {
          const A = vec(...CITIES[a]), B = vec(...CITIES[b]);
          const dot = A[0] * B[0] + A[1] * B[1] + A[2] * B[2], om = Math.acos(Math.min(1, dot)), so = Math.sin(om) || 1;
          const pt = s => { const f1 = Math.sin((1 - s) * om) / so, f2 = Math.sin(s * om) / so, h = 1 + .22 * om * Math.sin(Math.PI * s);
            return proj([(A[0] * f1 + B[0] * f2) * h, (A[1] * f1 + B[1] * f2) * h, (A[2] * f1 + B[2] * f2) * h]); };
          ctx.beginPath(); let pen = false;
          for (let s = 0; s <= 1.0001; s += .04) {
            const [x, y, z] = pt(s);
            const vis = z > -.15 || (x * x + y * y) > 1;
            if (vis) { pen ? ctx.lineTo(cx + x * R, cy - y * R) : ctx.moveTo(cx + x * R, cy - y * R); pen = true; } else pen = false;
          }
          ctx.strokeStyle = "rgba(255,222,89,.28)"; ctx.stroke();
          if (!reduced) {
            const s = ((t * .22 + k * .17) % 1), [x, y, z] = pt(s);
            if (z > -.15 || (x * x + y * y) > 1) {
              ctx.fillStyle = "rgba(255,236,150,.95)"; ctx.beginPath(); ctx.arc(cx + x * R, cy - y * R, Math.max(1.2, R * .006), 0, 7); ctx.fill();
            }
          }
        });
        // Hub halos
        HUBS.forEach(h => {
          const [x, y, z] = proj(vec(...CITIES[h])); if (z < .1) return;
          const sx = cx + x * R, sy = cy - y * R, pulse = reduced ? .5 : (Math.sin(t * 2 + x * 9) + 1) / 2;
          ctx.strokeStyle = `rgba(255,222,89,${.25 + .3 * pulse})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(sx, sy, R * (.012 + .012 * pulse), 0, 7); ctx.stroke();
          ctx.fillStyle = "#fff6c8"; ctx.beginPath(); ctx.arc(sx, sy, Math.max(1.3, R * .0055), 0, 7); ctx.fill();
        });
      }
      // Orbits
      if (o.orbits) {
        ctx.save(); ctx.translate(cx, cy);
        [[1.03, .32, -.5], [1.07, .2, .35]].forEach(([rx, ry, rot], k) => {
          ctx.save(); ctx.rotate(rot + (reduced ? 0 : Math.sin(t * .1 + k) * .03));
          ctx.strokeStyle = "rgba(255,222,89,.16)"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.ellipse(0, 0, R * rx, R * ry * 3, 0, 0, 7); ctx.stroke();
          const a = reduced ? 1 : t * (.25 + k * .1);
          ctx.fillStyle = "rgba(255,236,150,.9)"; ctx.beginPath(); ctx.arc(Math.cos(a) * R * rx, Math.sin(a) * R * ry * 3, 2, 0, 7); ctx.fill();
          ctx.restore();
        });
        ctx.restore();
      }
      // Rim light
      if (o.rim) {
        ctx.save();
        const lg = ctx.createLinearGradient(cx - R, cy + R, cx + R * .7, cy - R * .7);
        lg.addColorStop(0, "rgba(255,214,70,.08)"); lg.addColorStop(.55, "rgba(255,214,70,.45)"); lg.addColorStop(1, "rgba(255,240,150,1)");
        // Soft bloom from stacked strokes: same look as shadowBlur at a fraction of the cost
        const lw = Math.max(1.2, R * .012 * o.rim);
        ctx.strokeStyle = lg;
        [[lw * 9, .06], [lw * 4.5, .12], [lw * 2, .3], [lw, 1]].forEach(([w, a]) => {
          ctx.globalAlpha = o.opacity * a; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
        });
        ctx.restore();
      }
      // Sparks streaming off the lit edge
      if (o.sparks && !reduced) {
        if (sparks.length < 70 && Math.random() < .9) sparks.push({ a: -(.05 + Math.random() * 1.45), d: 1 + Math.random() * .04, v: .05 + Math.random() * .12, l: .02 + Math.random() * .03, life: 0, max: 1.5 + Math.random() * 2 });
        ctx.lineCap = "round";
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]; s.life += dt; s.d += s.v * dt;
          if (s.life > s.max) { sparks.splice(i, 1); continue; }
          const al = Math.sin(Math.PI * s.life / s.max) * .9;
          const x1 = cx + Math.cos(s.a) * R * s.d, y1 = cy + Math.sin(s.a) * R * s.d, x2 = cx + Math.cos(s.a) * R * (s.d + s.l), y2 = cy + Math.sin(s.a) * R * (s.d + s.l);
          ctx.strokeStyle = `rgba(255,214,70,${al})`; ctx.lineWidth = Math.max(1, R * .006);
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }
    const it = setup(canvas, draw);
    it.fps = () => o.fps || 0;
    g.stop = it.stop;
    return g;
  };

  /* ---------------- AI sphere ---------------- */
  window.NCESphere = function (canvas, opts = {}) {
    const o = Object.assign({ n: 900, state: 0, r: .38, glow: 0, spin: .25 }, opts);
    const N = o.n, ga = Math.PI * (3 - Math.sqrt(5));
    const S = [], G = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i + .5) / N * 2, r = Math.sqrt(1 - y * y), th = i * ga;
      S.push([Math.cos(th) * r, y, Math.sin(th) * r]);
      // grid target: half on meridians, half on parallels
      if (i % 2) { const m = (i >> 1) % 12, u = ((i >> 1) / 12 | 0) / (N / 24) ; const lat = (-80 + u * 160) * D2R, lon = m * 30 * D2R; G.push([Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)]); }
      else { const p = (i >> 1) % 7, u = ((i >> 1) / 7 | 0) / (N / 14); const lat = (-60 + p * 20) * D2R, lon = u * Math.PI * 2; G.push([Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)]); }
    }
    const g = { o, set(p) { Object.assign(o, p); if (reduced) it.draw(0); } };
    function draw(ctx, it, t) {
      const W = it.w, H = it.h, R = Math.min(W, H) * o.r, cx = W / 2, cy = H / 2;
      const a = reduced ? .6 : t * o.spin, ca = Math.cos(a), sa = Math.sin(a), tl = .35, ct = Math.cos(tl), st = Math.sin(tl);
      const k = Math.max(0, Math.min(2, o.state)), m1 = Math.min(1, k), m2 = Math.max(0, k - 1);
      const glow = Math.max(o.glow, m2);
      if (glow > 0) {
        const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25);
        gr.addColorStop(0, `rgba(255,214,70,${.35 * glow})`); gr.addColorStop(.75, `rgba(255,190,40,${.12 * glow})`); gr.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, 7); ctx.fill();
      }
      // Batched: one path per colour/alpha bucket
      const pg = paths(BK + 1), pp = paths(BK + 1);
      const e = m1 < .5 ? 2 * m1 * m1 : 1 - (-2 * m1 + 2) ** 2 / 2, f = e * (1 - m2), sc = Math.max(.8, R / 160);
      for (let i = 0; i < N; i++) {
        const s = S[i], q = G[i];
        const x = s[0] + (q[0] - s[0]) * f, y = s[1] + (q[1] - s[1]) * f, z = s[2] + (q[2] - s[2]) * f;
        const x1 = x * ca + z * sa, z1 = z * ca - x * sa, y1 = y * ct - z1 * st, z2 = z1 * ct + y * st;
        const depth = (z2 + 1) / 2;
        const rad = (1 + glow * 2.2) * (.6 + depth) * sc / 2;
        const b = bucket((.28 + .72 * depth) * (glow ? .95 : .85));
        const px = cx + x1 * R, py = cy - y1 * R, P2 = glow > .5 && depth > .55 ? pp[b] : pg[b];
        if (rad < 1.4) P2.rect(px - rad, py - rad, rad * 2, rad * 2);
        else { P2.moveTo(px + rad, py); P2.arc(px, py, rad, 0, 6.2832); }
      }
      for (let i = 1; i <= BK; i++) { ctx.fillStyle = GOLD[i]; ctx.fill(pg[i]); ctx.fillStyle = PALE[i]; ctx.fill(pp[i]); }
      if (glow > 0) { ctx.strokeStyle = `rgba(255,214,70,${.35 * glow})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R * 1.04, 0, 7); ctx.stroke(); }
    }
    const it = setup(canvas, draw);
    it.fps = () => o.fps || 0;
    return g;
  };

  /* ---------------- Dotted wordmark ---------------- */
  window.NCEDotText = function (canvas, text, opts = {}) {
    const o = Object.assign({ gap: 7, weight: 500 }, opts);
    let dots = [], cw = 0, ch = 0;
    function build(W, H) {
      const off = document.createElement("canvas"), c = off.getContext("2d");
      off.width = Math.round(W); off.height = Math.round(H);
      let fs = H * .9; c.font = `${o.weight} ${fs}px Ubuntu, system-ui, sans-serif`;
      const tw = c.measureText(text).width; if (tw > W * .98) { fs *= W * .98 / tw; c.font = `${o.weight} ${fs}px Ubuntu, system-ui, sans-serif`; }
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff"; c.fillText(text, W / 2, H * .55);
      const d = c.getImageData(0, 0, off.width, off.height).data, gap = Math.max(4, Math.round(o.gap * W / 1200));
      dots = [];
      for (let y = 0; y < off.height; y += gap) for (let x = 0; x < off.width; x += gap) if (d[(y * off.width + x) * 4 + 3] > 128) dots.push([x, y, Math.random() * 6.28]);
      cw = W; ch = H; o._g = gap;
    }
    function draw(ctx, it, t) {
      if (it.w !== cw || it.h !== ch) build(it.w, it.h);
      const r = Math.max(1.1, o._g * .3), pd = paths(BK + 1);
      for (const [x, y, ph] of dots) {
        const fade = .35 + .65 * (1 - y / ch);
        const tw = reduced ? 1 : .75 + .25 * Math.sin(t * 1.6 + ph);
        const P2 = pd[bucket(fade * tw)]; P2.moveTo(x + r, y); P2.arc(x, y, r, 0, 6.2832);
      }
      for (let i = 1; i <= BK; i++) { ctx.fillStyle = SUN[i]; ctx.fill(pd[i]); }
    }
    const it = setup(canvas, draw);
    it.fps = () => o.fps || 0;
    return it;
  };
})();
