import { createServer } from "node:http";
import { appendFile, mkdir, readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const port = process.env.PORT ?? 3000;
const donationsFile = join(root, ".data", "dons.jsonl");
const feedbackFile = join(root, ".data", "feedbacks.jsonl");
const feedbackCategories = new Set(["idee", "bug", "autre"]);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

// Lit le corps JSON d'une requête (limité à 10 Ko) ; répond et renvoie null en cas d'erreur.
async function readJsonBody(req, res) {
  let raw = "";
  let tooLarge = false;
  for await (const chunk of req) {
    if (tooLarge) continue;
    raw += chunk;
    if (raw.length > 10_000) {
      raw = "";
      tooLarge = true;
    }
  }
  if (tooLarge) {
    sendJson(res, 413, { ok: false, error: "Message trop long." });
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch {
    sendJson(res, 400, { ok: false, error: "Données invalides." });
    return null;
  }
}

async function appendEntry(file, entry) {
  await mkdir(join(root, ".data"), { recursive: true });
  await appendFile(file, JSON.stringify(entry) + "\n");
}

// Enregistre un don (montant, nom, message) dans .data/dons.jsonl, une ligne JSON par don.
async function saveDonation(req, res) {
  const body = await readJsonBody(req, res);
  if (body === null) return;
  const valid = typeof body === "object" && !Array.isArray(body)
    && Number.isFinite(Number(body.amount)) && Number(body.amount) >= 1 && Number(body.amount) <= 100000
    && (body.name === undefined || typeof body.name === "string")
    && (body.message === undefined || typeof body.message === "string");
  if (!valid) return sendJson(res, 400, { ok: false, error: "Données invalides." });

  const amount = Number(body.amount);
  const donation = {
    date: new Date().toISOString(),
    amount: Math.round(amount * 100) / 100,
    name: typeof body.name === "string" ? body.name.trim().slice(0, 60) : "",
    message: typeof body.message === "string" ? body.message.trim().slice(0, 500) : "",
  };
  await appendEntry(donationsFile, donation);
  sendJson(res, 201, { ok: true });
}

// Enregistre un feedback (catégorie, nom, message) dans .data/feedbacks.jsonl.
async function saveFeedback(req, res) {
  const body = await readJsonBody(req, res);
  if (body === null) return;
  const valid = typeof body === "object" && !Array.isArray(body)
    && (body.category === undefined || feedbackCategories.has(body.category))
    && (body.name === undefined || typeof body.name === "string")
    && typeof body.message === "string" && body.message.trim() !== "";
  if (!valid) return sendJson(res, 400, { ok: false, error: "Données invalides." });

  const entry = {
    date: new Date().toISOString(),
    category: feedbackCategories.has(body.category) ? body.category : "autre",
    name: typeof body.name === "string" ? body.name.trim().slice(0, 60) : "",
    message: body.message.trim().slice(0, 1000),
  };
  await appendEntry(feedbackFile, entry);
  sendJson(res, 201, { ok: true });
}

createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, "http://localhost");

    if (req.method === "POST" && (pathname === "/api/dons" || pathname === "/api/feedbacks")) {
      try {
        if (pathname === "/api/dons") await saveDonation(req, res);
        else await saveFeedback(req, res);
      } catch {
        if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ ok: false, error: "Erreur serveur." }));
      }
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD, POST", "Content-Type": "text/plain; charset=utf-8" });
      res.end("Méthode non autorisée");
      return;
    }

    let path = normalize(decodeURIComponent(pathname));
    // Never serve hidden files/folders such as .data (private donation messages).
    if (path.split(/[\\/]/).some((part) => part.startsWith("."))) {
      res.writeHead(403).end();
      return;
    }
    if (path.endsWith(sep) || path.endsWith("/")) path = join(path, "index.html");
    let file = resolve(root, "." + path);
    if (!file.startsWith(root + sep)) {
      res.writeHead(403).end();
      return;
    }
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
    res.end(await readFile(file));
  } catch {
    if (res.headersSent) return res.end();
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Introuvable");
  }
}).listen(port, "0.0.0.0", () => {
  console.log(`http://localhost:${port}`);
});
