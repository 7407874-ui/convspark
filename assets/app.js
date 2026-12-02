import { convert, describeConversion, formatNumber, tidy } from "./convert.js?v=0915f61494";
import { rankItems } from "./search.js?v=0915f61494";

const root = document.body.dataset.root || "";
const pageLang = document.documentElement.dataset.lang || "";
const locale = document.documentElement.lang || "en";
const LANGS = ["en","en-GB","de","fr","es","no","fi","pt","zh","hi","ru","sv","uk","hu","cs","it","sw","pl","et","lt","lv","da","ar","bn","id","ur","ja","pcm","mr","vi","te","ha","tr","pnb","tl","ta","fa","ko","th"];

function mapLang(tag) {
  if (!tag) return null;
  const value = String(tag).toLowerCase();
  if (value === "en-gb" || value.startsWith("en-gb")) return LANGS.includes("en-GB") ? "en-GB" : (LANGS.includes("en") ? "en" : null);
  let code = value.split("-")[0];
  if (value.startsWith("zh")) code = "zh";
  if (value === "nb" || value === "nn" || value.startsWith("no")) code = "no";
  return LANGS.includes(code) ? code : null;
}

function detectLang() {
  const list = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];
  for (const tag of list) {
    const mapped = mapLang(tag);
    if (mapped) return mapped;
  }
  return null;
}

function readJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch (error) {
    return null;
  }
}

function saveLangChoice(lang, pick) {
  localStorage.setItem("convspark.langChoice", JSON.stringify({ lang, pick }));
}

function placePopover(button, menu) {
  const margin = 8;
  const vw = document.documentElement.clientWidth;
  const width = Math.min(288, Math.max(0, vw - margin * 2));
  menu.style.position = "fixed";
  menu.style.right = "auto";
  menu.style.margin = "0";
  menu.style.width = width + "px";
  menu.style.maxWidth = width + "px";
  menu.hidden = false;
  const btn = button.getBoundingClientRect();
  const rect = menu.getBoundingClientRect();
  let left = btn.left;
  if (left + width > vw - margin) left = vw - margin - width;
  if (left < margin) left = margin;
  let top = btn.bottom + 6;
  if (top + rect.height > window.innerHeight - margin && btn.top > rect.height + margin) {
    top = btn.top - rect.height - 6;
  }
  if (top < margin) top = margin;
  menu.style.left = left + "px";
  menu.style.top = top + "px";
}

function watchPopover(button, menu) {
  const update = () => {
    if (!menu.hidden) placePopover(button, menu);
  };
  window.addEventListener("resize", update);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", update);
}

function initLangMenu() {
  const button = document.querySelector("[data-lang-button]");
  const menu = document.getElementById("lang-menu");
  if (!button || !menu) return;
  function close() {
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
  }
  function open() {
    const themeMenu = document.getElementById("theme-menu");
    if (themeMenu) themeMenu.hidden = true;
    const themeButton = document.getElementById("theme-button");
    if (themeButton) themeButton.setAttribute("aria-expanded", "false");
    placePopover(button, menu);
    button.setAttribute("aria-expanded", "true");
  }
  button.addEventListener("click", () => {
    if (menu.hidden) open();
    else close();
  });
  document.addEventListener("click", (event) => {
    if (!button.contains(event.target) && !menu.contains(event.target)) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
  menu.querySelectorAll("a[data-lang]").forEach((link) => {
    link.addEventListener("click", () => saveLangChoice(link.dataset.lang, "manual"));
  });
  watchPopover(button, menu);
}

function initSuggest() {
  const box = document.getElementById("suggest");
  if (!box || !window.CONVSPARK_SUGGEST) return;
  const choice = readJson("convspark.langChoice");
  if (choice && LANGS.includes(choice.lang)) return;
  const detected = detectLang();
  if (!detected || detected === "en" || detected === pageLang) return;
  const copy = window.CONVSPARK_SUGGEST[detected];
  if (!copy) return;
  const text = document.getElementById("suggest-text");
  const yes = document.getElementById("suggest-yes");
  const no = document.getElementById("suggest-no");
  text.textContent = copy.text;
  yes.textContent = copy.yes;
  no.textContent = copy.no;
  box.hidden = false;
  yes.addEventListener("click", () => {
    saveLangChoice(detected, "local");
    const link = document.querySelector(`a[data-lang="${detected}"]`);
    if (link) window.location.href = link.href;
  });
  no.addEventListener("click", () => {
    saveLangChoice("en", "en");
    const link = document.querySelector('a[data-lang="en"]');
    if (pageLang !== "en" && link) window.location.href = link.href;
    else box.hidden = true;
  });
}

function initConsent() {
  const box = document.getElementById("consent");
  if (!box || !window.convsparkConsent) return;
  const panel = document.getElementById("consent-panel");
  const settings = document.getElementById("consent-settings");
  const ads = document.getElementById("consent-ads");
  const analytics = document.getElementById("consent-analytics");
  function hide() {
    document.documentElement.classList.add("consent-known");
    box.hidden = true;
  }
  function show(openPanel) {
    document.documentElement.classList.remove("consent-known");
    box.hidden = false;
    const state = window.convsparkConsent.get();
    if (ads) ads.checked = state.ads === true;
    if (analytics) analytics.checked = state.analytics === true;
    if (openPanel && panel && settings) {
      panel.hidden = false;
      settings.setAttribute("aria-expanded", "true");
      const focusable = panel.querySelector("input, button");
      if (focusable) focusable.focus();
    }
  }
  if (!window.convsparkConsent.hasChoice()) show(false);
  document.getElementById("consent-accept")?.addEventListener("click", () => {
    window.convsparkConsent.save({ ads: true, analytics: true });
    hide();
  });
  document.getElementById("consent-necessary")?.addEventListener("click", () => {
    window.convsparkConsent.save({ ads: false, analytics: false });
    hide();
  });
  settings?.addEventListener("click", () => {
    const open = panel.hidden;
    panel.hidden = !open;
    settings.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.getElementById("consent-save")?.addEventListener("click", () => {
    window.convsparkConsent.save({
      ads: ads ? ads.checked : false,
      analytics: analytics ? analytics.checked : false
    });
    hide();
  });
  document.getElementById("cookie-settings")?.addEventListener("click", () => show(true));
  window.addEventListener("convspark-consent-open", () => show(true));
}

function initAds() {
  const allowed = window.CONVSPARK && window.CONVSPARK.ADS_ENABLED === true
    && window.convsparkConsent && window.convsparkConsent.has("ads");
  document.querySelectorAll("[data-ad-slot]").forEach((slot) => {
    slot.hidden = !allowed;
  });
  if (!window.convsparkConsent || window.convsparkConsent.__adsBound) return;
  window.convsparkConsent.__adsBound = true;
  window.convsparkConsent.onChange(initAds);
}

function parseNumber(raw) {
  if (raw == null) return null;
  let text = String(raw).trim().replace(/\s/g, "");
  if (!text) return null;
  const hasComma = text.includes(",");
  const hasDot = text.includes(".");
  if (hasComma && hasDot) {
    if (text.lastIndexOf(",") > text.lastIndexOf(".")) text = text.replace(/\./g, "").replace(",", ".");
    else text = text.replace(/,/g, "");
  } else if (hasComma) {
    text = text.replace(",", ".");
  }
  const value = Number(text);
  return Number.isFinite(value) ? value : null;
}

function fill(template, map) {
  return template.replace(/\{(\w+)\}/g, (_, key) => map[key] ?? "");
}

function initConverter() {
  const form = document.getElementById("converter");
  const dataNode = document.getElementById("conv-data");
  if (!form || !dataNode) return;
  const data = JSON.parse(dataNode.textContent);
  const amount = document.getElementById("amount");
  const from = document.getElementById("from");
  const to = document.getElementById("to");
  const result = document.getElementById("result");
  const formula = document.getElementById("formula");
  const digits = document.getElementById("digits");
  const tableBody = document.getElementById("value-body");
  const tableHeadFrom = document.getElementById("table-from");
  const tableHeadTo = document.getElementById("table-to");
  const copyStatus = document.getElementById("copy-status");
  const templates = {
    line: form.dataset.line || "{amount} {from} = {value} {to}",
    invalid: form.dataset.invalid || ""
  };
  const byId = Object.fromEntries(data.units.map((unit) => [unit.id, unit]));
  const params = new URLSearchParams(window.location.search);
  if (params.get("from") && byId[params.get("from")]) from.value = params.get("from");
  if (params.get("to") && byId[params.get("to")]) to.value = params.get("to");

  function mode() {
    const picked = form.querySelector('input[name="precision"]:checked');
    return picked ? picked.value : "sig";
  }
  function digitCount() {
    const current = mode();
    const fallback = current === "dec" ? 2 : 10;
    const parsed = Number(digits.value);
    if (!Number.isFinite(parsed)) return fallback;
    if (current === "dec") return Math.max(0, Math.min(12, parsed));
    return Math.max(1, Math.min(12, parsed));
  }
  function render() {
    const fromUnit = byId[from.value];
    const toUnit = byId[to.value];
    if (!fromUnit || !toUnit) return;
    const raw = parseNumber(amount.value);
    let numeric = null;
    if (raw == null) {
      result.textContent = templates.invalid;
    } else {
      numeric = convert(raw, fromUnit, toUnit);
      const shown = Number.isFinite(numeric) ? formatNumber(numeric, locale, mode(), digitCount()) : "—";
      result.textContent = fill(templates.line, {
        amount: amount.value.trim(),
        from: fromUnit.name,
        value: shown,
        to: toUnit.name
      });
    }
    if (formula) formula.textContent = describeConversion(fromUnit, toUnit, locale);
    if (tableHeadFrom) tableHeadFrom.textContent = fromUnit.name;
    if (tableHeadTo) tableHeadTo.textContent = toUnit.name;
    if (tableBody) {
      const samples = fromUnit.samples && fromUnit.samples.length ? fromUnit.samples : [1, 2, 5, 10, 20, 50, 100];
      tableBody.replaceChildren();
      for (const sample of samples) {
        const converted = convert(sample, fromUnit, toUnit);
        const row = document.createElement("tr");
        const left = document.createElement("td");
        const right = document.createElement("td");
        left.textContent = formatNumber(sample, locale, "sig", 10);
        right.textContent = Number.isFinite(converted) ? formatNumber(converted, locale, "sig", 10) : "—";
        row.append(left, right);
        tableBody.append(row);
      }
    }
    form.dataset.numeric = numeric == null || !Number.isFinite(numeric) ? "" : String(tidy(numeric));
  }

  amount.addEventListener("input", render);
  from.addEventListener("change", render);
  to.addEventListener("change", render);
  digits.addEventListener("input", render);
  form.querySelectorAll('input[name="precision"]').forEach((input) => {
    input.addEventListener("change", () => {
      digits.min = mode() === "dec" ? "0" : "1";
      if (mode() === "sig" && Number(digits.value) < 1) digits.value = "1";
      render();
    });
  });
  document.getElementById("swap")?.addEventListener("click", () => {
    const previous = form.dataset.numeric;
    const nextFrom = to.value;
    const nextTo = from.value;
    from.value = nextFrom;
    to.value = nextTo;
    if (previous) amount.value = previous;
    render();
    amount.focus();
  });
  document.getElementById("copy")?.addEventListener("click", async () => {
    const text = result.textContent.trim();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
      else {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-999px";
        document.body.append(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      if (copyStatus) copyStatus.textContent = form.dataset.copied || "";
    } catch (error) {
      if (copyStatus) copyStatus.textContent = form.dataset.copyfail || "";
    }
  });
  render();
}

function initSearch() {
  const input = document.getElementById("q");
  const list = document.getElementById("search-results");
  const endpoint = document.body.dataset.search;
  if (!input || !list || !endpoint) return;
  const indexUrl = new URL(endpoint, document.baseURI).href;
  let items = null;
  let loading = null;
  let active = -1;
  let ticket = 0;

  function close() {
    list.hidden = true;
    list.replaceChildren();
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    active = -1;
  }
  function ensure() {
    if (items) return Promise.resolve(items);
    if (!loading) {
      loading = fetch(indexUrl).then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      }).then((payload) => {
        items = payload.items || [];
        return items;
      }).catch(() => {
        items = [];
        return items;
      });
    }
    return loading;
  }
  function show(matches) {
    list.replaceChildren();
    active = -1;
    if (!matches.length) {
      const empty = document.createElement("li");
      empty.className = "search-empty";
      empty.setAttribute("role", "presentation");
      empty.textContent = input.dataset.empty || "";
      list.append(empty);
    } else {
      matches.slice(0, 8).forEach((item, index) => {
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.href = new URL(root + item.s, document.baseURI).href;
        link.id = `search-opt-${index}`;
        link.setAttribute("role", "option");
        const label = item.t || "";
        link.textContent = label ? label.charAt(0).toLocaleUpperCase(locale) + label.slice(1) : label;
        li.append(link);
        list.append(li);
      });
    }
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }
  async function update() {
    const current = ++ticket;
    const typed = input.value.trim();
    if (!typed) {
      close();
      return;
    }
    const all = await ensure();
    if (current !== ticket) return;
    show(rankItems(all, typed, locale));
  }
  input.addEventListener("input", () => {
    update();
  });
  input.addEventListener("focus", () => {
    if (input.value.trim()) update();
  });
  input.addEventListener("keydown", (event) => {
    const options = [...list.querySelectorAll('[role="option"]')];
    if (event.key === "Escape") {
      close();
      return;
    }
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && options.length) {
      event.preventDefault();
      active = event.key === "ArrowDown"
        ? (active + 1) % options.length
        : (active - 1 + options.length) % options.length;
      options.forEach((option, index) => option.setAttribute("aria-selected", index === active ? "true" : "false"));
      input.setAttribute("aria-activedescendant", options[active].id);
    }
    if (event.key === "Enter" && options.length) {
      event.preventDefault();
      window.location.href = options[Math.max(active, 0)].href;
    }
  });
  input.form?.addEventListener("submit", (event) => {
    const options = [...list.querySelectorAll('[role="option"]')];
    if (options.length) {
      event.preventDefault();
      window.location.href = options[Math.max(active, 0)].href;
    }
  });
  document.addEventListener("click", (event) => {
    if (!input.contains(event.target) && !list.contains(event.target)) close();
  });
  const preset = new URLSearchParams(window.location.search).get("q");
  if (preset) {
    input.value = preset;
    update();
  }
}

document.querySelectorAll("a[data-lang]").forEach((link) => {
  if (link.closest("#lang-menu")) return;
  link.addEventListener("click", () => saveLangChoice(link.dataset.lang, "manual"));
});

function resolvedDark(mode) {
  return mode === "dark" || (mode !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
}

function applyTheme(mode, persist) {
  if (mode !== "light" && mode !== "dark") mode = "auto";
  const rootEl = document.documentElement;
  rootEl.setAttribute("data-theme", mode);
  const dark = resolvedDark(mode);
  rootEl.style.colorScheme = dark ? "dark" : "light";
  const themeMeta = document.getElementById("theme-color");
  if (themeMeta) themeMeta.setAttribute("content", dark ? "#141311" : "#f3efe6");
  const schemeMeta = document.getElementById("color-scheme");
  if (schemeMeta) schemeMeta.setAttribute("content", mode === "auto" ? "light dark" : (dark ? "dark" : "light"));
  if (persist) {
    try { localStorage.setItem("convspark.theme", mode); } catch (error) {}
  }
  const button = document.getElementById("theme-button");
  if (button) {
    const names = { auto: button.dataset.labelAuto, light: button.dataset.labelLight, dark: button.dataset.labelDark };
    button.setAttribute("aria-label", `${button.dataset.labelGroup}: ${names[mode]}`);
  }
  document.querySelectorAll("[data-theme-choice]").forEach((item) => {
    item.setAttribute("aria-checked", item.dataset.themeChoice === mode ? "true" : "false");
  });
}

function initTheme() {
  const button = document.getElementById("theme-button");
  const menu = document.getElementById("theme-menu");
  if (!button || !menu) return;
  applyTheme(document.documentElement.getAttribute("data-theme") || "auto", false);
  function close() {
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
  }
  function open() {
    const langMenu = document.getElementById("lang-menu");
    const langButton = document.querySelector("[data-lang-button]");
    if (langMenu) langMenu.hidden = true;
    if (langButton) langButton.setAttribute("aria-expanded", "false");
    placePopover(button, menu);
    button.setAttribute("aria-expanded", "true");
  }
  button.addEventListener("click", () => {
    if (menu.hidden) open();
    else close();
  });
  menu.querySelectorAll("[data-theme-choice]").forEach((item) => {
    item.addEventListener("click", () => {
      applyTheme(item.dataset.themeChoice, true);
      close();
      button.focus();
    });
  });
  document.addEventListener("click", (event) => {
    if (!button.contains(event.target) && !menu.contains(event.target)) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => {
    if ((document.documentElement.getAttribute("data-theme") || "auto") === "auto") applyTheme("auto", false);
  };
  if (media.addEventListener) media.addEventListener("change", onChange);
  else if (media.addListener) media.addListener(onChange);
  watchPopover(button, menu);
}

function initReport() {
  const link = document.getElementById("report-problem");
  if (!link) return;
  const subject = `${link.dataset.subject || ""}${document.title}`;
  const body = [
    link.dataset.prompt || "",
    "",
    `URL: ${location.href}`,
    `Lang: ${document.documentElement.dataset.lang || ""}`,
    `User-Agent: ${navigator.userAgent}`
  ].join("\n");
  link.href = `mailto:error@convspark.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

initReport();
initTheme();
initLangMenu();
initSuggest();
initConsent();
initAds();
initConverter();
initSearch();
