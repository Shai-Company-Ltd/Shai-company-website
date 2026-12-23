import fs from "node:fs";
import path from "node:path";
import type { Connect, Plugin } from "vite";

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

const LEGAL: Record<string, string> = {
  "/privacy": "legal/privacy/index.html",
  "/cgu": "legal/cgu/index.html",
  "/notianote/privacy": "legal/notianote/privacy/index.html",
  "/notianote/cgu": "legal/notianote/cgu/index.html",
  "/left-to-live/privacy": "legal/left-to-live/privacy/index.html",
  "/left-to-live/cgu": "legal/left-to-live/cgu/index.html",
  "/love-map/privacy": "legal/love-map/privacy/index.html",
  "/love-map/cgu": "legal/love-map/cgu/index.html",
  "/fuel-tracker/privacy": "legal/fuel-tracker/privacy/index.html",
  "/fuel-tracker/cgu": "legal/fuel-tracker/cgu/index.html",
  "/1jour1fait/confidentialite": "legal/1jour1fait/confidentialite.html",
  "/1jour1fait/privacy": "legal/1jour1fait/privacy.html",
};

/**
 * Sert les pages légales déjà présentes dans le dépôt, sans les modifier,
 * pour que les liens du pied de page fonctionnent en local.
 * Les assets /maintenance/* sont lus tels quels (CSS, images, polices).
 */
export function legalPagesPlugin(repoRoot: string): Plugin {
  const handler: Connect.NextHandleFunction = (req, res, next) => {
    const raw = req.url?.split("?")[0] ?? "";
    let decoded = raw;
    try {
      decoded = decodeURIComponent(raw);
    } catch {
      next();
      return;
    }
    if (decoded.includes("\0") || decoded.includes("..")) {
      next();
      return;
    }

    let file: string | null = null;
    if (decoded === "/maintenance" || decoded.startsWith("/maintenance/")) {
      file = path.join(repoRoot, decoded);
    } else {
      const route = decoded.replace(/\/$/, "") || "/";
      const rel = LEGAL[route];
      if (rel) file = path.join(repoRoot, rel);
    }
    if (!file) {
      next();
      return;
    }

    const resolved = path.resolve(file);
    if (!resolved.startsWith(path.resolve(repoRoot) + path.sep)) {
      next();
      return;
    }
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
      next();
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    res.statusCode = 200;
    res.setHeader("Content-Type", MIME[ext] ?? "application/octet-stream");
    fs.createReadStream(resolved).pipe(res);
  };

  return {
    name: "shai-legal-pages",
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}
