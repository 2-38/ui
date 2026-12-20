#!/usr/bin/env node
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const PORT = Number(process.env.PORT ?? 4173);
const HOST = process.env.HOST ?? "127.0.0.1";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

export const STRICT_CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "require-trusted-types-for 'script'",
].join("; ");

const ALLOWED_PREFIXES = ["/css/", "/preview/"];

function resolvePath(urlPath) {
  let path = urlPath.split("?")[0];
  if (path === "/" || path === "/preview" || path === "/preview/") {
    path = "/preview/index.html";
  }
  if (!ALLOWED_PREFIXES.some((prefix) => path.startsWith(prefix))) {
    return null;
  }
  const normalized = normalize(path).replace(/^(\.\.[/\\])+/, "");
  const full = resolve(root, `.${normalized}`);
  if (!full.startsWith(root)) {
    return null;
  }
  if (!existsSync(full) || !statSync(full).isFile()) {
    return null;
  }
  return full;
}

const server = createServer((req, res) => {
  const method = req.method ?? "GET";
  if (method !== "GET" && method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const fullPath = resolvePath(req.url ?? "/");
  if (!fullPath) {
    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Security-Policy": STRICT_CSP,
      "X-Content-Type-Options": "nosniff",
    });
    res.end("Not Found");
    return;
  }

  const ext = extname(fullPath);
  const contentType = MIME_TYPES[ext] ?? "application/octet-stream";
  const body = readFileSync(fullPath);

  res.writeHead(200, {
    "Content-Type": contentType,
    "Content-Security-Policy": STRICT_CSP,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "Cache-Control": "no-store",
  });
  if (method === "HEAD") {
    res.end();
  } else {
    res.end(body);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Strict-CSP preview server listening at http://${HOST}:${PORT}`);
});
