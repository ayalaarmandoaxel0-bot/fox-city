"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_DIR = path.join(__dirname, "data");
const UPLOADS_DIR = path.join(__dirname, "uploads");
const DB_FILE = path.join(DATA_DIR, "db.json");
const MAX_UPLOAD_BYTES = 60 * 1024 * 1024; // 60 MB

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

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

function loadDB() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = { videos: SEED_VIDEOS };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch {
    return { videos: SEED_VIDEOS };
  }
}

function saveDB(db) {
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmp, DB_FILE);
}

const MIME_MAP = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".m4v": "video/mp4"
};

const ALLOWED_VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-m4v",
  "video/ogg"
]);

function extFromMime(mime) {
  if (mime === "video/webm") return ".webm";
  if (mime === "video/quicktime") return ".mov";
  if (mime === "video/ogg") return ".ogv";
  return ".mp4";
}

function sendJSON(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

function readJSONBody(req, limit = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", reject);
  });
}

function sanitizeText(s, maxLen = 240) {
  return String(s || "").trim().slice(0, maxLen);
}

function sanitizeHandle(s) {
  const cleaned = String(s || "zorro").toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 24);
  return cleaned || "zorro";
}

function serveStaticFile(res, filePath) {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("No encontrado");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_MAP[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  });
}

function serveVideoWithRange(req, res, filePath) {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Video no encontrado");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_MAP[ext] || "video/mp4";
    const total = stats.size;
    const range = req.headers.range;

    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match) {
        res.writeHead(416, { "Content-Range": `bytes */${total}` });
        res.end();
        return;
      }
      const start = match[1] ? Number(match[1]) : 0;
      const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
      if (start >= total || start > end) {
        res.writeHead(416, { "Content-Range": `bytes */${total}` });
        res.end();
        return;
      }
      res.writeHead(206, {
        "Content-Range": `bytes ${start}-${end}/${total}`,
        "Accept-Ranges": "bytes",
        "Content-Length": end - start + 1,
        "Content-Type": contentType
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
    } else {
      res.writeHead(200, {
        "Content-Length": total,
        "Accept-Ranges": "bytes",
        "Content-Type": contentType
      });
      fs.createReadStream(filePath).pipe(res);
    }
  });
}

function handleAPI(req, res, urlObj) {
  const pathname = urlObj.pathname;
  const method = req.method;

  // Health check
  if (method === "GET" && pathname === "/api/health") {
    return sendJSON(res, 200, { ok: true, app: "Fox City" });
  }

  // List videos (with optional district or search filter)
  if (method === "GET" && pathname === "/api/videos") {
    const db = loadDB();
    const district = (urlObj.searchParams.get("district") || "plaza").toLowerCase();
    const q = (urlObj.searchParams.get("q") || "").trim().toLowerCase();
    let list = db.videos.slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    if (district && district !== "plaza") {
      list = list.filter((v) => v.district === district);
    }
    if (q) {
      list = list.filter((v) =>
        (v.caption || "").toLowerCase().includes(q) ||
        (v.author?.handle || "").toLowerCase().includes(q) ||
        (v.author?.name || "").toLowerCase().includes(q) ||
        (v.sound || "").toLowerCase().includes(q)
      );
    }
    return sendJSON(res, 200, { videos: list });
  }

  // Stream binary upload straight to uploads/ directory (zero dependencies)
  if (method === "POST" && pathname === "/api/upload") {
    const rawMime = (req.headers["content-type"] || "video/mp4").split(";")[0].trim().toLowerCase();
    if (!ALLOWED_VIDEO_TYPES.has(rawMime)) {
      return sendJSON(res, 415, { error: "Formato no soportado. Sube MP4, WebM o MOV." });
    }
    const id = "clip-" + crypto.randomBytes(6).toString("hex");
    const filename = id + extFromMime(rawMime);
    const outPath = path.join(UPLOADS_DIR, filename);
    const ws = fs.createWriteStream(outPath);
    let received = 0;
    let aborted = false;

    req.on("data", (chunk) => {
      received += chunk.length;
      if (received > MAX_UPLOAD_BYTES) {
        aborted = true;
        ws.destroy();
        fs.unlink(outPath, () => {});
        sendJSON(res, 413, { error: "El video supera el límite de 60 MB." });
        req.destroy();
        return;
      }
      ws.write(chunk);
    });

    req.on("end", () => {
      if (aborted) return;
      ws.end(() => {
        if (received === 0) {
          fs.unlink(outPath, () => {});
          return sendJSON(res, 400, { error: "El archivo de video está vacío." });
        }
        sendJSON(res, 201, { videoUrl: `/uploads/${filename}`, bytes: received });
      });
    });

    req.on("error", () => {
      if (!aborted) {
        ws.destroy();
        fs.unlink(outPath, () => {});
      }
    });
    return;
  }

  // Publish new video entry
  if (method === "POST" && pathname === "/api/videos") {
    return readJSONBody(req)
      .then((body) => {
        const caption = sanitizeText(body.caption, 240);
        if (!caption) return sendJSON(res, 400, { error: "La descripción es obligatoria." });

        const allowedDistricts = new Set(["azotea", "humor", "arte", "cocina", "tech"]);
        const district = allowedDistricts.has(body.district) ? body.district : "azotea";
        const videoUrl = typeof body.videoUrl === "string" && body.videoUrl.startsWith("/uploads/")
          ? path.basename(body.videoUrl)
          : null;

        const authorName = sanitizeText(body.author?.name || "Zorro Visitante", 28);
        const authorHandle = sanitizeHandle(body.author?.handle);
        const authorColor = /^#[0-9a-fA-F]{6}$/.test(body.author?.color || "") ? body.author.color : "#FF6B2B";

        const db = loadDB();
        const newVideo = {
          id: "fc-" + crypto.randomBytes(5).toString("hex"),
          author: {
            name: authorName,
            handle: authorHandle,
            color: authorColor,
            bio: sanitizeText(body.author?.bio || "", 90)
          },
          district,
          caption,
          sound: sanitizeText(body.sound || `Sonido original · ${authorName}`, 60),
          kind: videoUrl ? "video" : "canvas",
          theme: sanitizeText(body.theme || "rooftop-neon", 24),
          overlay: sanitizeText(body.overlay || caption.slice(0, 22).toUpperCase(), 46),
          videoUrl: videoUrl ? `/uploads/${videoUrl}` : null,
          paws: 1,
          saves: 0,
          vibes: { Fuego: 1, Risa: 0, Genio: 0, Top: 0 },
          createdAt: Date.now(),
          duration: 14,
          chainFrom: typeof body.chainFrom === "string" ? body.chainFrom : null,
          comments: []
        };

        db.videos.unshift(newVideo);
        saveDB(db);
        sendJSON(res, 201, { video: newVideo });
      })
      .catch(() => sendJSON(res, 400, { error: "Datos inválidos." }));
  }

  // Delete video
  const delMatch = /^\/api\/videos\/([a-zA-Z0-9_-]+)$/.exec(pathname);
  if (method === "DELETE" && delMatch) {
    const id = delMatch[1];
    const db = loadDB();
    const idx = db.videos.findIndex((v) => v.id === id);
    if (idx === -1) return sendJSON(res, 404, { error: "Video no encontrado." });
    const [removed] = db.videos.splice(idx, 1);
    if (removed.videoUrl && removed.videoUrl.startsWith("/uploads/")) {
      const f = path.join(UPLOADS_DIR, path.basename(removed.videoUrl));
      fs.unlink(f, () => {});
    }
    saveDB(db);
    return sendJSON(res, 200, { ok: true, id });
  }

  // Toggle paw like
  const pawMatch = /^\/api\/videos\/([a-zA-Z0-9_-]+)\/paw$/.exec(pathname);
  if (method === "POST" && pawMatch) {
    return readJSONBody(req)
      .then((body) => {
        const delta = body.active ? 1 : -1;
        const db = loadDB();
        const v = db.videos.find((x) => x.id === pawMatch[1]);
        if (!v) return sendJSON(res, 404, { error: "Video no encontrado." });
        v.paws = Math.max(0, (v.paws || 0) + delta);
        saveDB(db);
        sendJSON(res, 200, { paws: v.paws });
      })
      .catch(() => sendJSON(res, 400, { error: "Solicitud inválida." }));
  }

  // Vote vibe
  const vibeMatch = /^\/api\/videos\/([a-zA-Z0-9_-]+)\/vibe$/.exec(pathname);
  if (method === "POST" && vibeMatch) {
    return readJSONBody(req)
      .then((body) => {
        const allowed = new Set(["Fuego", "Risa", "Genio", "Top"]);
        const vibe = body.vibe;
        if (!allowed.has(vibe)) return sendJSON(res, 400, { error: "Vibra inválida." });
        const db = loadDB();
        const v = db.videos.find((x) => x.id === vibeMatch[1]);
        if (!v) return sendJSON(res, 404, { error: "Video no encontrado." });
        v.vibes = v.vibes || { Fuego: 0, Risa: 0, Genio: 0, Top: 0 };
        v.vibes[vibe] = (v.vibes[vibe] || 0) + 1;
        saveDB(db);
        sendJSON(res, 200, { vibes: v.vibes });
      })
      .catch(() => sendJSON(res, 400, { error: "Solicitud inválida." }));
  }

  // Add comment
  const commentMatch = /^\/api\/videos\/([a-zA-Z0-9_-]+)\/comments$/.exec(pathname);
  if (method === "POST" && commentMatch) {
    return readJSONBody(req)
      .then((body) => {
        const text = sanitizeText(body.text, 220);
        if (!text) return sendJSON(res, 400, { error: "Escribe un comentario." });
        const db = loadDB();
        const v = db.videos.find((x) => x.id === commentMatch[1]);
        if (!v) return sendJSON(res, 404, { error: "Video no encontrado." });
        const comment = {
          id: "c-" + crypto.randomBytes(4).toString("hex"),
          author: sanitizeText(body.author || "Zorro", 28),
          handle: sanitizeHandle(body.handle),
          color: /^#[0-9a-fA-F]{6}$/.test(body.color || "") ? body.color : "#FF6B2B",
          text,
          createdAt: Date.now()
        };
        v.comments = v.comments || [];
        v.comments.unshift(comment);
        saveDB(db);
        sendJSON(res, 201, { comment, total: v.comments.length });
      })
      .catch(() => sendJSON(res, 400, { error: "Datos inválidos." }));
  }

  return sendJSON(res, 404, { error: "Ruta API no encontrada." });
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = decodeURIComponent(urlObj.pathname);

  if (pathname.startsWith("/api/")) {
    return handleAPI(req, res, urlObj);
  }

  if (pathname.startsWith("/uploads/")) {
    const safeName = path.basename(pathname);
    return serveVideoWithRange(req, res, path.join(UPLOADS_DIR, safeName));
  }

  const target = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const resolved = path.resolve(PUBLIC_DIR, target);
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Acceso denegado");
  }
  serveStaticFile(res, resolved);
});

server.listen(PORT, HOST, () => {
  console.log(`Fox City activo en http://localhost:${PORT}`);
});
