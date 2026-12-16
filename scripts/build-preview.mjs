/**
 * Build a noindex preview of the Swedish and English pages.
 * Writes artifacts outside the repo. Does not deploy.
 */
import { gzipSync } from "node:zlib";
import { createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { spawn } from "node:child_process";

const root = join(import.meta.dirname, "..");
const out = process.env.PREVIEW_DIR || "/tmp/convspark-preview";
const artifacts = "/opt/cursor/artifacts";

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function rewrite(html) {
  let text = html.replace(
    /<meta name="robots" content="[^"]*">/,
    '<meta name="robots" content="noindex,nofollow">'
  );
  text = text.replace(/<script async src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*><\/script>\n?/g, "");
  text = text.replace(/<aside class="ad-slot[\s\S]*?<\/aside>\n?/g, "");
  text = text.replace(/<li><a [^>]*data-lang="(?!sv"|en")[^>]*>[\s\S]*?<\/a><\/li>/g, "");
  text = text.replaceAll('<a href="https://convspark.com/', '<a href="/');
  text = text.replace(/<li><a href="(?!sv\/|en\/)[^"]*"[\s\S]*?<\/a><\/li>/g, (chunk) => {
    if (chunk.includes('class="lang-list"') || chunk.includes("data-lang=")) return chunk;
    if (!chunk.includes("assets/flags/")) return chunk;
    return "";
  });
  return text;
}

function copyFile(from, to) {
  mkdirSync(dirname(to), { recursive: true });
  let data = readFileSync(from);
  if (from.endsWith(".html")) data = Buffer.from(rewrite(data.toString("utf8")));
  writeFileSync(to, data);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
mkdirSync(artifacts, { recursive: true });

const keep = ["index.html", "404.html", "manifest.webmanifest"];
for (const name of keep) {
  if (existsSync(join(root, name))) copyFile(join(root, name), join(out, name));
}
writeFileSync(join(out, "robots.txt"), "User-agent: *\nDisallow: /\n");

for (const lang of ["sv", "en"]) {
  for (const file of walk(join(root, lang))) copyFile(file, join(out, relative(root, file)));
}

const assetNames = ["style.css", "convert.js", "search.js", "consent.js", "config.js", "app.js", "suggest.js", "favicon.svg"];
for (const name of assetNames) copyFile(join(root, "assets", name), join(out, "assets", name));
for (const flag of ["sv.svg", "en.svg"]) copyFile(join(root, "assets", "flags", flag), join(out, "assets", "flags", flag));

const files = walk(out);
const zipPath = join(artifacts, process.env.PREVIEW_ZIP || "convspark-preview-static.zip");
await new Promise((resolve, reject) => {
  const zip = spawn("zip", ["-qr", zipPath, "."], { cwd: out });
  zip.on("exit", (code) => code === 0 ? resolve() : reject(new Error(`zip ${code}`)));
});

const types = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  svg: "image/svg+xml",
  json: "application/json; charset=utf-8",
  txt: "text/plain; charset=utf-8",
  webmanifest: "application/manifest+json"
};

const embedded = {};
for (const file of files) {
  const key = relative(out, file).split("\\").join("/");
  embedded[key] = gzipSync(readFileSync(file)).toString("base64");
}

const worker = `// Cloudflare Worker: convspark-preview
// Static Swedish/English preview. Every response is noindex.
const FILES = ${JSON.stringify(embedded)};

function gunzip(b64) {
  const raw = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
  return new Blob([raw]).stream().pipeThrough(new DecompressionStream("gzip"));
}

function contentType(path) {
  const ext = path.includes(".") ? path.split(".").pop() : "";
  return ${JSON.stringify(types)}[ext] || "application/octet-stream";
}

function resolve(pathname) {
  let path = decodeURIComponent(pathname.split("?")[0]);
  if (path.startsWith("/")) path = path.slice(1);
  if (path === "" || path.endsWith("/")) path += "index.html";
  return path;
}

export default {
  async fetch(request) {
    const headers = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };
    const path = resolve(new URL(request.url).pathname);
    const body = FILES[path];
    if (!body) {
      headers["Content-Type"] = "text/html; charset=utf-8";
      if (FILES["404.html"]) return new Response(gunzip(FILES["404.html"]), { status: 404, headers });
      return new Response("Not found", { status: 404, headers });
    }
    headers["Content-Type"] = contentType(path);
    return new Response(gunzip(body), { status: 200, headers });
  }
};
`;

const workerPath = join(artifacts, process.env.PREVIEW_WORKER || "convspark-preview-worker.js");
writeFileSync(workerPath, worker);
const raw = Buffer.byteLength(worker);
const gz = gzipSync(worker).length;
console.log(JSON.stringify({
  files: files.length,
  zip: statSync(zipPath).size,
  workerBytes: raw,
  workerGzip: gz,
  over3mb: gz > 3 * 1024 * 1024 || raw > 3 * 1024 * 1024
}, null, 2));
