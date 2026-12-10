/* ==========================================================================
   THE MARTINS DEEP — site behaviour
   You shouldn't need to edit this file to add new work: it reads the lists
   in js/data/ and places them on the pages.
   (The welcome page doesn't use this file, so it opens instantly.)

   Contents
     1. Helpers
     2. Mobile menu
     3. Footer, portrait, introduction
     4. Home page
     5. Poetry and Other Side Quests pages
     7. Galleries (Visual Art, Photography)
     8. Lightbox (large view)
     9. About page
    10. Start-up
   ========================================================================== */

(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  var base = document.body.getAttribute("data-base") || "";
  var PROFILE = window.PROFILE || {};
  var POETRY = window.POETRY || [];
  var QUESTS = window.SIDE_QUESTS || [];
  var ARTWORK = window.ARTWORK || [];
  var PHOTOS = window.PHOTOGRAPHY || [];

  /* ---------- 1. Helpers ---------- */
  var MONTHS = ["January","February","March","April","May","June","July",
                "August","September","October","November","December"];
  function formatDate(d) {
    if (!d) return "";
    var p = String(d).split("-");
    return p.length > 1 && MONTHS[+p[1] - 1] ? MONTHS[+p[1] - 1] + " " + p[0] : p[0];
  }
  function year(d) { return d ? String(d).split("-")[0] : ""; }
  function byDate(a, b) { return String(b.date || "").localeCompare(String(a.date || "")); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function isPlaceholder(s) { return /^\s*\[.*\]\s*$/.test(String(s || "")); }
  function src(folder, a) { return base + "images/" + folder + "/" + encodeURIComponent(a.file); }
  function ext(p) { return 'href="' + esc(p.url) + '" target="_blank" rel="noopener"'; }
  function tag(p) { return p.example ? '<span class="example-tag">Example</span>' : ""; }
  function $(id) { return document.getElementById(id); }
  function featured(list, n) {
    var f = list.filter(function (p) { return p.featured; }).sort(byDate);
    return (f.length ? f : list.slice().sort(byDate)).slice(0, n);
  }

  /* ---------- 2. Mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".site-nav");
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
    if (open) { var a = nav.querySelector("a"); if (a) a.focus(); }
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && nav.classList.contains("is-open")) setMenu(false);
    });
  }

  /* ---------- 3. Footer, portrait, introduction ---------- */
  function contactLinks() {
    var out = [];
    if (PROFILE.email) out.push({ name: "Email", url: "mailto:" + PROFILE.email });
    (PROFILE.socials || []).forEach(function (s) { if (s && s.url) out.push(s); });
    return out;
  }
  function renderFooter() {
    var el = $("footer-links");
    if (el) el.innerHTML = contactLinks().map(function (l) {
      var mail = l.url.indexOf("mailto:") === 0;
      return '<li><a href="' + esc(l.url) + '"' + (mail ? "" : ' target="_blank" rel="noopener"') + '>' + esc(l.name) + '</a></li>';
    }).join("");
  }
  function setPortrait() {
    var im = $("portrait");
    if (!im) return;
    if (!PROFILE.portrait) { im.remove(); return; }
    im.addEventListener("error", function () { im.remove(); });
    im.alt = PROFILE.portraitAlt || "Portrait of Martins Deep";
    im.src = base + "images/portrait/" + encodeURIComponent(PROFILE.portrait);
  }

  /* ---------- 4. Home page ---------- */
  // One writing entry: handwritten title, then journal and year underneath
  function workItem(p, showType, fullDate) {
    var bits = [];
    if (showType && p.type) bits.push(esc(p.type));
    bits.push('<em>' + esc(p.publication) + '</em>');
    if (p.date) bits.push(esc(fullDate ? formatDate(p.date) : year(p.date)));
    return '<li><h3><a ' + ext(p) + '>' + esc(p.title) + '</a>' + tag(p) + '</h3>' +
      '<span class="small">' + bits.join(", ") + '</span>' +
      (fullDate && p.description ? '<p class="desc">' + esc(p.description) + '</p>' : '') + '</li>';
  }

  function homeList(el, list, showType, emptyText) {
    var items = featured(list, 4);
    el.innerHTML = items.length
      ? items.map(function (p) { return workItem(p, showType, false); }).join("")
      : '<li class="empty-note">' + emptyText + '</li>';
  }

  function homePics(el, list, folder, page, count) {
    var items = list.slice(0, count);
    if (!items.length) { el.innerHTML = '<p class="empty-note">New work will appear here.</p>'; return; }
    el.innerHTML = items.map(function (a) {
      return '<a href="' + base + page + '"><img src="' + src(folder, a) + '" alt="' + esc(a.alt || a.title || "") + '" loading="lazy" decoding="async"></a>';
    }).join("");
  }

  /* ---------- 5 and 6. Poetry and Other Side Quests pages: grouped by year ---------- */
  function writingPage(el, list, showType, emptyText) {
    var items = list.slice().sort(byDate);
    if (!items.length) { el.innerHTML = '<p class="empty-note">' + emptyText + '</p>'; return; }
    var html = "", cur = null;
    items.forEach(function (p) {
      var y = year(p.date) || "Undated";
      if (y !== cur) {
        if (cur !== null) html += "</ul>";
        html += '<h2 class="year">' + esc(y) + '</h2><ul class="works">';
        cur = y;
      }
      html += workItem(p, showType, true);
    });
    el.innerHTML = html + "</ul>";
  }

  /* ---------- 7. Galleries (Visual Art, Photography) ---------- */
  function details(a, extra) { return [extra, a.year].filter(Boolean).join(", "); }

  function gallery(el, list, folder, extraKey) {
    if (!list.length) { el.innerHTML = '<p class="empty-note">New work will appear here.</p>'; return; }
    el.innerHTML = list.map(function (a, i) {
      var d = details(a, a[extraKey]);
      return '<figure class="piece">' +
        '<button class="piece-open" type="button" data-index="' + i + '" aria-label="View larger: ' + esc(a.title || a.alt || "image " + (i + 1)) + '">' +
          '<img src="' + src(folder, a) + '" alt="' + esc(a.alt || a.title || "") + '" loading="' + (i < 3 ? "eager" : "lazy") + '" decoding="async">' +
        '</button>' +
        (a.title || d || a.example ? '<figcaption>' + (a.title ? '<span class="t">' + esc(a.title) + '</span>' : '') + esc(d) + tag(a) + '</figcaption>' : '') +
      '</figure>';
    }).join("");
    el.addEventListener("click", function (e) {
      var b = e.target.closest(".piece-open");
      if (b) Lightbox.open(list, folder, extraKey, +b.getAttribute("data-index"), b);
    });
  }

  /* ---------- 8. Lightbox ---------- */
  var Lightbox = (function () {
    var dlg, im, cap, desc, count, prev, next, items, folder, key, index, back;
    function build() {
      dlg = document.createElement("dialog");
      dlg.className = "lightbox";
      dlg.setAttribute("aria-label", "Image viewer");
      dlg.innerHTML =
        '<div class="lb-bar"><span class="lb-count"></span><button type="button" class="lb-btn lb-close">Close</button></div>' +
        '<figure class="lb-figure"><img class="lb-img" alt=""><figcaption><span class="lb-cap"></span><span class="lb-desc"></span></figcaption></figure>' +
        '<div class="lb-nav"><button type="button" class="lb-btn lb-prev">Previous</button><button type="button" class="lb-btn lb-next">Next</button></div>';
      document.body.appendChild(dlg);
      im = dlg.querySelector(".lb-img"); cap = dlg.querySelector(".lb-cap");
      desc = dlg.querySelector(".lb-desc"); count = dlg.querySelector(".lb-count");
      prev = dlg.querySelector(".lb-prev"); next = dlg.querySelector(".lb-next");
      dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
      prev.addEventListener("click", function () { go(-1); });
      next.addEventListener("click", function () { go(1); });
      dlg.addEventListener("close", function () { document.body.classList.remove("lightbox-open"); if (back) back.focus(); });
      dlg.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      });
      dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.classList.contains("lb-figure")) dlg.close(); });
      var x0 = null;
      dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      dlg.addEventListener("touchend", function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        x0 = null;
      });
    }
    function show() {
      var a = items[index];
      im.src = src(folder, a);
      im.alt = a.alt || a.title || "";
      cap.innerHTML = esc(a.title || "") + tag(a);
      desc.textContent = [details(a, a[key]), a.description].filter(Boolean).join(" — ");
      count.textContent = (index + 1) + " of " + items.length;
      prev.hidden = next.hidden = items.length < 2;
      [index - 1, index + 1].forEach(function (k) {
        var n = items[(k + items.length) % items.length];
        if (n) (new Image()).src = src(folder, n);
      });
    }
    function go(d) { index = (index + d + items.length) % items.length; show(); }
    return {
      open: function (list, f, k, i, from) {
        if (!dlg) build();
        items = list; folder = f; key = k; index = i; back = from;
        show();
        document.body.classList.add("lightbox-open");
        dlg.showModal();
        (next.hidden ? dlg.querySelector(".lb-close") : next).focus();
      }
    };
  })();

  /* ---------- 9. About page ---------- */
  function renderBio(el) {
    el.innerHTML = (PROFILE.biography || []).filter(Boolean).map(function (p) {
      return '<p' + (isPlaceholder(p) ? ' class="placeholder"' : "") + '>' + esc(p) + '</p>';
    }).join("");
  }
  function hideBlock(el) { var b = el.closest(".about-block"); if (b) b.hidden = true; }
  function renderPubs(el) {
    var all = POETRY.concat(QUESTS).filter(function (p) { return p.featured; }).sort(byDate).slice(0, 12);
    if (!all.length) { hideBlock(el); return; }
    el.innerHTML = all.map(function (p) {
      return '<li><a class="t" ' + ext(p) + '>' + esc(p.title) + '</a>' + tag(p) +
        '<span class="small">' + esc(p.publication) + (p.date ? ", " + esc(year(p.date)) : "") + '</span></li>';
    }).join("");
  }
  function renderEntries(id, list) {
    var el = $(id); if (!el) return;
    if (!list || !list.length) { hideBlock(el); return; }
    el.innerHTML = list.map(function (a) {
      return '<li' + (isPlaceholder(a.title) ? ' class="placeholder"' : "") + '><span class="t">' + esc(a.title) + '</span>' +
        '<span class="small">' + [a.detail, a.year].filter(Boolean).map(esc).join(", ") + '</span></li>';
    }).join("");
  }
  function renderCV(el) {
    el.innerHTML = PROFILE.cv
      ? '<a class="see-all" href="' + base + 'files/' + encodeURIComponent(PROFILE.cv) + '" download>Download CV (PDF)</a>'
      : '<p class="placeholder">[Your CV will be available to download here once you add the PDF.]</p>';
  }
  function renderContact(el) {
    var links = contactLinks();
    if (!links.length) { el.innerHTML = '<p class="placeholder">[Your email address and social media links go here.]</p>'; return; }
    el.innerHTML = '<ul class="contact-list">' + links.map(function (l) {
      var mail = l.url.indexOf("mailto:") === 0;
      return '<li><span class="small">' + esc(l.name) + '</span><a href="' + esc(l.url) + '"' + (mail ? "" : ' target="_blank" rel="noopener"') + '>' + esc(mail ? l.url.slice(7) : l.name) + '</a></li>';
    }).join("") + '</ul>';
  }

  /* ---------- 10. Start-up: run whatever this page has room for ---------- */
  var el;
  renderFooter();
  setPortrait();
  if ((el = $("intro")) && PROFILE.intro) el.textContent = PROFILE.intro;

  if ((el = $("home-poetry"))) homeList(el, POETRY, false, "Poems will appear here.");
  if ((el = $("home-quests"))) homeList(el, QUESTS, true, "Writing will appear here.");
  if ((el = $("home-art"))) homePics(el, ARTWORK, "art", "visual-art/", 3);
  if ((el = $("home-photos"))) homePics(el, PHOTOS, "photography", "photography/", 4);

  if ((el = $("poetry-list"))) writingPage(el, POETRY, false, "Poems will appear here.");
  if ((el = $("quests-list"))) writingPage(el, QUESTS, true, "Writing will appear here.");
  if ((el = $("art-gallery"))) gallery(el, ARTWORK, "art", "medium");
  if ((el = $("photo-gallery"))) gallery(el, PHOTOS, "photography", "place");

  if ((el = $("biography"))) renderBio(el);
  if ((el = $("selected-pubs"))) renderPubs(el);
  renderEntries("awards", PROFILE.awards);
  renderEntries("education", PROFILE.education);
  if ((el = $("cv"))) hideBlock(el);
  if ((el = $("contact"))) renderContact(el);

  Array.prototype.forEach.call(document.querySelectorAll("#intro, .lede"), function (t) {
    if (isPlaceholder(t.textContent)) t.classList.add("placeholder");
  });
})();
