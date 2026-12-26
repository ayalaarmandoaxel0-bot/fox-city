(() => {
  "use strict";

  const DISTRICTS = [
    { id: "plaza", name: "Plaza Central", short: "Plaza" },
    { id: "azotea", name: "Azotea Música", short: "Música" },
    { id: "humor", name: "Calle Humor", short: "Humor" },
    { id: "arte", name: "Estudio Arte", short: "Arte" },
    { id: "cocina", name: "Cocina Nocturna", short: "Cocina" },
    { id: "tech", name: "Taller Tech", short: "Tech" }
  ];

  const STUDIO_THEMES = [
    { id: "rooftop-neon", label: "Azotea Ámbar", c1: "#140D0B", c2: "#FF6B2B", c3: "#FFB84D", beat: "lofi" },
    { id: "night-rain", label: "Lluvia Ciudad", c1: "#0B1218", c2: "#2BD999", c3: "#FF7E47", beat: "chill" },
    { id: "solar-pulse", label: "Pulso Solar", c1: "#1D0E0A", c2: "#FF4D2A", c3: "#FFD166", beat: "trap" },
    { id: "midnight-vinyl", label: "Vinilo Nocturno", c1: "#111014", c2: "#E88B4B", c3: "#5CE1B8", beat: "synth" },
    { id: "street-grid", label: "Avenida Retro", c1: "#120F0E", c2: "#FF8438", c3: "#48CAE4", beat: "arcade" }
  ];

  const SEED_VIDEOS = [
    {
      id: "fc-seed-101",
      author: { name: "Mateo Beats", handle: "mateobeats", color: "#FF6B2B", bio: "Productor de azotea. Beats cálidos cada noche." },
      district: "azotea",
      caption: "Probando este beat de azotea mientras cae el atardecer en Fox City #beats #azotea #lofi",
      sound: "Mateo Beats · Atardecer en Azotea",
      kind: "canvas",
      theme: "rooftop-neon",
      overlay: "BEAT DE AZOTEA",
      videoUrl: null,
      paws: 14820,
      saves: 1934,
      vibes: { Fuego: 412, Risa: 18, Genio: 190, Top: 274 },
      createdAt: Date.now() - 1000 * 60 * 35,
      duration: 14,
      chainFrom: null,
      comments: [
        { id: "c1", author: "Camila Sol", handle: "camilasol", color: "#1F9D75", text: "Ese bajo con el atardecer queda brutal para manejar de noche.", createdAt: Date.now() - 1000 * 60 * 12 }
      ]
    },
    {
      id: "fc-seed-102",
      author: { name: "Valeria Chef", handle: "valecocina", color: "#D98A1E", bio: "Street food y recetas rápidas desde el barrio." },
      district: "cocina",
      caption: "Tacos de medianoche con salsa ahumada de chile y mango en 4 minutos #cocina #streetfood",
      sound: "Cocina Nocturna · Chispa de Comal",
      kind: "canvas",
      theme: "solar-pulse",
      overlay: "TACOS DE MEDIANOCHE",
      videoUrl: null,
      paws: 28410,
      saves: 6201,
      vibes: { Fuego: 980, Risa: 45, Genio: 312, Top: 504 },
      createdAt: Date.now() - 1000 * 60 * 110,
      duration: 16,
      chainFrom: null,
      comments: [
        { id: "c2", author: "Tomas R.", handle: "tomasr", color: "#B5485D", text: "A la 1am no se puede ver esto sin ir a la cocina.", createdAt: Date.now() - 1000 * 60 * 44 }
      ]
    },
    {
      id: "fc-seed-103",
      author: { name: "Sofi Lin", handle: "sofilinart", color: "#1F9D75", bio: "Animación urbana, luz de lluvia y loops generativos." },
      district: "arte",
      caption: "Loop generativo inspirado en la lluvia sobre los rieles del distrito norte #arte #loop #neon",
      sound: "Sofi Lin · Gotas sobre Cobre",
      kind: "canvas",
      theme: "night-rain",
      overlay: "LLUVIA EN EL DISTRITO",
      videoUrl: null,
      paws: 19240,
      saves: 4120,
      vibes: { Fuego: 245, Risa: 11, Genio: 688, Top: 320 },
      createdAt: Date.now() - 1000 * 60 * 240,
      duration: 12,
      chainFrom: null,
      comments: []
    },
    {
      id: "fc-seed-104",
      author: { name: "Diego Chispas", handle: "diegohumor", color: "#E84A27", bio: "Situaciones reales de barrio en 15 segundos." },
      district: "humor",
      caption: "Cuando dices que solo vas a ver un video antes de dormir y ya abrió la panadería #humor #ciudad",
      sound: "Audio original · Diego Chispas",
      kind: "canvas",
      theme: "street-grid",
      overlay: "SOLO UN VIDEO MAS",
      videoUrl: null,
      paws: 37510,
      saves: 3110,
      vibes: { Fuego: 310, Risa: 1420, Genio: 92, Top: 221 },
      createdAt: Date.now() - 1000 * 60 * 380,
      duration: 11,
      chainFrom: "fc-seed-101",
      comments: []
    },
    {
      id: "fc-seed-105",
      author: { name: "Niko Dev", handle: "nikodev", color: "#2C7DA0", bio: "Apps rápidas, hacks y audio web en vivo." },
      district: "tech",
      caption: "Así generamos este ritmo urbano sin descargar ni un MP3 con Web Audio API #tech #codigo #web",
      sound: "Niko Dev · Pulso de Terminal",
      kind: "canvas",
      theme: "midnight-vinyl",
      overlay: "AUDIO EN VIVO JS",
      videoUrl: null,
      paws: 12050,
      saves: 2890,
      vibes: { Fuego: 190, Risa: 34, Genio: 810, Top: 165 },
      createdAt: Date.now() - 1000 * 60 * 520,
      duration: 15,
      chainFrom: null,
      comments: []
    }
  ];

  const AVATAR_COLORS = ["#FF6B2B", "#E84A27", "#1F9D75", "#D98A1E", "#2C7DA0", "#B5485D", "#3B4A54"];
  const LS_KEY = "fox_city_web_client_v2";
  const DB_NAME = "fox_city_media_db";
  const DB_STORE = "videos";

  function loadLocal() {
    try { return JSON.parse(window.localStorage.getItem(LS_KEY) || "{}"); } catch { return {}; }
  }
  const saved = loadLocal();
  const guestNum = Math.floor(100 + Math.random() * 899);

  const state = {
    hasBackend: false,
    user: saved.user || {
      name: `Zorro ${guestNum}`,
      handle: `zorro${guestNum}`,
      color: "#FF6B2B",
      bio: "Explorando Fox City y publicando clips abiertos."
    },
    view: "feed",
    feedScope: "plaza",
    exploreDistrict: "plaza",
    exploreQuery: "",
    profileTab: "posts",
    muted: true,
    pausedMap: {},
    likedIds: new Set(saved.likedIds || []),
    savedIds: new Set(saved.savedIds || []),
    following: new Set(saved.following || ["mateobeats"]),
    localVideosMeta: saved.localVideosMeta || [],
    localComments: saved.localComments || {},
    localVibes: saved.localVibes || {},
    videos: [],
    activeVideoId: null,
    openCommentsId: null,
    chainTargetId: null,
    publishMode: "upload",
    studioTheme: STUDIO_THEMES[0].id,
    pendingFileBlob: null,
    pendingFileUrl: null,
    mediaStream: null,
    mediaRecorder: null,
    recordedChunks: [],
    recTimer: null,
    recSeconds: 0
  };

  function persistLocal() {
    try {
      window.localStorage.setItem(LS_KEY, JSON.stringify({
        user: state.user,
        likedIds: Array.from(state.likedIds),
        savedIds: Array.from(state.savedIds),
        following: Array.from(state.following),
        localVideosMeta: state.localVideosMeta,
        localComments: state.localComments,
        localVibes: state.localVibes
      }));
    } catch {}
  }

  /* IndexedDB for static-mode real video persistence */
  function openMediaDB() {
    return new Promise((resolve) => {
      try {
        if (!("indexedDB" in window) || !window.indexedDB) return resolve(null);
        const req = window.indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function saveBlob(id, blob) {
    const db = await openMediaDB();
    if (!db || !blob) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).put(blob, id);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch { resolve(false); }
    });
  }

  async function loadBlob(id) {
    const db = await openMediaDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DB_STORE, "readonly");
        const req = tx.objectStore(DB_STORE).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
  }

  async function deleteBlob(id) {
    const db = await openMediaDB();
    if (!db) return;
    try {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).delete(id);
    } catch {}
  }

  /* Helpers */
  const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmt = (n) => n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n || 0);
  const initials = (name) => (name || "Z").trim().split(/\s+/).slice(0, 2).map((p) => p[0] || "").join("").toUpperCase();
  const distName = (id) => (DISTRICTS.find((d) => d.id === id) || DISTRICTS[0]).name;
  const fmtCaption = (c) => esc(c).replace(/(#[\p{L}\p{N}_]+)/gu, '<span class="hashtag">$1</span>');
  const getVid = (id) => state.videos.find((v) => v.id === id) || null;

  function toast(msg) {
    const root = document.getElementById("toast-root");
    root.innerHTML = `<div class="toast">${esc(msg)}</div>`;
    setTimeout(() => { root.innerHTML = ""; }, 2600);
  }

  /* Dual-mode Backend Detection & Loading */
  async function detectBackend() {
    if (location.hostname.endsWith("github.io") || location.protocol === "file:") {
      return false;
    }
    try {
      const res = await fetch("./api/health", { cache: "no-store" });
      if (!res.ok) return false;
      const data = await res.json();
      return Boolean(data && data.ok);
    } catch {
      return false;
    }
  }

  async function loadVideos() {
    state.hasBackend = await detectBackend();
    if (state.hasBackend) {
      const res = await fetch("./api/videos");
      if (res.ok) {
        const data = await res.json();
        state.videos = data.videos || [];
        return;
      }
      state.hasBackend = false;
    }

    // Static / GitHub Pages mode: restore local uploaded videos + seed clips
    const restored = [];
    for (const meta of state.localVideosMeta) {
      const item = { ...meta };
      if (item.kind === "video") {
        const blob = await loadBlob(item.id);
        if (blob) {
          item.videoUrl = URL.createObjectURL(blob);
        } else {
          item.kind = "canvas";
          item.theme = item.theme || "rooftop-neon";
          item.overlay = (item.overlay || item.caption.slice(0, 22)).toUpperCase();
        }
      }
      item.comments = state.localComments[item.id] ? state.localComments[item.id].slice() : (item.comments || []);
      item.vibes = state.localVibes[item.id] ? { ...state.localVibes[item.id] } : { ...(item.vibes || { Fuego: 0, Risa: 0, Genio: 0, Top: 0 }) };
      restored.push(item);
    }

    const seeds = SEED_VIDEOS.map((v) => ({
      ...v,
      comments: state.localComments[v.id] ? state.localComments[v.id].slice() : v.comments.slice(),
      vibes: state.localVibes[v.id] ? { ...state.localVibes[v.id] } : { ...v.vibes }
    }));

    state.videos = [...restored, ...seeds];
  }

  /* Audio synth for canvas reels */
  let audioCtx = null, beatTimer = null, beatStep = 0, activeBeat = null;
  function stopBeat() {
    if (beatTimer) { clearInterval(beatTimer); beatTimer = null; }
    activeBeat = null;
  }
  function startBeat(style) {
    if (state.muted || !style) return stopBeat();
    if (activeBeat === style && beatTimer) return;
    stopBeat();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    activeBeat = style;
    const patterns = {
      lofi: [220, 261.63, 293.66, 329.63, 261.63, 220, 196, 246.94],
      chill: [174.61, 220, 261.63, 329.63, 293.66, 261.63, 220, 196],
      trap: [146.83, 146.83, 220, 174.61, 146.83, 261.63, 220, 164.81],
      synth: [196, 246.94, 293.66, 392, 329.63, 293.66, 246.94, 196],
      arcade: [261.63, 329.63, 392, 523.25, 392, 329.63, 293.66, 392]
    };
    const notes = patterns[style] || patterns.lofi;
    beatStep = 0;
    beatTimer = setInterval(() => {
      if (state.muted || state.view !== "feed") return stopBeat();
      const v = getVid(state.activeVideoId);
      if (!v || v.kind !== "canvas" || state.pausedMap[v.id]) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = beatStep % 4 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(beatStep % 4 === 0 ? 130 : notes[beatStep % notes.length], now);
      if (beatStep % 4 === 0) osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(beatStep % 4 === 0 ? 0.16 : 0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
      beatStep++;
    }, style === "trap" ? 210 : style === "arcade" ? 190 : 270);
  }

  /* Cinematic Canvas Scenes */
  function drawScene(canvas, themeId, t, headline) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr), h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(dpr, dpr);
    const cw = rect.width, ch = rect.height;
    const th = STUDIO_THEMES.find((x) => x.id === themeId) || STUDIO_THEMES[0];

    const bg = ctx.createLinearGradient(0, 0, cw * 0.4, ch);
    bg.addColorStop(0, th.c1);
    bg.addColorStop(0.58, "#181312");
    bg.addColorStop(1, th.c1);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);

    const ox = cw * 0.5 + Math.sin(t * 0.6) * cw * 0.08;
    const oy = ch * 0.36 + Math.cos(t * 0.45) * 14;
    const r = Math.min(cw, ch) * 0.29;
    const rad = ctx.createRadialGradient(ox, oy, 4, ox, oy, r * 1.75);
    rad.addColorStop(0, th.c3);
    rad.addColorStop(0.32, th.c2 + "AA");
    rad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(ox, oy, r * 1.75, 0, Math.PI * 2);
    ctx.fill();

    if (themeId === "rooftop-neon" || themeId === "solar-pulse") {
      const buildings = [0.06, 0.13, 0.09, 0.14, 0.1, 0.16, 0.11, 0.13, 0.12];
      let x = -4;
      const baseY = ch * 0.72;
      buildings.forEach((bw, idx) => {
        const pxW = bw * cw;
        const pxH = ch * (0.14 + ((idx * 37) % 18) * 0.012);
        ctx.fillStyle = "#0F0C0B";
        ctx.fillRect(x, baseY - pxH, pxW - 2, pxH + ch * 0.35);
        for (let wy = baseY - pxH + 12; wy < baseY + 12; wy += 16) {
          for (let wx = x + 6; wx < x + pxW - 10; wx += 11) {
            if (Math.sin(t * 2 + idx * 1.7 + wy * 0.15 + wx) > 0.25) {
              ctx.fillStyle = idx % 2 === 0 ? th.c3 + "88" : th.c2 + "99";
              ctx.fillRect(wx, wy, 4, 6);
            }
          }
        }
        x += pxW;
      });
      const bars = 20;
      const bw = (cw * 0.7) / bars;
      for (let i = 0; i < bars; i++) {
        const amp = (Math.sin(t * 4.5 + i * 0.6) * 0.5 + 0.5) * 34 + 6;
        ctx.fillStyle = i % 2 === 0 ? th.c2 : th.c3;
        ctx.globalAlpha = 0.85;
        ctx.fillRect(cw * 0.15 + i * bw, ch * 0.55 - amp / 2, Math.max(3, bw - 4), amp);
      }
      ctx.globalAlpha = 1;
    } else if (themeId === "night-rain") {
      ctx.strokeStyle = th.c2 + "88";
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 46; i++) {
        const rx = (i * 97.3) % cw;
        const ry = ((t * (190 + (i % 5) * 35) + i * 73) % (ch + 80)) - 40;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 8, ry + 26);
        ctx.stroke();
      }
      for (let ri = 0; ri < 4; ri++) {
        const prog = (t * 0.5 + ri * 0.25) % 1;
        ctx.strokeStyle = ri % 2 === 0 ? th.c2 : th.c3;
        ctx.globalAlpha = (1 - prog) * 0.6;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cw * 0.5, ch * 0.67, prog * cw * 0.45, prog * 36, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (themeId === "midnight-vinyl") {
      const cx = cw * 0.5, cy = ch * 0.44, maxR = Math.min(cw, ch) * 0.28;
      for (let i = 0; i < 6; i++) {
        ctx.strokeStyle = i % 2 === 0 ? th.c2 + "44" : th.c3 + "33";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * (0.45 + i * 0.14) + Math.sin(t * 3 + i) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 1.1);
      ctx.fillStyle = "#161413";
      ctx.beginPath(); ctx.arc(0, 0, maxR * 0.72, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = th.c2;
      ctx.beginPath(); ctx.arc(0, 0, maxR * 0.26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0C0B0A";
      ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      ctx.fillRect(-3, -maxR * 0.68, 6, maxR * 0.34);
      ctx.restore();
    } else {
      const horizon = ch * 0.48;
      ctx.strokeStyle = th.c2 + "66";
      ctx.lineWidth = 1.4;
      for (let i = -6; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(cw * 0.5, horizon);
        ctx.lineTo(cw * 0.5 + i * cw * 0.22, ch);
        ctx.stroke();
      }
      for (let j = 0; j < 10; j++) {
        const p = (t * 0.7 + j * 0.1) % 1;
        const y = horizon + Math.pow(p, 2.2) * (ch - horizon);
        ctx.strokeStyle = th.c3 + "55";
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke();
      }
    }

    for (let p = 0; p < 16; p++) {
      const px = ((p * 61.8 + Math.sin(t + p) * 24) % cw + cw) % cw;
      const py = ((ch - ((t * (28 + (p % 4) * 10) + p * 57) % ch)) + ch) % ch;
      ctx.fillStyle = p % 3 === 0 ? th.c3 : th.c2;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(px, py, 2 + (p % 2), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (headline) {
      ctx.font = `900 ${Math.max(18, Math.round(cw * 0.072))}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.fillText(headline, cw * 0.5 + 2, ch * 0.24 + 3);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(headline, cw * 0.5, ch * 0.24 + Math.sin(t * 2) * 3);
    }
    ctx.restore();
  }

  function spawnPaw(stage, x, y) {
    const el = document.createElement("div");
    el.className = "paw-pop";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.innerHTML = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="40" rx="14" ry="12" fill="#FF6B2B"/>
      <ellipse cx="16" cy="24" rx="6" ry="8" transform="rotate(-18 16 24)" fill="#FFB84D"/>
      <ellipse cx="26" cy="16" rx="5.5" ry="7.5" fill="#FF6B2B"/>
      <ellipse cx="38" cy="16" rx="5.5" ry="7.5" fill="#FF6B2B"/>
      <ellipse cx="48" cy="24" rx="6" ry="8" transform="rotate(18 48 24)" fill="#FFB84D"/>
    </svg>`;
    stage.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  /* Renderers */
  function renderIdentity() {
    const ini = initials(state.user.name);
    const sa = document.getElementById("sidebar-avatar");
    sa.style.background = state.user.color;
    sa.textContent = ini;
    document.getElementById("sidebar-name").textContent = state.user.name;
    document.getElementById("sidebar-handle").textContent = "@" + state.user.handle;
    document.getElementById("sidebar-following-count").textContent = state.following.size;

    const ca = document.getElementById("comment-my-avatar");
    ca.style.background = state.user.color;
    ca.textContent = ini;
  }

  function renderChrome() {
    document.querySelectorAll(".nav-btn, .mnav-btn").forEach((b) => {
      const target = b.dataset.nav;
      const active = (target === "feed" && state.view === "feed" && state.feedScope !== "following")
        || (target === "following" && state.view === "feed" && state.feedScope === "following")
        || (target === state.view && target !== "feed" && target !== "following");
      b.classList.toggle("active", active);
    });
    document.getElementById("view-feed").classList.toggle("hidden", state.view !== "feed");
    document.getElementById("view-explore").classList.toggle("hidden", state.view !== "explore");
    document.getElementById("view-profile").classList.toggle("hidden", state.view !== "profile");
    document.getElementById("global-mute-btn").textContent = state.muted ? "Silencio" : "Sonido";

    const sDist = document.getElementById("sidebar-districts");
    sDist.innerHTML = DISTRICTS.slice(1).map((d) =>
      `<button class="district-btn ${state.view === "feed" && state.feedScope === d.id ? "active" : ""}" data-dist="${d.id}">
        <span>${d.name}</span><span class="district-dot"></span>
      </button>`
    ).join("");
    sDist.querySelectorAll("[data-dist]").forEach((b) => b.addEventListener("click", () => {
      state.view = "feed";
      state.feedScope = b.dataset.dist;
      renderAll(true);
    }));

    const rail = document.getElementById("top-district-rail");
    const scopes = [{ id: "plaza", short: "Plaza" }, { id: "following", short: "Siguiendo" }, ...DISTRICTS.slice(1)];
    rail.innerHTML = scopes.map((d) =>
      `<button class="pill ${state.feedScope === d.id ? "active" : ""}" data-scope="${d.id}">${d.short}</button>`
    ).join("");
    rail.querySelectorAll("[data-scope]").forEach((b) => b.addEventListener("click", () => {
      state.feedScope = b.dataset.scope;
      renderAll(true);
    }));
  }

  function filteredFeed() {
    if (state.feedScope === "plaza") return state.videos;
    if (state.feedScope === "following") return state.videos.filter((v) => state.following.has(v.author.handle));
    return state.videos.filter((v) => v.district === state.feedScope);
  }

  let observer = null;
  function renderFeed(reset = false) {
    const container = document.getElementById("feed-container");
    const list = filteredFeed();
    if (observer) { observer.disconnect(); observer = null; }

    if (list.length === 0) {
      stopBeat();
      container.innerHTML = `<div class="empty-state" style="height:100%; justify-content:center;">
        <strong style="color:var(--text);">No hay videos en esta vista todavía</strong>
        <button id="empty-pub-btn" class="btn-primary">Publicar el primero</button>
      </div>`;
      document.getElementById("empty-pub-btn")?.addEventListener("click", () => openPublishModal());
      return;
    }

    container.innerHTML = list.map((v) => {
      const liked = state.likedIds.has(v.id);
      const saved = state.savedIds.has(v.id);
      const following = state.following.has(v.author.handle);
      const isMe = v.author.handle === state.user.handle;
      const chainOrigin = v.chainFrom ? getVid(v.chainFrom) : null;
      const paused = !!state.pausedMap[v.id];

      return `<article class="feed-item" data-video-id="${v.id}">
        <div class="video-stage">
          ${v.kind === "video" && v.videoUrl
            ? `<video class="feed-real-video" src="${esc(v.videoUrl)}" loop playsinline ${state.muted ? "muted" : ""} autoplay></video>`
            : `<canvas class="feed-canvas" data-theme="${esc(v.theme || "rooftop-neon")}" data-overlay="${esc(v.overlay || "")}"></canvas>`}
          <div class="scrim-top"></div>
          <div class="stage-top-bar">
            <button class="chip-dark" data-jdist="${v.district}">${distName(v.district)}</button>
            ${isMe ? `<button class="chip-dark" data-del="${v.id}">Eliminar</button>` : ""}
          </div>
          <div class="pause-badge ${paused ? "" : "hidden"}"><div class="pause-badge-inner">&#9654;</div></div>
          <div class="scrim-bottom"></div>
          <div class="stage-info">
            ${chainOrigin ? `<button class="chain-link" data-jump="${chainOrigin.id}">Cadena de @${esc(chainOrigin.author.handle)}</button>` : ""}
            <div class="author-row">
              <div class="avatar avatar-sm" style="background:${v.author.color}; border:1px solid rgba(255,255,255,0.3);">${initials(v.author.name)}</div>
              <strong style="font-size:0.88rem;">@${esc(v.author.handle)}</strong>
              ${!isMe ? `<button class="follow-pill ${following ? "following" : ""}" data-follow="${esc(v.author.handle)}">${following ? "Siguiendo" : "Seguir"}</button>` : ""}
            </div>
            <p class="caption">${fmtCaption(v.caption)}</p>
            <div class="sound-row">&#9835; <span>${esc(v.sound)}</span></div>
          </div>

          <div class="action-rail">
            <button class="action-btn" data-like="${v.id}" aria-label="Dar huella">
              <div class="action-circle ${liked ? "liked" : ""}">
                <svg width="22" height="22" viewBox="0 0 64 64" fill="none">
                  <ellipse cx="32" cy="40" rx="13" ry="11" fill="#FFFFFF"/>
                  <ellipse cx="17" cy="24" rx="5.5" ry="7.5" transform="rotate(-18 17 24)" fill="#FFFFFF"/>
                  <ellipse cx="26.5" cy="16.5" rx="5" ry="7" fill="#FFFFFF"/>
                  <ellipse cx="37.5" cy="16.5" rx="5" ry="7" fill="#FFFFFF"/>
                  <ellipse cx="47" cy="24" rx="5.5" ry="7.5" transform="rotate(18 47 24)" fill="#FFFFFF"/>
                </svg>
              </div>
              <span class="action-count">${fmt(v.paws)}</span>
            </button>
            <button class="action-btn" data-comments="${v.id}" aria-label="Comentarios">
              <div class="action-circle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
              </div>
              <span class="action-count">${fmt((v.comments || []).length)}</span>
            </button>
            <button class="action-btn" data-chain="${v.id}" aria-label="Responder en cadena">
              <div class="action-circle" style="color:var(--gold);">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
              </div>
              <span class="action-count">Cadena</span>
            </button>
            <button class="action-btn" data-save="${v.id}" aria-label="Guardar">
              <div class="action-circle ${saved ? "saved" : ""}">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>
              </div>
              <span class="action-count">${fmt((v.saves || 0) + (saved ? 1 : 0))}</span>
            </button>
            <button class="disc ${paused ? "paused" : ""}" data-sound="1" style="background:radial-gradient(circle, ${v.author.color} 0%, ${v.author.color} 32%, #191614 35%, #2D2622 100%)"><span class="disc-hole"></span></button>
          </div>
          <div class="progress-track"><div class="progress-fill"></div></div>
        </div>
      </article>`;
    }).join("");

    wireFeedEvents(container);
    if (reset) container.scrollTop = 0;

    observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && e.intersectionRatio >= 0.6) setActiveVideo(e.target.dataset.videoId);
      });
    }, { root: container, threshold: [0.6] });
    container.querySelectorAll(".feed-item").forEach((el) => observer.observe(el));
    setActiveVideo(state.activeVideoId && list.some((v) => v.id === state.activeVideoId) ? state.activeVideoId : list[0].id);
  }

  function setActiveVideo(id) {
    state.activeVideoId = id;
    document.querySelectorAll(".feed-item").forEach((art) => {
      const vid = art.querySelector("video.feed-real-video");
      if (!vid) return;
      vid.muted = state.muted;
      if (art.dataset.videoId === id && !state.pausedMap[id] && state.view === "feed") {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
    const active = getVid(id);
    if (active && active.kind === "canvas" && state.view === "feed" && !state.pausedMap[id]) {
      const th = STUDIO_THEMES.find((x) => x.id === active.theme) || STUDIO_THEMES[0];
      startBeat(th.beat);
    } else {
      stopBeat();
    }
  }

  function wireFeedEvents(container) {
    container.querySelectorAll(".video-stage").forEach((stage) => {
      let lastTap = 0, tapTimer = null;
      stage.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        const art = stage.closest(".feed-item");
        const id = art.dataset.videoId;
        const now = Date.now();
        if (now - lastTap < 260) {
          clearTimeout(tapTimer);
          const rect = stage.getBoundingClientRect();
          spawnPaw(stage, e.clientX - rect.left, e.clientY - rect.top);
          if (!state.likedIds.has(id)) togglePaw(id, true, art);
        } else {
          tapTimer = setTimeout(() => {
            state.pausedMap[id] = !state.pausedMap[id];
            stage.querySelector(".pause-badge").classList.toggle("hidden", !state.pausedMap[id]);
            stage.querySelector(".disc")?.classList.toggle("paused", !!state.pausedMap[id]);
            setActiveVideo(state.activeVideoId);
          }, 220);
        }
        lastTap = now;
      });
    });

    container.querySelectorAll("[data-like]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.like;
      togglePaw(id, !state.likedIds.has(id), b.closest(".feed-item"));
    }));

    container.querySelectorAll("[data-save]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.save;
      if (state.savedIds.has(id)) { state.savedIds.delete(id); toast("Quitado de guardados"); }
      else { state.savedIds.add(id); toast("Guardado en tu perfil"); }
      persistLocal();
      renderFeed(false);
    }));

    container.querySelectorAll("[data-follow]").forEach((b) => b.addEventListener("click", () => {
      const h = b.dataset.follow;
      if (state.following.has(h)) state.following.delete(h); else state.following.add(h);
      persistLocal();
      renderIdentity();
      renderFeed(false);
    }));

    container.querySelectorAll("[data-comments]").forEach((b) => b.addEventListener("click", () => openComments(b.dataset.comments)));
    container.querySelectorAll("[data-chain]").forEach((b) => b.addEventListener("click", () => openPublishModal(b.dataset.chain)));
    container.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => jumpToVideo(b.dataset.jump)));
    container.querySelectorAll("[data-jdist]").forEach((b) => b.addEventListener("click", () => {
      state.feedScope = b.dataset.jdist;
      renderAll(true);
    }));
    container.querySelectorAll("[data-sound]").forEach((b) => b.addEventListener("click", toggleMute));
    container.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", async () => {
      const id = b.dataset.del;
      if (state.hasBackend) {
        await fetch(`./api/videos/${id}`, { method: "DELETE" });
      } else {
        state.localVideosMeta = state.localVideosMeta.filter((m) => m.id !== id);
        await deleteBlob(id);
        persistLocal();
      }
      state.videos = state.videos.filter((v) => v.id !== id);
      toast("Video eliminado");
      renderAll(true);
    }));
  }

  async function togglePaw(id, active, art) {
    if (active) state.likedIds.add(id); else state.likedIds.delete(id);
    const v = getVid(id);
    if (v) {
      if (state.hasBackend) {
        try {
          const res = await fetch(`./api/videos/${id}/paw`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ active })
          });
          if (res.ok) {
            const data = await res.json();
            v.paws = data.paws;
          }
        } catch {}
      } else {
        v.paws = Math.max(0, (v.paws || 0) + (active ? 1 : -1));
      }
      persistLocal();
      if (art) {
        const btn = art.querySelector(`[data-like="${id}"]`);
        if (btn) {
          btn.querySelector(".action-circle").classList.toggle("liked", active);
          btn.querySelector(".action-count").textContent = fmt(v.paws);
        }
      }
    }
  }

  function renderExplore() {
    const distEl = document.getElementById("explore-districts");
    distEl.innerHTML = DISTRICTS.map((d) =>
      `<button class="pill ${state.exploreDistrict === d.id ? "active" : ""}" data-edist="${d.id}">${d.name}</button>`
    ).join("");
    distEl.querySelectorAll("[data-edist]").forEach((b) => b.addEventListener("click", () => {
      state.exploreDistrict = b.dataset.edist;
      renderExplore();
    }));

    const q = state.exploreQuery.trim().toLowerCase();
    const list = state.videos.filter((v) => {
      const okD = state.exploreDistrict === "plaza" || v.district === state.exploreDistrict;
      const okQ = !q || v.caption.toLowerCase().includes(q) || v.author.handle.toLowerCase().includes(q);
      return okD && okQ;
    });

    const grid = document.getElementById("explore-grid");
    grid.innerHTML = list.length ? list.map((v) => cardHTML(v)).join("") : `<div class="empty-state" style="grid-column:1/-1;">No se encontraron clips.</div>`;
    grid.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => jumpToVideo(b.dataset.open)));
  }

  function renderProfile() {
    const av = document.getElementById("profile-avatar");
    av.style.background = state.user.color;
    av.textContent = initials(state.user.name);
    document.getElementById("profile-name").textContent = state.user.name;
    document.getElementById("profile-handle").textContent = "@" + state.user.handle;
    document.getElementById("profile-bio").textContent = state.user.bio || "";

    const mine = state.videos.filter((v) => v.author.handle === state.user.handle);
    document.getElementById("stat-posts").textContent = mine.length;
    document.getElementById("stat-paws").textContent = fmt(mine.reduce((a, v) => a + (v.paws || 0), 0));
    document.getElementById("stat-following").textContent = state.following.size;

    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.ptab === state.profileTab));

    let list = mine;
    if (state.profileTab === "saved") list = state.videos.filter((v) => state.savedIds.has(v.id));
    if (state.profileTab === "liked") list = state.videos.filter((v) => state.likedIds.has(v.id));

    const grid = document.getElementById("profile-grid");
    grid.innerHTML = list.length ? list.map((v) => cardHTML(v)).join("") : `<div class="empty-state" style="grid-column:1/-1;">Aún no hay videos aquí.</div>`;
    grid.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => jumpToVideo(b.dataset.open)));
  }

  function cardHTML(v) {
    const th = STUDIO_THEMES.find((x) => x.id === v.theme) || STUDIO_THEMES[0];
    return `<button class="video-card" data-open="${v.id}" style="background:linear-gradient(155deg, ${th.c1}, #241916 55%, ${th.c2}99)">
      ${v.kind === "video" && v.videoUrl
        ? `<video src="${esc(v.videoUrl)}" muted playsinline preload="metadata"></video>`
        : `<div class="video-card-overlay-title">${esc(v.overlay || v.sound)}</div>`}
      <div class="scrim-bottom"></div>
      <div class="video-card-meta">
        <div class="video-card-caption">${esc(v.caption)}</div>
        <div class="video-card-foot"><span>@${esc(v.author.handle)}</span><span>${fmt(v.paws)}</span></div>
      </div>
    </button>`;
  }

  function jumpToVideo(id) {
    state.view = "feed";
    if (!filteredFeed().some((v) => v.id === id)) state.feedScope = "plaza";
    renderAll(false);
    requestAnimationFrame(() => {
      const el = document.querySelector(`.feed-item[data-video-id="${id}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    });
  }

  function toggleMute() {
    state.muted = !state.muted;
    renderChrome();
    setActiveVideo(state.activeVideoId);
    toast(state.muted ? "Sonido silenciado" : "Sonido activado");
  }

  /* Comments */
  function openComments(id) {
    state.openCommentsId = id;
    document.getElementById("comments-backdrop").classList.remove("hidden");
    renderComments();
  }
  function closeComments() {
    state.openCommentsId = null;
    document.getElementById("comments-backdrop").classList.add("hidden");
  }
  function renderComments() {
    const v = getVid(state.openCommentsId);
    if (!v) return;
    document.getElementById("comments-subtitle").textContent = `${(v.comments || []).length} comentarios · @${v.author.handle}`;
    const vibes = ["Fuego", "Risa", "Genio", "Top"];
    const bar = document.getElementById("vibe-bar");
    bar.innerHTML = vibes.map((vb) => `<button class="pill" data-vibe="${vb}">${vb} · ${(v.vibes && v.vibes[vb]) || 0}</button>`).join("");
    bar.querySelectorAll("[data-vibe]").forEach((b) => b.addEventListener("click", async () => {
      const vibe = b.dataset.vibe;
      if (state.hasBackend) {
        const res = await fetch(`./api/videos/${v.id}/vibe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ vibe })
        });
        if (res.ok) {
          const data = await res.json();
          v.vibes = data.vibes;
        }
      } else {
        v.vibes = v.vibes || { Fuego: 0, Risa: 0, Genio: 0, Top: 0 };
        v.vibes[vibe] = (v.vibes[vibe] || 0) + 1;
        state.localVibes[v.id] = v.vibes;
        persistLocal();
      }
      renderComments();
      toast(`Vibra ${vibe} enviada`);
    }));

    const listEl = document.getElementById("comments-list");
    listEl.innerHTML = (v.comments || []).length
      ? v.comments.map((c) => `<div class="comment-item">
          <div class="avatar avatar-sm" style="background:${c.color || "#FF6B2B"}">${initials(c.author)}</div>
          <div style="min-width:0; flex:1;">
            <strong style="font-size:0.78rem;">${esc(c.author)}</strong>
            <div style="font-size:0.86rem; margin-top:2px;">${esc(c.text)}</div>
          </div>
        </div>`).join("")
      : `<div class="empty-state">Sé la primera persona en comentar.</div>`;
  }

  /* Publish modal */
  function stopCam() {
    if (state.recTimer) { clearInterval(state.recTimer); state.recTimer = null; }
    if (state.mediaRecorder && state.mediaRecorder.state !== "inactive") { try { state.mediaRecorder.stop(); } catch {} }
    if (state.mediaStream) { state.mediaStream.getTracks().forEach((t) => t.stop()); state.mediaStream = null; }
  }

  function openPublishModal(chainId = null) {
    state.chainTargetId = chainId;
    state.pendingFileBlob = null;
    const sel = document.getElementById("pub-district");
    sel.innerHTML = DISTRICTS.slice(1).map((d) => `<option value="${d.id}">${d.name}</option>`).join("");
    document.getElementById("publish-chain-banner").classList.toggle("hidden", !chainId);
    if (chainId) {
      const o = getVid(chainId);
      document.getElementById("publish-chain-text").textContent = `Cadena de @${o ? o.author.handle : "creador"}`;
    }
    document.getElementById("upload-preview-video").classList.add("hidden");
    document.getElementById("upload-dropzone").classList.remove("hidden");
    document.getElementById("pub-caption").value = "";
    document.getElementById("pub-sound").value = "";
    renderStudioPills();
    setPubMode("upload");
    document.getElementById("publish-modal").classList.remove("hidden");
  }

  function closePublishModal() {
    stopCam();
    document.getElementById("publish-modal").classList.add("hidden");
  }

  function setPubMode(m) {
    if (m !== "camera") stopCam();
    state.publishMode = m;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.pmode === m));
    document.getElementById("pmode-panel-upload").classList.toggle("hidden", m !== "upload");
    document.getElementById("pmode-panel-camera").classList.toggle("hidden", m !== "camera");
    document.getElementById("pmode-panel-studio").classList.toggle("hidden", m !== "studio");
    document.getElementById("studio-extra-controls").classList.toggle("hidden", m !== "studio");
  }

  function renderStudioPills() {
    const el = document.getElementById("studio-theme-pills");
    el.innerHTML = STUDIO_THEMES.map((t) => `<button type="button" class="pill ${state.studioTheme === t.id ? "active" : ""}" data-sth="${t.id}">${t.label}</button>`).join("");
    el.querySelectorAll("[data-sth]").forEach((b) => b.addEventListener("click", () => {
      state.studioTheme = b.dataset.sth;
      renderStudioPills();
    }));
  }

  /* Pass modal */
  let draftColor = state.user.color;
  function openPassModal() {
    draftColor = state.user.color;
    document.getElementById("pass-name-input").value = state.user.name;
    document.getElementById("pass-handle-input").value = state.user.handle;
    document.getElementById("pass-bio-input").value = state.user.bio || "";
    renderPassPreview();
    document.getElementById("pass-modal").classList.remove("hidden");
  }
  function renderPassPreview() {
    const av = document.getElementById("pass-preview-avatar");
    av.style.background = draftColor;
    av.textContent = initials(document.getElementById("pass-name-input").value || state.user.name);
    const pk = document.getElementById("pass-color-picker");
    pk.innerHTML = AVATAR_COLORS.map((c) => `<button type="button" class="swatch ${c === draftColor ? "active" : ""}" data-col="${c}" style="background:${c}"></button>`).join("");
    pk.querySelectorAll("[data-col]").forEach((b) => b.addEventListener("click", () => {
      draftColor = b.dataset.col;
      renderPassPreview();
    }));
  }

  function renderAll(resetFeed = false) {
    renderIdentity();
    renderChrome();
    if (state.view === "feed") renderFeed(resetFeed);
    else {
      stopBeat();
      if (state.view === "explore") renderExplore();
      if (state.view === "profile") renderProfile();
    }
  }

  function wireStatic() {
    document.getElementById("brand-home-btn").addEventListener("click", () => { state.view = "feed"; state.feedScope = "plaza"; renderAll(true); });
    document.querySelectorAll("[data-nav]").forEach((b) => b.addEventListener("click", () => {
      const t = b.dataset.nav;
      if (t === "following") { state.view = "feed"; state.feedScope = "following"; }
      else if (t === "feed") { state.view = "feed"; if (state.feedScope === "following") state.feedScope = "plaza"; }
      else state.view = t;
      renderAll(true);
    }));
    document.getElementById("global-mute-btn").addEventListener("click", toggleMute);
    document.getElementById("feed-prev-btn").addEventListener("click", () => document.getElementById("feed-container").scrollBy({ top: -window.innerHeight, behavior: "smooth" }));
    document.getElementById("feed-next-btn").addEventListener("click", () => document.getElementById("feed-container").scrollBy({ top: window.innerHeight, behavior: "smooth" }));

    document.getElementById("explore-search").addEventListener("input", (e) => { state.exploreQuery = e.target.value; renderExplore(); });
    document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => { state.profileTab = b.dataset.ptab; renderProfile(); }));

    document.getElementById("desktop-publish-btn").addEventListener("click", () => openPublishModal());
    document.getElementById("mobile-publish-btn").addEventListener("click", () => openPublishModal());
    document.getElementById("profile-publish-btn").addEventListener("click", () => openPublishModal());
    document.getElementById("publish-close-btn").addEventListener("click", closePublishModal);
    document.getElementById("publish-chain-clear").addEventListener("click", () => {
      state.chainTargetId = null;
      document.getElementById("publish-chain-banner").classList.add("hidden");
    });
    document.querySelectorAll(".mode-btn").forEach((b) => b.addEventListener("click", () => setPubMode(b.dataset.pmode)));

    document.getElementById("video-file-input").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      state.pendingFileBlob = f;
      const pv = document.getElementById("upload-preview-video");
      pv.src = URL.createObjectURL(f);
      pv.classList.remove("hidden");
      document.getElementById("upload-dropzone").classList.add("hidden");
    });

    document.getElementById("camera-start-btn").addEventListener("click", async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        state.mediaStream = stream;
        document.getElementById("camera-preview").srcObject = stream;
        document.getElementById("camera-overlay").classList.add("hidden");
        document.getElementById("camera-controls").classList.remove("hidden");
      } catch {
        document.getElementById("camera-status").textContent = "Permiso de cámara denegado.";
      }
    });

    document.getElementById("camera-record-btn").addEventListener("click", () => {
      const btn = document.getElementById("camera-record-btn");
      if (state.mediaRecorder && state.mediaRecorder.state === "recording") {
        state.mediaRecorder.stop();
        clearInterval(state.recTimer);
        btn.textContent = "Grabar de nuevo";
        return;
      }
      if (!state.mediaStream) return;
      state.recordedChunks = [];
      const mr = new MediaRecorder(state.mediaStream);
      mr.ondataavailable = (ev) => { if (ev.data.size > 0) state.recordedChunks.push(ev.data); };
      mr.onstop = () => {
        state.pendingFileBlob = new Blob(state.recordedChunks, { type: "video/webm" });
        toast("Clip grabado listo para subir");
      };
      mr.start();
      state.mediaRecorder = mr;
      state.recSeconds = 0;
      btn.textContent = "Detener";
      state.recTimer = setInterval(() => {
        state.recSeconds++;
        document.getElementById("camera-timer").textContent = `00:${String(state.recSeconds).padStart(2, "0")}`;
      }, 1000);
    });

    document.getElementById("publish-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById("publish-submit-btn");
      const caption = document.getElementById("pub-caption").value.trim();
      if (!caption) return;

      if ((state.publishMode === "upload" || state.publishMode === "camera") && !state.pendingFileBlob) {
        toast("Selecciona o graba un video primero, o usa Reel Fox.");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Publicando...";
      try {
        const district = document.getElementById("pub-district").value;
        const sound = document.getElementById("pub-sound").value.trim() || `Sonido original · ${state.user.name}`;
        const overlay = (document.getElementById("studio-headline").value.trim() || caption.slice(0, 22)).toUpperCase();
        let created;

        if (state.hasBackend) {
          let videoUrl = null;
          if (state.publishMode !== "studio" && state.pendingFileBlob) {
            const upRes = await fetch("./api/upload", {
              method: "POST",
              headers: { "Content-Type": state.pendingFileBlob.type || "video/mp4" },
              body: state.pendingFileBlob
            });
            if (!upRes.ok) throw new Error("Error al subir archivo");
            const upData = await upRes.json();
            videoUrl = upData.videoUrl;
          }
          const res = await fetch("./api/videos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              caption, district, sound, videoUrl,
              theme: state.studioTheme, overlay,
              chainFrom: state.chainTargetId, author: state.user
            })
          });
          if (!res.ok) throw new Error("Error publicando video");
          const data = await res.json();
          created = data.video;
        } else {
          const id = "fc-u-" + Date.now();
          let localUrl = null;
          let kind = "canvas";
          if (state.publishMode !== "studio" && state.pendingFileBlob) {
            await saveBlob(id, state.pendingFileBlob);
            localUrl = URL.createObjectURL(state.pendingFileBlob);
            kind = "video";
          }
          created = {
            id,
            author: { ...state.user },
            district,
            caption,
            sound,
            kind,
            theme: state.studioTheme,
            overlay,
            videoUrl: localUrl,
            paws: 1,
            saves: 0,
            vibes: { Fuego: 1, Risa: 0, Genio: 0, Top: 0 },
            createdAt: Date.now(),
            duration: 14,
            chainFrom: state.chainTargetId,
            comments: []
          };
          const { videoUrl: _omit, ...metaOnly } = created;
          state.localVideosMeta.unshift(metaOnly);
          persistLocal();
        }

        state.videos.unshift(created);
        state.activeVideoId = created.id;
        closePublishModal();
        state.view = "feed";
        state.feedScope = "plaza";
        renderAll(true);
        toast("Video publicado en Fox City");
      } catch (err) {
        toast(err.message || "No se pudo publicar");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Publicar ahora";
      }
    });

    document.getElementById("comments-close-btn").addEventListener("click", closeComments);
    document.getElementById("comments-backdrop").addEventListener("click", (e) => { if (e.target.id === "comments-backdrop") closeComments(); });
    document.getElementById("comment-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = document.getElementById("comment-input");
      const text = input.value.trim();
      const v = getVid(state.openCommentsId);
      if (!text || !v) return;
      let comment;
      if (state.hasBackend) {
        const res = await fetch(`./api/videos/${v.id}/comments`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ author: state.user.name, handle: state.user.handle, color: state.user.color, text })
        });
        if (!res.ok) return;
        const data = await res.json();
        comment = data.comment;
      } else {
        comment = { id: "c-" + Date.now(), author: state.user.name, handle: state.user.handle, color: state.user.color, text, createdAt: Date.now() };
      }
      v.comments = v.comments || [];
      v.comments.unshift(comment);
      if (!state.hasBackend) {
        state.localComments[v.id] = v.comments;
        persistLocal();
      }
      input.value = "";
      renderComments();
      const art = document.querySelector(`.feed-item[data-video-id="${v.id}"]`);
      if (art) art.querySelector(`[data-comments="${v.id}"] .action-count`).textContent = fmt(v.comments.length);
    });

    document.getElementById("sidebar-pass-btn").addEventListener("click", openPassModal);
    document.getElementById("profile-edit-btn").addEventListener("click", openPassModal);
    document.getElementById("pass-close-btn").addEventListener("click", () => document.getElementById("pass-modal").classList.add("hidden"));
    document.getElementById("pass-name-input").addEventListener("input", renderPassPreview);
    document.getElementById("pass-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("pass-name-input").value.trim();
      const handle = document.getElementById("pass-handle-input").value.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
      if (!name || !handle) return;
      state.user = { name, handle, color: draftColor, bio: document.getElementById("pass-bio-input").value.trim() };
      persistLocal();
      document.getElementById("pass-modal").classList.add("hidden");
      renderAll(false);
      toast(`Pase actualizado: @${handle}`);
    });
  }

  function startLoop() {
    const t0 = performance.now();
    function tick(now) {
      const t = (now - t0) / 1000;
      if (state.view === "feed") {
        document.querySelectorAll(".feed-item").forEach((art) => {
          const canvas = art.querySelector("canvas.feed-canvas");
          const id = art.dataset.videoId;
          if (canvas) drawScene(canvas, canvas.dataset.theme, state.pausedMap[id] ? 1.2 : t, canvas.dataset.overlay);
          const bar = art.querySelector(".progress-fill");
          if (bar && id === state.activeVideoId) {
            const vid = art.querySelector("video.feed-real-video");
            if (vid && vid.duration) bar.style.width = `${(vid.currentTime / vid.duration) * 100}%`;
            else if (!state.pausedMap[id]) bar.style.width = `${((t % 14) / 14) * 100}%`;
          }
        });
      }
      if (!document.getElementById("publish-modal").classList.contains("hidden") && state.publishMode === "studio") {
        drawScene(
          document.getElementById("studio-preview-canvas"),
          state.studioTheme,
          t,
          document.getElementById("studio-headline").value.toUpperCase()
        );
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  async function boot() {
    wireStatic();
    await loadVideos();
    renderAll(true);
    startLoop();
  }
  boot();
})();
