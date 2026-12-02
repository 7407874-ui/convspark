import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const root = join(import.meta.dirname, "..");
const port = 8765;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain",
  ".xml": "application/xml"
};

const server = createServer((req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${port}`);
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/convspark") pathname = "/";
  if (pathname.startsWith("/convspark/")) pathname = pathname.slice("/convspark".length);
  if (pathname.endsWith("/")) pathname += "index.html";
  const file = normalize(join(root, pathname));
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    res.end(readFileSync(join(root, "404.html")));
    return;
  }
  res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(port, "127.0.0.1", resolve));

const chrome = spawn("google-chrome", [
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--remote-debugging-port=9333",
  `--user-data-dir=/tmp/chrome-convspark-${process.pid}`,
  "about:blank"
], { stdio: "ignore" });

let version;
for (let i = 0; i < 40; i++) {
  try {
    version = await (await fetch("http://127.0.0.1:9333/json/version")).json();
    break;
  } catch {
    await delay(150);
  }
}
if (!version) throw new Error("Chrome did not open a debugging port");

const ws = new WebSocket(version.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve);
  ws.addEventListener("error", reject);
});
let nextId = 0;
const pending = new Map();
ws.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  }
});
function send(method, params = {}, sessionId) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
}

const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
await send("Page.enable", {}, sessionId);
await send("Runtime.enable", {}, sessionId);

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true
  }, sessionId);
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
async function go(url) {
  await send("Page.navigate", { url }, sessionId);
  for (let i = 0; i < 50; i++) {
    const ready = await evaluate("document.readyState");
    const booted = await evaluate("!!document.querySelector('main')");
    if (ready === "complete" && booted) return;
    await delay(100);
  }
  throw new Error(`Timed out loading ${url}`);
}
async function setSize(width, height) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 700
  }, sessionId);
}
function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const failures = [];
async function check(name, fn) {
  try {
    await fn();
    console.log(`ok ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.error(`fail ${name}: ${error.message}`);
  }
}

await check("mobile converter", async () => {
  await setSize(375, 812);
  await go(`http://127.0.0.1:${port}/en/cm-to-inches/`);
  await evaluate("document.getElementById('result').textContent.length > 0");
  const scroll = await evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1");
  assert(scroll === true, "horizontal scroll at 375px");
  const consent = await evaluate("document.getElementById('consent') && document.getElementById('consent').hidden === false");
  assert(consent === true, "consent banner missing");
  const result = await evaluate(`
    const input = document.getElementById("amount");
    input.value = "2.54";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    document.getElementById("result").textContent
  `);
  assert(result.includes("1") && /inch/i.test(result), `unexpected result ${result}`);
  const swapped = await evaluate(`
    document.getElementById("swap").click();
    document.getElementById("from").value + "|" + document.getElementById("result").textContent
  `);
  assert(swapped.startsWith("in|") && swapped.includes("2.54"), `swap failed ${swapped}`);
  const search = await evaluate(`(() => {
    const field = document.getElementById("q");
    field.value = "pound";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    return new Promise((resolve) => setTimeout(() => {
      resolve(document.querySelectorAll("#search-results a").length);
    }, 400));
  })()`);
  assert(search > 0, "search returned nothing");
  const languages = await evaluate(`
    document.querySelector("[data-lang-button]").click();
    document.querySelectorAll("#lang-menu a").length
  `);
  assert(languages === 2, `language menu has ${languages} links`);
  const accepted = await evaluate(`
    document.getElementById("consent-accept").click();
    localStorage.getItem("convspark.consent")
  `);
  assert(accepted.includes('"ads":true'), accepted);
});

await check("Swedish comma conversion", async () => {
  await setSize(375, 812);
  await go(`http://127.0.0.1:${port}/sv/cm-till-tum/`);
  const result = await evaluate(`(() => {
    const field = document.getElementById("amount");
    field.value = "2,54";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    return document.getElementById("result").textContent;
  })()`);
  assert(/1/.test(result) && /tum/i.test(result), result);
});

await check("search under subdirectory and domain root", async () => {
  const cases = [
    { lang: "sv", query: "cm till tum", expect: "cm-till-tum/" },
    { lang: "sv", query: "cm tum", expect: "cm-till-tum/" },
    { lang: "sv", query: "tum", expect: "tum" },
    { lang: "sv", query: "kg pund", expect: "kg-till-pund/" },
    { lang: "sv", query: "celsius", expect: "celsius" },
    { lang: "en", query: "cm to inches", expect: "cm-to-inches/" },
    { lang: "en", query: "celsius", expect: "celsius" }
  ];
  for (const base of ["", "/convspark"]) {
    for (const width of [375, 1280]) {
      await setSize(width, width === 375 ? 812 : 800);
      for (const item of cases) {
        await go(`http://127.0.0.1:${port}${base}/${item.lang}/`);
        const found = await evaluate(`(() => new Promise((resolve) => {
          const field = document.getElementById("q");
          field.value = ${JSON.stringify("QUERY")};
          field.dispatchEvent(new Event("input", { bubbles: true }));
          setTimeout(() => {
            const link = document.querySelector("#search-results a");
            const empty = document.querySelector(".search-empty");
            resolve({
              href: link ? link.getAttribute("href") : "",
              empty: empty ? empty.textContent : "",
              scroll: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1
            });
          }, 350);
        }))()`.replace("QUERY", item.query));
        assert(found.scroll === true, `horizontal scroll ${base} ${width} ${item.query}`);
        assert(found.href.includes(item.expect), `${base} ${width} ${item.lang} "${item.query}" -> ${found.href} empty=${found.empty}`);
      }
    }
  }
  await setSize(375, 812);
  await go(`http://127.0.0.1:${port}/convspark/sv/`);
  await evaluate(`(() => new Promise((resolve) => {
    const field = document.getElementById("q");
    field.focus();
    field.value = "cm till tum";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    setTimeout(() => {
      field.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      field.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      resolve(true);
    }, 350);
  }))()`);
  await delay(250);
  const entered = await evaluate("location.pathname");
  assert(entered.includes("/convspark/sv/cm-till-tum"), entered);
  await go(`http://127.0.0.1:${port}/sv/`);
  await evaluate(`(() => new Promise((resolve) => {
    const field = document.getElementById("q");
    field.value = "kg pund";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    setTimeout(() => {
      document.querySelector("#search-results a").click();
      resolve(true);
    }, 350);
  }))()`);
  await delay(250);
  const clicked = await evaluate("location.pathname");
  assert(clicked.endsWith("/sv/kg-till-pund/") || clicked.endsWith("/sv/kg-till-pund/index.html"), clicked);
  await go(`http://127.0.0.1:${port}/convspark/en/`);
  const empty = await evaluate(`(() => new Promise((resolve) => {
    const field = document.getElementById("q");
    field.value = "zzzz-no-unit";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    setTimeout(() => resolve((document.querySelector(".search-empty") || {}).textContent || ""), 350);
  }))()`);
  assert(empty === "No matches.", empty);
  await go(`http://127.0.0.1:${port}/sv/cm-till-tum/`);
  const swedishEmpty = await evaluate(`(() => new Promise((resolve) => {
    const field = document.getElementById("q");
    field.value = "zzzz-ingen-enhet";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    setTimeout(() => resolve((document.querySelector(".search-empty") || {}).textContent || ""), 350);
  }))()`);
  assert(swedishEmpty === "Inga träffar.", swedishEmpty);
});

await check("desktop pages", async () => {
  await setSize(1280, 800);
  for (const path of ["/en/", "/en/cm-to-inches/", "/sv/", "/sv/cm-till-tum/", "/sv/langd/"]) {
    await go(`http://127.0.0.1:${port}${path}`);
    const info = await evaluate(`({
      scroll: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
      heading: (document.querySelector("h1") || {}).textContent || ""
    })`);
    assert(info.scroll === true, `horizontal scroll on ${path}`);
    if (path.startsWith("/sv/")) assert(/enhet|längd|centimeter/i.test(info.heading), `Swedish heading missing on ${path}: ${info.heading}`);
  }
});

await check("root routes to English", async () => {
  await go(`http://127.0.0.1:${port}/`);
  await delay(300);
  const href = await evaluate("location.pathname");
  assert(href === "/en/" || href === "/en/index.html", href);
});

await check("Swedish browser sees the language suggestion", async () => {
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source: "Object.defineProperty(navigator,'language',{get:()=>'sv-SE'});Object.defineProperty(navigator,'languages',{get:()=>['sv-SE','sv']});"
  }, sessionId);
  await go(`http://127.0.0.1:${port}/en/kg-to-pounds/`);
  const text = await evaluate("document.getElementById('suggest-text').textContent");
  const visible = await evaluate("document.getElementById('suggest').hidden === false");
  assert(visible === true && text.includes("Sverige"), text || "banner hidden");
});

await check("missing page uses 404", async () => {
  await go(`http://127.0.0.1:${port}/en/missing-page/`);
  const title = await evaluate("document.querySelector('h1') && document.querySelector('h1').textContent");
  assert(title === "Page not found", title);
});

chrome.kill("SIGKILL");
server.close();
ws.close();
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("browser checks passed");
