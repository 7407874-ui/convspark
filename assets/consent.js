/* Consent storage. No cookies are written.
   Future ad or analytics scripts should call has() and onChange()
   and load themselves only after a matching opt-in. */
(function () {
  var KEY = "convspark.consent";

  function empty() {
    return { necessary: true, ads: false, analytics: false, v: 1 };
  }

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.necessary !== true) return null;
      return {
        necessary: true,
        ads: parsed.ads === true,
        analytics: parsed.analytics === true,
        v: 1
      };
    } catch (error) {
      return null;
    }
  }

  function write(partial) {
    var next = {
      necessary: true,
      ads: partial.ads === true,
      analytics: partial.analytics === true,
      v: 1
    };
    localStorage.setItem(KEY, JSON.stringify(next));
    var event;
    try {
      event = new CustomEvent("convspark-consent", { detail: next });
    } catch (error) {
      event = document.createEvent("CustomEvent");
      event.initCustomEvent("convspark-consent", false, false, next);
    }
    window.dispatchEvent(event);
    return next;
  }

  window.convsparkConsent = {
    get: function () {
      return read() || empty();
    },
    hasChoice: function () {
      return read() !== null;
    },
    has: function (key) {
      var state = read();
      return !!(state && state[key] === true);
    },
    save: write,
    onChange: function (callback) {
      if (typeof callback !== "function") return function () {};
      function listener(event) {
        callback(event.detail || read() || empty());
      }
      window.addEventListener("convspark-consent", listener);
      return function () {
        window.removeEventListener("convspark-consent", listener);
      };
    },
    open: function () {
      window.dispatchEvent(new Event("convspark-consent-open"));
    }
  };

  var BEACON = "https://static.cloudflareinsights.com/beacon.min.js";
  var BEACON_TOKEN = "7c58ef6e6c9d43f58a180e02978b7d06";

  function productionHost() {
    var host = String(location.hostname || "").toLowerCase();
    return host === "convspark.com" || host === "www.convspark.com";
  }

  function loadAnalytics() {
    if (!productionHost()) return;
    if (!window.convsparkConsent.has("analytics")) return;
    if (document.querySelector("script[data-cf-beacon]")) return;
    var script = document.createElement("script");
    script.src = BEACON;
    script.defer = true;
    script.setAttribute("data-cf-beacon", "{\"token\":\"" + BEACON_TOKEN + "\"}");
    document.head.appendChild(script);
  }

  loadAnalytics();
  window.convsparkConsent.onChange(function (state) {
    if (state && state.analytics === true) loadAnalytics();
  });
})();
