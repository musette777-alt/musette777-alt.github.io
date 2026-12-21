/* ==========================================================================
   SHEETS
   Reads your Google Sheets and puts their words on the site, then starts
   site.js. If a sheet can't be reached, the site uses the words saved in
   js/data/ instead, so it never breaks.
   Paste each sheet's "Publish to web" CSV link between the quote marks.
   ========================================================================== */
(function () {
  var SHEETS = {
    desk:     "https://docs.google.com/spreadsheets/d/e/2PACX-1vRMv_7o7MDBTS4_m8e-_qy0UWW_0TMycHG8nf2eQ11pLRmOr90QxSuryD2tMeLEENEOFhaKZbac9si4/pub?gid=0&single=true&output=csv",
    poems:    "https://docs.google.com/spreadsheets/d/e/2PACX-1vT48c6ETJahf4cbUprxw4F9INMPQ4-Cvqsh8buGrJYYVj8SUckLGyVxyTeAKryI-lOYKVZpp1g0KPt_/pub?gid=2031514353&single=true&output=csv",
    selected: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRLqHZOkHEJNzEorBAttPyQjITOKtHAam68zbzIsQ5hkyl_9m_YvabKajNlHOZNSBlfm9EsZnBncwWU/pub?gid=0&single=true&output=csv",
    bio:      "https://docs.google.com/spreadsheets/d/e/2PACX-1vT7Hb_TTLqcGoXbBke7tIXNDW1dQ2rJKPLhncB7NsR51AWviNG0U-Q1YogfaMqxL1NcbuazNul9Slsg/pub?gid=0&single=true&output=csv",
    intro:    "https://docs.google.com/spreadsheets/d/e/2PACX-1vTAzTGK6zzo5V2g1PkrQvaeIvZXof3bVKtlSaUNe3dNOPQwWz50mn6aBPVPOTjGOytyRLEEfIGKI_Sg/pub?gid=0&single=true&output=csv"
  };

  var me = document.currentScript && document.currentScript.src;
  var siteSrc = me ? me.replace(/sheets\.js(\?.*)?$/, "site.js") : "../js/site.js";

  function parse(t) {
    var rows = [], row = [], f = "", q = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
      else f += c;
    }
    if (f !== "" || row.length) { row.push(f); rows.push(row); }
    var head = (rows.shift() || []).map(function (h) { return String(h).trim().toLowerCase(); });
    return rows.map(function (r) {
      var o = {};
      head.forEach(function (h, i) { o[h] = String(r[i] == null ? "" : r[i]).trim(); });
      return o;
    }).filter(function (o) { return Object.keys(o).some(function (k) { return o[k]; }); });
  }

  function get(key) {
    return fetch("/js/data/" + key + ".json?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var it = d && d.items;
        if (!it || !it.length) return getSheet(key);
        return it.map(function (o) { var x = {}; Object.keys(o).forEach(function (k) { x[k.toLowerCase()] = String(o[k] == null ? "" : o[k]).trim(); }); return x; })
          .filter(function (o) { return Object.keys(o).some(function (k) { return o[k]; }); });
      })
      .catch(function () { return getSheet(key); });
  }

  function getSheet(key) {
    var url = SHEETS[key];
    if (!url || url.indexOf("http") !== 0) return Promise.resolve(null);
    return fetch(url + (url.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(parse)
      .catch(function () { return null; });
  }

  function apply(key, rows) {
    if (!rows || !rows.length) return;
    window.READING = window.READING || {};
    window.PROFILE = window.PROFILE || {};
    if (key === "desk") {
      window.READING.books = rows.filter(function (r) { return r.title; }).map(function (r) {
        return { title: r.title, author: r.author || "", cover: r.cover || "", url: r.link || "" };
      });
    } else if (key === "poems") {
      window.READING.poems = rows.filter(function (r) { return r.title; }).map(function (r) {
        return { title: r.title, poet: r.poet || "", source: r.journal || "", note: "", url: r.link || "" };
      });
    } else if (key === "selected") {
      window.POETRY = rows.filter(function (r) { return r.title; }).map(function (r) {
        return { title: r.title, publication: r.journal || "", url: r.link || "" };
      });
    } else if (key === "intro") {
      var t = rows[0] && (rows[0].intro || rows[0][Object.keys(rows[0])[0]]);
      if (t) window.PROFILE.intro = t;
    } else if (key === "bio") {
      var ps = rows.map(function (r) { return r.paragraph || r[Object.keys(r)[0]]; }).filter(Boolean);
      if (ps.length) window.PROFILE.biography = ps;
    }
  }

  function fixCovers() {
    var imgs = document.querySelectorAll("#reading-books img");
    Array.prototype.forEach.call(imgs, function (img) {
      var s = img.getAttribute("src") || "";
      var i = s.indexOf("images/books/http");
      if (i >= 0) img.setAttribute("src", decodeURIComponent(s.slice(i + 13)));
    });
  }

  var started = !!document.querySelector('script[src*="site.js"]');
  function startSite() {
    if (started) return;
    started = true;
    var s = document.createElement("script");
    s.src = siteSrc;
    s.onload = fixCovers;
    document.body.appendChild(s);
  }

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  var bioEl = document.getElementById("biography");
  if (bioEl) {
    // About page: show the page straight away, then swap in the sheet's bio.
    startSite();
    get("bio").then(function (rows) {
      if (!rows) return;
      var ps = rows.map(function (r) { return r.paragraph || r[Object.keys(r)[0]]; }).filter(Boolean);
      if (!ps.length) return;
      var tries = 0;
      (function swap() {
        var el = document.getElementById("biography");
        if (!el.querySelector("p") && tries++ < 40) return setTimeout(swap, 100);
        var drop = el.querySelector(".dropm");
        el.innerHTML = ps.map(function (p) { return "<p>" + esc(p).replace(/\*([^*]+)\*/g, "<em>$1</em>") + "</p>"; }).join("");
        if (drop) {
          var first = el.querySelector("p"), w = document.createTreeWalker(first, NodeFilter.SHOW_TEXT), n = w.nextNode();
          if (n && /^\s*M/.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace(/^\s*M/, ""); first.insertBefore(drop, first.firstChild); }
        }
      })();
    });
    return;
  }

  var need = [];
  if (document.getElementById("reading-books") || document.getElementById("reading-poem")) need.push("desk", "poems");
  if (document.getElementById("intro")) need.push("intro");
  if (document.getElementById("poetry-list")) need.push("selected");
  if (!need.length) return startSite();
  setTimeout(startSite, 2500);
  Promise.all(need.map(function (k) { return get(k).then(function (rows) { apply(k, rows); }); })).then(startSite, startSite);
})();
