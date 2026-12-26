const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const DB_FILE = path.join(ROOT, "database.json");
const SESSIONS_FILE = path.join(ROOT, "sessions.json");
const UPLOADS_DIR = path.join(ROOT, "uploads");

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function readJson(file, fallback) {
  try {
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify(fallback, null, 2), "utf8");
      return fallback;
    }
    const raw = fs.readFileSync(file, "utf8");
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmp, file);
}

function loadUsers() {
  const data = readJson(DB_FILE, []);
  return Array.isArray(data) ? data : [];
}

function saveUsers(users) {
  writeJson(DB_FILE, users);
}

function loadSessions() {
  const data = readJson(SESSIONS_FILE, {});
  return data && typeof data === "object" ? data : {};
}

function saveSessions(sessions) {
  writeJson(SESSIONS_FILE, sessions);
}

function getMimeType(filePath) {
  switch (path.extname(filePath).toLowerCase()) {
    case ".html": return "text/html; charset=utf-8";
    case ".css": return "text/css; charset=utf-8";
    case ".js": return "application/javascript; charset=utf-8";
    case ".json": return "application/json; charset=utf-8";
    case ".svg": return "image/svg+xml";
    case ".png": return "image/png";
    case ".jpg":
    case ".jpeg": return "image/jpeg";
    case ".webp": return "image/webp";
    default: return "application/octet-stream";
  }
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization"
  });
  res.end(body);
}

function readBody(req, maxBytes = 4 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function sanitizePublicUser(user) {
  const share = user.share || { name: true, insta: true, email: false };
  return {
    id: user.id,
    name: share.name ? (user.name || "") : "",
    insta: share.insta ? (user.insta || "") : "",
    email: share.email ? (user.email || "") : "",
    avatar: user.avatar || "",
    department: user.department || "",
    bio: user.bio || "",
    campus: user.campus || "Pulchowk Campus",
    picks: user.picks || {},
    updatedAt: user.updatedAt || ""
  };
}

function getAuthUser(req) {
  const auth = req.headers["authorization"] || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return null;
  const sessions = loadSessions();
  const userId = sessions[token];
  if (!userId) return null;
  const users = loadUsers();
  const user = users.find((u) => u.id === userId);
  return user ? { user, token, users, sessions } : null;
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = reqUrl.pathname;

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization"
    });
    res.end();
    return;
  }

  try {
    // 1. Enter / Sign in or Register
    if (pathname === "/api/enter" && req.method === "POST") {
      const body = await readBody(req);
      const email = String(body.email || "").trim().toLowerCase();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { error: "Please enter a valid Gmail address." });
      }

      const name = String(body.name || "").trim().slice(0, 60);
      const insta = String(body.insta || "").trim().replace(/^@+/, "").slice(0, 31);

      const users = loadUsers();
      let user = users.find((u) => (u.email || "").toLowerCase() === email);
      const now = new Date().toISOString();
      let isExisting = false;

      if (user) {
        isExisting = true;
        if (name) user.name = name;
        if (insta) user.insta = insta;
        user.updatedAt = now;
      } else {
        user = {
          id: "pc-" + crypto.randomBytes(5).toString("hex"),
          email,
          name,
          insta,
          avatar: "",
          department: "",
          bio: "",
          campus: "Pulchowk Campus",
          share: { name: true, insta: Boolean(insta), email: false },
          picks: {},
          updatedAt: now
        };
        users.push(user);
      }

      saveUsers(users);
      const token = crypto.randomBytes(24).toString("hex");
      const sessions = loadSessions();
      sessions[token] = user.id;
      saveSessions(sessions);

      return sendJson(res, 200, { token, me: user, isExisting });
    }

    // 2. Get current user
    if (pathname === "/api/me" && req.method === "GET") {
      const ctx = getAuthUser(req);
      if (!ctx) return sendJson(res, 401, { error: "Please sign in again." });
      return sendJson(res, 200, { me: ctx.user });
    }

    // 3. Get all other people (respecting share settings)
    if (pathname === "/api/people" && req.method === "GET") {
      const ctx = getAuthUser(req);
      if (!ctx) return sendJson(res, 401, { error: "Please sign in again." });
      const people = ctx.users
        .filter((u) => u.id !== ctx.user.id)
        .map(sanitizePublicUser);
      return sendJson(res, 200, { people });
    }

    // 4. Search profiles by Gmail, Name, or Instagram username
    if (pathname === "/api/search" && req.method === "GET") {
      const ctx = getAuthUser(req);
      if (!ctx) return sendJson(res, 401, { error: "Please sign in again." });
      const q = (reqUrl.searchParams.get("q") || "").trim().toLowerCase().replace(/^@+/, "");
      const results = ctx.users
        .filter((u) => u.id !== ctx.user.id)
        .filter((u) => {
          if (!q) return true;
          const share = u.share || { name: true, insta: true, email: false };
          const matchName = share.name && (u.name || "").toLowerCase().includes(q);
          const matchInsta = share.insta && (u.insta || "").toLowerCase().includes(q);
          const matchEmail = (u.email || "").toLowerCase().includes(q) && (share.email || q === (u.email || "").toLowerCase());
          return matchName || matchInsta || matchEmail;
        })
        .map(sanitizePublicUser);
      return sendJson(res, 200, { people: results });
    }

    // 5. Update interest picks
    if (pathname === "/api/picks" && req.method === "POST") {
      const ctx = getAuthUser(req);
      if (!ctx) return sendJson(res, 401, { error: "Please sign in again." });
      const body = await readBody(req);
      const key = String(body.key || "").trim();
      const items = Array.isArray(body.items) ? body.items.map((x) => String(x).trim()).filter(Boolean) : [];
      if (!key) return sendJson(res, 400, { error: "Missing interest key." });

      ctx.user.picks = { ...(ctx.user.picks || {}), [key]: items };
      ctx.user.updatedAt = new Date().toISOString();
      saveUsers(ctx.users);
      return sendJson(res, 200, { me: ctx.user });
    }

    // 6. Update profile & share preferences
    if (pathname === "/api/profile" && req.method === "POST") {
      const ctx = getAuthUser(req);
      if (!ctx) return sendJson(res, 401, { error: "Please sign in again." });
      const body = await readBody(req);

      if (body.name !== undefined) ctx.user.name = String(body.name).trim().slice(0, 60);
      if (body.insta !== undefined) ctx.user.insta = String(body.insta).trim().replace(/^@+/, "").slice(0, 31);
      if (body.department !== undefined) ctx.user.department = String(body.department).trim().slice(0, 50);
      if (body.bio !== undefined) ctx.user.bio = String(body.bio).trim().slice(0, 220);
      if (body.share && typeof body.share === "object") {
        ctx.user.share = {
          name: Boolean(body.share.name),
          insta: Boolean(body.share.insta),
          email: Boolean(body.share.email)
        };
      }
      ctx.user.updatedAt = new Date().toISOString();
      saveUsers(ctx.users);
      return sendJson(res, 200, { me: ctx.user });
    }

    // 7. Upload profile picture (base64 dataUrl)
    if (pathname === "/api/avatar" && req.method === "POST") {
      const ctx = getAuthUser(req);
      if (!ctx) return sendJson(res, 401, { error: "Please sign in again." });
      const body = await readBody(req, 3 * 1024 * 1024);
      const dataUrl = String(body.dataUrl || "");
      const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i);
      if (!match) {
        return sendJson(res, 400, { error: "Please upload a valid PNG, JPG, or WebP image." });
      }
      const ext = match[1].toLowerCase() === "jpeg" ? "jpg" : match[1].toLowerCase();
      const buffer = Buffer.from(match[2], "base64");
      if (buffer.length > 2 * 1024 * 1024) {
        return sendJson(res, 400, { error: "Image must be under 2 MB." });
      }
      const fileName = `${ctx.user.id}-${Date.now()}.${ext}`;
      fs.writeFileSync(path.join(UPLOADS_DIR, fileName), buffer);
      ctx.user.avatar = `/uploads/${fileName}`;
      ctx.user.updatedAt = new Date().toISOString();
      saveUsers(ctx.users);
      return sendJson(res, 200, { me: ctx.user });
    }

    // 8. Logout
    if (pathname === "/api/logout" && req.method === "POST") {
      const ctx = getAuthUser(req);
      if (ctx) {
        delete ctx.sessions[ctx.token];
        saveSessions(ctx.sessions);
      }
      return sendJson(res, 200, { ok: true });
    }

    // 9. Delete account
    if (pathname === "/api/account" && req.method === "DELETE") {
      const ctx = getAuthUser(req);
      if (!ctx) return sendJson(res, 401, { error: "Please sign in again." });
      const remaining = ctx.users.filter((u) => u.id !== ctx.user.id);
      saveUsers(remaining);
      delete ctx.sessions[ctx.token];
      saveSessions(ctx.sessions);
      return sendJson(res, 200, { ok: true });
    }

    // Static file serving (including /uploads/*)
    const safePath = path.normalize(pathname === "/" ? "/index.html" : pathname).replace(/^(\.\.[/\\])+/, "");
    const targetFile = path.join(ROOT, safePath);
    if (targetFile.startsWith(ROOT) && fs.existsSync(targetFile) && fs.statSync(targetFile).isFile()) {
      res.writeHead(200, { "Content-Type": getMimeType(targetFile) });
      fs.createReadStream(targetFile).pipe(res);
      return;
    }

    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found");
  } catch (err) {
    sendJson(res, 500, { error: err.message || "Server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Pulchowk Connect (Node.js) running at http://localhost:${PORT}`);
});
