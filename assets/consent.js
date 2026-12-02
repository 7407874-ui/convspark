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
})();
