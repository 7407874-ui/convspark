import { ACTIVE_LANGS } from "../src/meta.mjs";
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
  "--host-resolver-rules=MAP convspark.com 127.0.0.1, MAP www.convspark.com 127.0.0.1",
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
const requestedUrls = [];
ws.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.method === "Network.requestWillBeSent" && message.params?.request?.url) {
    requestedUrls.push(message.params.request.url);
  }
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
await send("Network.enable", {}, sessionId);

async function evaluate(expression) {
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const result = await send("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise: true
      }, sessionId);
      if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
      return result.result.value;
    } catch (error) {
      const message = String(error.message || error);
      if (!message.includes("Inspected target navigated") || attempt === 5) throw error;
      await delay(150);
    }
  }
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
  assert(languages === ACTIVE_LANGS.length, `language menu has ${languages} links`);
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

function themeProbe(expression) {
  return evaluate(`(() => {
    const lum = (color) => {
      const parts = (color.match(/[\\d.]+/g) || []).slice(0, 3).map(Number);
      const lin = parts.map((v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
    };
    const ratio = (fg, bg) => {
      const a = lum(fg);
      const b = lum(bg);
      return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    };
    const style = (sel) => getComputedStyle(document.querySelector(sel));
    const body = style("body");
    const card = document.querySelector(".card");
    const cardStyle = card ? getComputedStyle(card) : null;
    const cardText = card ? getComputedStyle(card.querySelector("span") || card) : null;
    const input = style("#q");
    const consent = style("#consent");
    const ad = style(".ad-slot");
    ${expression}
  })()`);
}

await check("theme auto, light and dark", async () => {
  for (const width of [375, 1280]) {
    await setSize(width, width === 375 ? 812 : 800);
    for (const base of ["", "/convspark"]) {
      await evaluate("localStorage.removeItem('convspark.theme')");
      await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "dark" }] }, sessionId);
      await go(`http://127.0.0.1:${port}${base}/sv/`);
      const autoDark = await themeProbe(`return {
        mode: document.documentElement.getAttribute("data-theme"),
        scheme: getComputedStyle(document.documentElement).colorScheme,
        theme: document.getElementById("theme-color").content,
        bg: lum(body.backgroundColor),
        text: ratio(body.color, body.backgroundColor),
        card: cardStyle ? ratio(cardStyle.color, cardStyle.backgroundColor) : 0,
        cardMuted: cardText ? ratio(cardText.color, cardStyle.backgroundColor) : 0,
        field: ratio(input.color, input.backgroundColor),
        consent: ratio(consent.color, consent.backgroundColor),
        ad: ratio(ad.color, ad.backgroundColor),
        label: document.getElementById("theme-button").getAttribute("aria-label")
      };`);
      assert(autoDark.mode === "auto", `${base} ${width} mode ${autoDark.mode}`);
      assert(autoDark.scheme === "dark", `${base} ${width} scheme ${autoDark.scheme}`);
      assert(autoDark.theme === "#141311", autoDark.theme);
      assert(autoDark.bg < 0.2, `expected dark background ${autoDark.bg}`);
      for (const key of ["text", "card", "cardMuted", "field", "consent", "ad"]) {
        assert(autoDark[key] >= 4.5, `${base} ${width} ${key} contrast ${autoDark[key]}`);
      }
      assert(autoDark.label.includes("Färgläge") && autoDark.label.includes("Auto"), autoDark.label);
      await evaluate(`document.querySelector('[data-theme-choice="light"]').click()`);
      const forcedLight = await themeProbe(`return {
        mode: document.documentElement.getAttribute("data-theme"),
        scheme: getComputedStyle(document.documentElement).colorScheme,
        theme: document.getElementById("theme-color").content,
        bg: lum(body.backgroundColor),
        saved: localStorage.getItem("convspark.theme"),
        label: document.getElementById("theme-button").getAttribute("aria-label"),
        text: ratio(body.color, body.backgroundColor)
      };`);
      assert(forcedLight.mode === "light" && forcedLight.saved === "light", JSON.stringify(forcedLight));
      assert(forcedLight.scheme === "light" && forcedLight.theme === "#f3efe6", JSON.stringify(forcedLight));
      assert(forcedLight.bg > 0.8 && forcedLight.text >= 4.5, JSON.stringify(forcedLight));
      assert(forcedLight.label.includes("Ljust"), forcedLight.label);
      await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] }, sessionId);
      await evaluate(`document.querySelector('[data-theme-choice="dark"]').click()`);
      const forcedDark = await themeProbe(`return {
        mode: document.documentElement.getAttribute("data-theme"),
        scheme: getComputedStyle(document.documentElement).colorScheme,
        theme: document.getElementById("theme-color").content,
        bg: lum(body.backgroundColor),
        saved: localStorage.getItem("convspark.theme")
      };`);
      assert(forcedDark.mode === "dark" && forcedDark.saved === "dark", JSON.stringify(forcedDark));
      assert(forcedDark.scheme === "dark" && forcedDark.theme === "#141311", JSON.stringify(forcedDark));
      assert(forcedDark.bg < 0.2, JSON.stringify(forcedDark));
      await go(`http://127.0.0.1:${port}${base}/en/cm-to-inches/`);
      const kept = await evaluate(`({
        mode: document.documentElement.getAttribute("data-theme"),
        label: document.getElementById("theme-button").getAttribute("aria-label"),
        scheme: getComputedStyle(document.documentElement).colorScheme
      })`);
      assert(kept.mode === "dark" && kept.scheme === "dark", JSON.stringify(kept));
      assert(kept.label.includes("Color theme") && kept.label.includes("Dark"), kept.label);
      await evaluate(`document.querySelector('[data-theme-choice="auto"]').click()`);
      await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] }, sessionId);
      await delay(100);
      const backToLight = await evaluate(`({
        mode: document.documentElement.getAttribute("data-theme"),
        scheme: getComputedStyle(document.documentElement).colorScheme,
        theme: document.getElementById("theme-color").content
      })`);
      assert(backToLight.mode === "auto" && backToLight.scheme === "light" && backToLight.theme === "#f3efe6", JSON.stringify(backToLight));
    }
  }
  await evaluate("localStorage.removeItem('convspark.theme')");
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] }, sessionId);
});

await check("menus stay inside the viewport", async () => {
  for (const width of [320, 375, 430, 1280]) {
    await setSize(width, width < 500 ? 720 : 800);
    for (const base of ["", "/convspark"]) {
      for (const lang of ["sv", "en"]) {
        await go(`http://127.0.0.1:${port}${base}/${lang}/`);
        const theme = await evaluate(`(() => {
          document.getElementById("theme-button").click();
          const r = document.getElementById("theme-menu").getBoundingClientRect();
          const vw = document.documentElement.clientWidth;
          return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, vw, scroll: document.documentElement.scrollWidth <= vw + 1, text: document.getElementById("theme-menu").innerText };
        })()`);
        assert(theme.left >= -1 && theme.right <= theme.vw + 1 && theme.top >= -1, `theme ${base}/${lang} ${width}px ${JSON.stringify(theme)}`);
        assert(theme.scroll, `theme scroll ${base}/${lang} ${width}`);
        assert(theme.text.includes("Auto"), theme.text);
        assert(lang === "sv" ? theme.text.includes("Ljust") && theme.text.includes("Mörkt") : theme.text.includes("Light") && theme.text.includes("Dark"), theme.text);
        const language = await evaluate(`(() => {
          document.querySelector("[data-lang-button]").click();
          const r = document.getElementById("lang-menu").getBoundingClientRect();
          const vw = document.documentElement.clientWidth;
          return { left: r.left, right: r.right, vw, scroll: document.documentElement.scrollWidth <= vw + 1 };
        })()`);
        assert(language.left >= -1 && language.right <= language.vw + 1, `lang menu ${base}/${lang} ${width} ${JSON.stringify(language)}`);
        assert(language.scroll, `lang scroll ${width}`);
        const query = lang === "sv" ? "tum" : "inch";
        const search = await evaluate(`(() => new Promise((resolve) => {
          const field = document.getElementById("q");
          field.value = ${JSON.stringify(query)};
          field.dispatchEvent(new Event("input", { bubbles: true }));
          setTimeout(() => {
            const el = document.getElementById("search-results");
            const r = el.getBoundingClientRect();
            const vw = document.documentElement.clientWidth;
            resolve({ left: r.left, right: r.right, vw, hidden: el.hidden, scroll: document.documentElement.scrollWidth <= vw + 1 });
          }, 300);
        }))()`);
        assert(search.hidden === false && search.left >= -1 && search.right <= search.vw + 1, `search ${base}/${lang} ${width} ${JSON.stringify(search)}`);
        assert(search.scroll, `search scroll ${width}`);
      }
    }
  }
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

await check("report link mailto", async () => {
  const pages = [
    { path: "/sv/", text: "Rapportera ett fel", subject: "Felanmälan convspark: ", prompt: "Beskriv felet här. Vad hände, och vad förväntade du dig?", lang: "sv" },
    { path: "/sv/langd/", text: "Rapportera ett fel", subject: "Felanmälan convspark: ", prompt: "Beskriv felet här. Vad hände, och vad förväntade du dig?", lang: "sv" },
    { path: "/sv/cm-till-tum/", text: "Rapportera ett fel", subject: "Felanmälan convspark: ", prompt: "Beskriv felet här. Vad hände, och vad förväntade du dig?", lang: "sv" },
    { path: "/en/", text: "Report a problem", subject: "Problem report convspark: ", prompt: "Please describe the problem. What happened, and what did you expect?", lang: "en" },
    { path: "/en/length/", text: "Report a problem", subject: "Problem report convspark: ", prompt: "Please describe the problem. What happened, and what did you expect?", lang: "en" },
    { path: "/en/cm-to-inches/", text: "Report a problem", subject: "Problem report convspark: ", prompt: "Please describe the problem. What happened, and what did you expect?", lang: "en" }
  ];
  for (const width of [375, 1280]) {
    await setSize(width, width === 375 ? 812 : 800);
    for (const page of pages) {
      await go(`http://127.0.0.1:${port}${page.path}`);
      const info = await evaluate(`(() => {
        const link = document.querySelector("footer #report-problem");
        const href = link ? link.href : "";
        const parsed = href ? new URL(href) : null;
        const params = parsed ? new URLSearchParams(parsed.search) : new URLSearchParams();
        const vw = document.documentElement.clientWidth;
        return {
          text: link ? link.textContent.trim() : "",
          email: parsed ? parsed.pathname : "",
          subject: params.get("subject") || "",
          body: params.get("body") || "",
          raw: link ? link.getAttribute("href") : "",
          title: document.title,
          here: location.href,
          lang: document.documentElement.dataset.lang || "",
          ua: navigator.userAgent,
          scroll: document.documentElement.scrollWidth <= vw + 1
        };
      })()`);
      assert(info.text === page.text, `${page.path} ${width} text ${info.text}`);
      assert(info.email === "error@convspark.com", info.email);
      assert(info.subject === page.subject + info.title, info.subject);
      assert(info.body.startsWith(page.prompt), info.body.slice(0, 80));
      assert(info.body.includes("URL: " + info.here), "missing url");
      assert(info.body.includes("Lang: " + page.lang), info.body);
      assert(info.body.includes("User-Agent: " + info.ua), "missing ua");
      assert(info.scroll, `scroll ${page.path} ${width}`);
      if (page.lang === "sv") assert(info.raw.includes(encodeURIComponent("Felanmälan")), info.raw.slice(0, 180));
    }
  }
});

await check("footer alignment and homepage spacing", async () => {
  const pages = ["/en/", "/sv/", "/en/length/", "/sv/langd/", "/en/cm-to-inches/", "/sv/cm-till-tum/"];
  for (const width of [320, 375, 768, 1280]) {
    await setSize(width, width < 500 ? 720 : 900);
    for (const path of pages) {
      await go(`http://127.0.0.1:${port}${path}`);
      const info = await evaluate(`(() => {
        const nodes = [...document.querySelectorAll("footer nav a, footer nav button")];
        const boxes = nodes.map((el) => {
          const r = el.getBoundingClientRect();
          return { top: r.top, bottom: r.bottom, height: r.height };
        });
        const rows = [];
        for (const box of boxes) {
          const row = rows.find((item) => Math.abs(item.top - box.top) < 8);
          if (row) row.items.push(box);
          else rows.push({ top: box.top, items: [box] });
        }
        let aligned = true;
        for (const row of rows) {
          const top = row.items[0].top;
          const height = row.items[0].height;
          if (row.items.some((item) => Math.abs(item.top - top) > 1 || Math.abs(item.height - height) > 1)) aligned = false;
        }
        const cards = document.querySelector(".cards");
        const popular = document.querySelector(".home-popular h2");
        const pills = document.querySelector(".home-popular .pills");
        const footer = document.querySelector("footer");
        return {
          count: boxes.length,
          aligned,
          rows: rows.map((row) => row.items.length),
          categoryGap: cards && popular ? popular.getBoundingClientRect().top - cards.getBoundingClientRect().bottom : null,
          footerGap: pills && footer ? footer.getBoundingClientRect().top - pills.getBoundingClientRect().bottom : null,
          scroll: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1
        };
      })()`);
      assert(info.count === 5, `${path} ${width} footer items ${info.count}`);
      assert(info.aligned, `${path} ${width} misaligned ${JSON.stringify(info.rows)}`);
      assert(info.scroll, `${path} ${width} horizontal scroll`);
      if (info.categoryGap != null) assert(info.categoryGap >= 24 && info.categoryGap <= 48, `${path} category gap ${info.categoryGap}`);
      if (info.footerGap != null) assert(info.footerGap >= 24 && info.footerGap <= 64, `${path} footer gap ${info.footerGap}`);
    }
  }
});

await check("English flag is the US flag", async () => {
  for (const width of [375, 1280]) {
    await setSize(width, width === 375 ? 812 : 800);
    for (const path of ["/en/", "/sv/cm-till-tum/"]) {
      await go(`http://127.0.0.1:${port}${path}`);
      const info = await evaluate(`(async () => {
        const img = document.querySelector('img.flag[src*="flags/en.svg"]');
        const svg = await fetch(img.src).then((response) => response.text());
        const hreflang = document.querySelector('a[data-lang="en"]').getAttribute("hreflang");
        return { src: img.getAttribute("src"), svg, hreflang, scroll: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1 };
      })()`);
      assert(info.src.includes("flags/en.svg?v="), info.src);
      assert(info.hreflang === "en", info.hreflang);
      assert(!info.svg.includes("#012169") && !info.svg.includes("#C8102E"), "UK flag still served");
      assert(info.svg.includes("#3C3B6E") && info.svg.includes("#B22234"), "US flag missing");
      assert(info.scroll, `scroll ${path} ${width}`);
    }
  }
});

await check("root routes to English", async () => {
  await send("Page.navigate", { url: `http://127.0.0.1:${port}/` }, sessionId);
  let href = "";
  for (let i = 0; i < 40; i++) {
    await delay(100);
    try { href = await evaluate("location.pathname"); } catch { continue; }
    if (href === "/en/" || href === "/en/index.html") break;
  }
  assert(href === "/en/" || href === "/en/index.html", href);
});

await check("Arabic page is right to left", async () => {
  for (const width of [320, 375, 1280]) {
    await setSize(width, 900);
    await go(`http://127.0.0.1:${port}/ar/`);
    const info = await evaluate(`(() => {
      const root = document.documentElement;
      const hreflang = [...document.querySelectorAll('link[rel="alternate"]')].map((node) => node.getAttribute("hreflang"));
      const scroll = root.scrollWidth <= root.clientWidth + 1;
      const menu = [...document.querySelectorAll("#lang-menu a")].map((link) => link.dataset.lang);
      return { lang: root.lang, dir: root.dir, hreflang, scroll, title: document.title, menu };
    })()`);
    assert(info.lang === "ar" && info.dir === "rtl", `${info.lang} ${info.dir}`);
    assert(info.hreflang.includes("ar") && info.hreflang.includes("en-GB") && info.hreflang.includes("x-default"), info.hreflang.join(","));
    assert(info.scroll, `scroll ${width}`);
    assert(info.title.includes("محوّل"), info.title);
    assert(info.menu.slice(0, 7).join(",") === "en,en-GB,es,zh,sv,no,da", info.menu.slice(0, 7).join(","));
    const hits = await evaluate(`(() => {
      const field = document.getElementById("q");
      field.value = "cm إلى بوصة";
      field.dispatchEvent(new Event("input", { bubbles: true }));
      return new Promise((resolve) => setTimeout(() => {
        const link = document.querySelector("#search-results a");
        resolve(link ? link.getAttribute("href") : "");
      }, 400));
    })()`);
    assert(hits.includes("cm-ila-"), hits || "no arabic search hit");
  }
  for (const lang of ["ur", "fa", "pnb"]) {
    for (const width of [320, 430]) {
      await setSize(width, 900);
      await go(`http://127.0.0.1:${port}/${lang}/`);
      const info = await evaluate(`(() => {
        const root = document.documentElement;
        return { dir: root.dir, lang: root.lang, scroll: root.scrollWidth <= root.clientWidth + 1 };
      })()`);
      assert(info.dir === "rtl" && info.lang === lang, `${lang} ${info.dir} ${info.lang}`);
      assert(info.scroll, `scroll ${lang} ${width}`);
    }
  }
});

await check("Chinese page has no horizontal scroll", async () => {
  for (const width of [320, 1280]) {
    await setSize(width, 900);
    await go(`http://127.0.0.1:${port}/zh/`);
    const info = await evaluate(`(() => {
      const lang = document.documentElement.lang;
      const dir = document.documentElement.dir;
      const hreflang = [...document.querySelectorAll('link[rel="alternate"]')].map((node) => node.getAttribute("hreflang"));
      const scroll = document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1;
      return { lang, dir, hreflang, scroll, title: document.title };
    })()`);
    assert(info.lang === "zh-Hans", info.lang);
    assert(info.dir === "ltr", info.dir);
    assert(info.hreflang.includes("zh-Hans") && info.hreflang.includes("en-GB") && info.hreflang.includes("x-default"), info.hreflang.join(","));
    assert(info.scroll, `scroll ${width}`);
    assert(info.title.includes("单位") || info.title.includes("ConvSpark"), info.title);
  }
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

await check("analytics beacon waits for consent on the production host", async () => {
  const beacon = "https://static.cloudflareinsights.com/beacon.min.js";
  async function seen() {
    return requestedUrls.filter((url) => url.includes("cloudflareinsights.com"));
  }
  requestedUrls.length = 0;
  await go(`http://127.0.0.1:${port}/en/`);
  await evaluate("localStorage.clear()");
  requestedUrls.length = 0;
  await go(`http://127.0.0.1:${port}/en/`);
  await delay(400);
  assert((await seen()).length === 0, `beacon on localhost before consent ${(await seen()).join(" ")}`);
  await evaluate("document.getElementById('consent-accept').click()");
  await delay(400);
  assert((await seen()).length === 0, `beacon on localhost after consent ${(await seen()).join(" ")}`);

  requestedUrls.length = 0;
  await go(`http://convspark.com:${port}/en/`);
  await evaluate("localStorage.clear()");
  requestedUrls.length = 0;
  await go(`http://convspark.com:${port}/en/`);
  await delay(500);
  assert((await seen()).length === 0, `beacon before consent ${(await seen()).join(" ")}`);
  const necessary = await evaluate(`(() => {
    document.getElementById("consent-necessary").click();
    return document.querySelector("script[data-cf-beacon]") ? "loaded" : "absent";
  })()`);
  await delay(400);
  assert(necessary === "absent", necessary);
  assert((await seen()).length === 0, `beacon after necessary only ${(await seen()).join(" ")}`);
  await evaluate("localStorage.clear(); location.reload()");
  await delay(600);
  requestedUrls.length = 0;
  await go(`http://convspark.com:${port}/en/`);
  await delay(400);
  assert((await seen()).length === 0, `beacon before accept ${(await seen()).join(" ")}`);
  await evaluate("document.getElementById('consent-accept').click()");
  await delay(800);
  const hits = await seen();
  assert(hits.some((url) => url.startsWith(beacon)), hits.join(" ") || "no beacon request");
  const markup = await evaluate("document.querySelector('script[data-cf-beacon]') && document.querySelector('script[data-cf-beacon]').getAttribute('data-cf-beacon')");
  assert(markup && markup.includes("7c58ef6e6c9d43f58a180e02978b7d06"), markup || "missing beacon tag");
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
