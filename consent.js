// Cookietoestemming
//
// Analytics en testtools (Google Tag Manager, Google Analytics, Contentsquare
// en Mida via GTM) laden pas nadat de bezoeker op "Accepteren" klikt. Bij
// "Weigeren" of zolang er geen keuze is, wordt er niets geladen. De keuze wordt
// onthouden in localStorage en kan altijd gewijzigd worden via de knop
// "Cookie-instellingen" linksonder.
(function () {
  var KEY = "portfolio-cookie-consent";
  var GTM_ID = "GTM-MT7TJZM7";
  var GA_ID = "G-F345GS8R3G";
  var CS_SRC = "https://t.contentsquare.net/uxa/c5ed6e232f9a0.js";

  var TEXT = {
    nl: {
      title: "Cookies",
      body: "Ik gebruik analytische cookies (Google Tag Manager, Google Analytics, Contentsquare en Mida) om te meten hoe deze site gebruikt wordt en om A/B-tests uit te voeren. Ze worden pas geladen nadat je accepteert.",
      accept: "Accepteren",
      reject: "Weigeren",
      settings: "Cookie-instellingen",
      more: "Privacy en cookies",
    },
    en: {
      title: "Cookies",
      body: "I use analytics cookies (Google Tag Manager, Google Analytics, Contentsquare and Mida) to measure how this site is used and to run A/B tests. They only load after you accept.",
      accept: "Accept",
      reject: "Reject",
      settings: "Cookie settings",
      more: "Privacy and cookies",
    },
    fr: {
      title: "Cookies",
      body: "J'utilise des cookies d'analyse (Google Tag Manager, Google Analytics, Contentsquare et Mida) pour mesurer l'utilisation du site et réaliser des tests A/B. Ils ne se chargent qu'après votre accord.",
      accept: "Accepter",
      reject: "Refuser",
      settings: "Paramètres des cookies",
      more: "Confidentialité et cookies",
    },
  };

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function write(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }
  function lang() {
    var l = "";
    try { l = localStorage.getItem("portfolio-lang") || ""; } catch (e) {}
    l = l || document.documentElement.lang || "nl";
    l = l.slice(0, 2).toLowerCase();
    return TEXT[l] ? l : "nl";
  }

  var loaded = false;
  function loadTrackers() {
    if (loaded) return;
    loaded = true;

    // Google Tag Manager (laadt ook Mida, zoals ingesteld in de container)
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var gtm = document.createElement("script");
    gtm.async = true;
    gtm.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    document.head.appendChild(gtm);

    // Google Analytics 4 (gtag), ongewijzigd t.o.v. de vorige code
    var ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(ga);
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);

    // Contentsquare
    var cs = document.createElement("script");
    cs.defer = true;
    cs.src = CS_SRC;
    document.head.appendChild(cs);
  }

  function clearCookies() {
    var names = document.cookie.split(";").map(function (c) { return c.split("=")[0].trim(); });
    var host = location.hostname;
    var parts = host.split(".");
    var domains = [host, "." + host];
    if (parts.length > 2) domains.push("." + parts.slice(-2).join("."));
    names.forEach(function (n) {
      if (/^(_ga|_gid|_gat|_gcl|_cs|_uxa|_mida|_hj)/i.test(n)) {
        domains.forEach(function (d) {
          document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + d;
        });
        document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      }
    });
  }

  // Stijl: gebruikt de kleuren van de site, met veilige terugvalwaarden
  var css =
    ".cc-banner{position:fixed;left:50%;bottom:var(--space-3,16px);transform:translateX(-50%);width:min(920px,calc(100% - 32px));z-index:10000;display:flex;align-items:center;gap:var(--space-5,32px);" +
    "box-sizing:border-box;background:var(--color-surface-inverse,#0a0a0a);color:var(--color-text-inverse,#fff);" +
    "border:1px solid var(--color-black-950,#0a0a0a);border-radius:0;padding:var(--space-4,24px);" +
    "font-family:var(--font-body,inherit);text-align:left}" +
    ".cc-text{flex:1 1 auto;min-width:0}" +
    ".cc-label{display:flex;align-items:center;margin:0 0 var(--space-2,8px);font-family:inherit;font-size:var(--font-size-12,12px);" +
    "line-height:1;font-weight:600;letter-spacing:var(--tracking-label,.12em);text-transform:uppercase}" +
    ".cc-label::before{content:'';display:inline-block;width:8px;height:8px;margin-right:var(--space-2,8px);background:var(--color-orange-500,#ff6b00)}" +
    ".cc-banner p{margin:0;font-size:var(--font-size-14,14px);line-height:1.6;color:var(--color-grey-200,#e0e0e0)}" +
    ".cc-more{margin-top:var(--space-2,8px)!important}.cc-more a{color:var(--color-white,#fff);font-size:var(--font-size-14,14px);text-decoration:underline}" +
    ".cc-actions{display:flex;flex:0 0 auto;gap:var(--space-2,8px)}" +
    ".cc-btn{flex:0 0 auto;min-width:140px;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:var(--space-2,8px) var(--space-4,24px);" +
    "border-radius:0;cursor:pointer;font-family:inherit;font-size:var(--font-size-14,14px);line-height:1;font-weight:600;" +
    "background:transparent;color:var(--color-white,#fff);border:1px solid var(--color-white,#fff);" +
    "transition:background .3s ease,border-color .3s ease,color .3s ease}" +
    ".cc-btn:hover{background:var(--color-orange-500,#ff6b00);border-color:var(--color-orange-500,#ff6b00);color:var(--color-black-950,#0a0a0a)}" +
    ".cc-btn:focus-visible,.cc-open:focus-visible{outline:3px solid var(--color-orange-500,#ff6b00);outline-offset:2px}" +
    ".cc-open{position:fixed;left:var(--space-3,16px);bottom:var(--space-3,16px);z-index:9990;display:inline-flex;align-items:center;min-height:32px;padding:0 var(--space-3,16px);" +
    "border-radius:0;cursor:pointer;font-family:inherit;font-size:var(--font-size-12,12px);line-height:1;font-weight:600;" +
    "letter-spacing:var(--tracking-label,.12em);text-transform:uppercase;background:var(--color-white,#fff);color:var(--color-black-950,#0a0a0a);" +
    "border:1px solid var(--color-black-950,#0a0a0a);transition:border-color .3s ease,color .3s ease}" +
    ".cc-open[hidden]{display:none}" +
    ".cc-open:hover{border-color:var(--color-text-accent,#b84900);color:var(--color-text-accent,#b84900)}" +
    "@media (max-width:700px){.cc-banner{flex-direction:column;align-items:stretch;gap:var(--space-3,16px);bottom:var(--space-2,8px);width:calc(100% - 16px);padding:var(--space-3,16px)}" +
    ".cc-btn{flex:1 1 0;min-width:0}.cc-open{bottom:76px;left:var(--space-2,8px)}}";

  var banner = null, openBtn = null;

  function buildStyle() {
    var s = document.createElement("style");
    s.textContent = css;
    document.head.appendChild(s);
  }

  function hideBanner() {
    if (banner) { banner.remove(); banner = null; }
  }

  function choose(value) {
    var before = read();
    write(value);
    hideBanner();
    if (value === "granted") {
      loadTrackers();
    } else if (before === "granted") {
      clearCookies();
      location.reload(); // al geladen scripts verdwijnen pas na herladen
      return;
    }
    renderOpenButton();
  }

  function renderOpenButton() {
    var t = TEXT[lang()];
    if (!openBtn) {
      openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "cc-open";
      openBtn.addEventListener("click", showBanner);
      document.body.appendChild(openBtn);
    }
    openBtn.textContent = t.settings;
    openBtn.hidden = false;
  }

  function showBanner() {
    var t = TEXT[lang()];
    hideBanner();
    if (openBtn) openBtn.hidden = true;
    banner = document.createElement("div");
    banner.className = "cc-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-labelledby", "cc-title");
    banner.setAttribute("aria-describedby", "cc-body");
    banner.innerHTML =
      '<div class="cc-text"><div class="cc-label" id="cc-title"></div><p id="cc-body"></p><p class="cc-more"><a href="privacy.html" id="cc-more"></a></p></div>' +
      '<div class="cc-actions"><button type="button" class="cc-btn" data-v="denied"></button>' +
      '<button type="button" class="cc-btn" data-v="granted"></button></div>';
    banner.querySelector("#cc-title").textContent = t.title;
    banner.querySelector("#cc-body").textContent = t.body;
    banner.querySelector("#cc-more").textContent = t.more;
    var btns = banner.querySelectorAll(".cc-btn");
    btns[0].textContent = t.reject;
    btns[1].textContent = t.accept;
    banner.addEventListener("click", function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute("data-v");
      if (v) choose(v);
    });
    document.body.appendChild(banner);
  }

  function rerenderForLang() {
    if (banner) {
      var t = TEXT[lang()];
      banner.querySelector("#cc-title").textContent = t.title;
      banner.querySelector("#cc-body").textContent = t.body;
      banner.querySelector("#cc-more").textContent = t.more;
      var b = banner.querySelectorAll(".cc-btn");
      b[0].textContent = t.reject;
      b[1].textContent = t.accept;
    } else if (openBtn) {
      openBtn.textContent = TEXT[lang()].settings;
    }
  }

  var saved = read();
  if (saved === "granted") loadTrackers();
  else if (saved === "denied") clearCookies(); // ruim analytics-cookies op bij elke pagina zolang er geen toestemming is

  function init() {
    buildStyle();
    if (saved === "granted" || saved === "denied") renderOpenButton();
    else showBanner();
    new MutationObserver(rerenderForLang).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
