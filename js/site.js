/* ==========================================================================
   MARTINS DEEP — site behaviour
   You shouldn't need to edit this file to add new work: it reads the lists
   in js/data/ and places them on the pages.
   (The welcome page doesn't use this file, so it opens instantly.)

   Contents
     1. Helpers
     2. Footer and copyright
     3. Home page (reading list, favourite poems) and the playlist card
     4. Lists of writing (Poetry)
     5. Swipeable galleries (Visual Art, Photography, Off the Page, portraits)
     6. Forthcoming
     7. Large image view (lightbox)
     8. About page
     9. Start-up
   ========================================================================== */

(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  var base = document.body.getAttribute("data-base") || "";
  var PROFILE = window.PROFILE || {};
  var POETRY = (window.POETRY || []).filter(Boolean);
  var ARTWORK = (window.ARTWORK || []).filter(Boolean);
  var PHOTOS = (window.PHOTOGRAPHY || []).filter(Boolean);
  var OFFPAGE = (window.OFF_THE_PAGE || []).filter(Boolean);
  var FORTHCOMING = window.FORTHCOMING || {};
  var READING = window.READING || {};
  var LISTENING = window.LISTENING || {};

  /* ---------- 1. Helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function $(id) { return document.getElementById(id); }
  function isPlaceholder(s) { return /^\s*\[.*\]\s*$/.test(String(s || "")); }
  function src(folder, a) { return base + "images/" + folder + "/" + encodeURIComponent(a.file); }
  function real(list) { return list.filter(function (x) { return x && !x.example && x.title; }); }

  /* ---------- 2. Footer and copyright ---------- */
  function contactLinks() {
    var out = [];
    if (PROFILE.email) out.push({ name: "Email", url: "mailto:" + PROFILE.email });
    (PROFILE.socials || []).forEach(function (s) { if (s && s.name && s.url) out.push(s); });
    return out;
  }
var ICONS = {
  Email: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  Instagram: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/></svg>',
  X: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9zM17.6 20.6h2L6.5 3.2H4.3z"/></svg>',
  Facebook: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M15.5 7.5H14c-1.1 0-2 .9-2 2V21M9 12.5h5.5"/></svg>',
   LinkedIn: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5c0-1.7 1.2-3 2.7-3s2.3 1 2.3 3V17"/></svg>'
};
   function linkHtml(l) {
    var mail = l.url.indexOf("mailto:") === 0;
    return '<a href="' + esc(l.url) + '"' + (mail ? "" : ' target="_blank" rel="noopener"') + ' aria-label="' + esc(l.name) + '" title="' + esc(l.name) + '" style="display:inline-flex;vertical-align:middle">' + (ICONS[l.name] || esc(l.name)) + '</a>';
  }
  function renderFooter() {
    var el = $("footer-links");
    if (el) el.innerHTML = contactLinks().map(function (l) { return "<li>" + linkHtml(l) + "</li>"; }).join("");
    var wrap = document.querySelector(".site-footer .wrap");
    if (wrap && !wrap.querySelector(".copyright")) {
      var c = document.createElement("p");
      c.className = "copyright";
      c.textContent = "© " + new Date().getFullYear() + " Martins Deep. All rights reserved.";
      wrap.appendChild(c);
    }
  }


  /* ---------- 3. Home page ---------- */
  /* Reading: books on the desk, and a favourite recent poem */
  function readingBooks(el) {
    var books = (READING.books || []).filter(function (b) { return b && b.title; });
    el.innerHTML = books.length ? books.map(function (b) {
      var inner = '<span class="cover" aria-hidden="true"><span class="cover-text">' + esc(b.title) + '</span>' +
          (b.cover ? '<img src="' + (/^images\//.test(b.cover) ? base + b.cover.split("/").map(encodeURIComponent).join("/") : base + 'images/books/' + encodeURIComponent(b.cover)) + '" alt="" loading="lazy" onerror="this.remove()">' : '') + '</span>' +
        '<span class="book"><span class="t">' + esc(b.title) + '</span>' + (b.author ? '<span class="pub">' + esc(b.author) + '</span>' : '') + '</span>';
      return '<li>' + (b.url ? '<a class="row" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="row">' + inner + '</div>') + '</li>';
    }).join("") : '<li class="empty-note">Keep an eye out.</li>';
  }
  function readingPoem(el) {
    var poems = (READING.poems || [READING.poem]).filter(function (p) { return p && p.title; });
    if (!poems.length) { el.innerHTML = '<p class="empty-note">Keep an eye out.</p>'; return; }
    el.innerHTML = poems.map(function (p) { return '<article class="fav-poem">' +
      '<h3>' + esc(p.title) + '</h3>' +
      (p.poet || p.source ? '<p class="by">' + [p.poet ? '<span style="font-style:normal">' + esc(p.poet) + '</span>' : '', p.source ? '<em>' + esc(p.source) + '</em>' : ''].filter(Boolean).join(" · ") + '</p>' : '') +
      (p.note ? '<p class="why">' + esc(p.note) + '</p>' : '') +
      (p.url ? '<a class="more" href="' + esc(p.url) + '" target="_blank" rel="noopener">Read it here</a>' : '') +
    '</article>'; }).join("");
  }

  function listening(el) {
    var l = LISTENING;
    if (!l.url) { var sec = $("listening-section"); if (sec) sec.remove(); return; }
    el.innerHTML = '<a class="listen-card" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
      '<span class="listen-disc" aria-hidden="true"><span></span></span>' +
      '<span class="listen-text">' +
        '<span class="listen-kicker">Top 10 | refreshed whenever the mood shifts</span>' +
        '<span class="listen-title">' + esc(l.title || "") + '</span>' +
        (l.note ? '<span class="listen-note">' + esc(l.note) + '</span>' : '') +
      '</span>' +
      '<span class="listen-btn">Listen on Spotify &#8599;</span>' +
    '</a>';
  }

  /* ---------- 4. Lists of writing: title, then where it appeared ---------- */
  function row(p, withWhen) {
    var inner = '<span class="t">' + esc(p.title || p.publication) + '</span>' +
      (p.title && p.publication ? '<span class="pub">' + esc(p.publication) + '</span>' : '') +
      (withWhen && p.when ? '<span class="when">' + esc(p.when) + '</span>' : '');
    return '<li>' + (p.url
      ? '<a class="row" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + inner + '</a>'
      : '<div class="row">' + inner + '</div>') + '</li>';
  }
  function writingList(el, list, emptyText) {
    var items = real(list);
    el.innerHTML = items.length
      ? items.map(function (p) { return row(p, false); }).join("")
      : '<li class="empty-note">' + esc(emptyText) + '</li>';
  }

  /* ---------- 5. Galleries: images never cropped ---------- */
  function details(a, extra) { return [extra, a.year].filter(Boolean).join(" · "); }
  function gallery(el, list, folder, extraKey, emptyText) {
    list = list.filter(function (a) { return a.file && !a.example; });
    if (!list.length) { el.innerHTML = '<p class="empty-note">' + esc(emptyText) + '</p>'; return; }
    var many = list.length > 1;
    el.innerHTML =
      '<div class="track" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Gallery. Use the left and right arrow keys to move.">' +
      list.map(function (a, i) {
        var d = details(a, a[extraKey]);
        return '<figure class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + list.length + '">' +
          '<div class="slide-frame"><button class="piece-open" type="button" data-index="' + i + '" aria-label="View full screen: ' + esc(a.title || a.alt || "image " + (i + 1)) + '">' +
            '<img src="' + src(folder, a) + '" alt="' + esc(a.alt || a.title || "") + '" loading="' + (i < 2 ? "eager" : "lazy") + '" decoding="async">' +
          '</button></div>' +
          (a.title || d || a.description ? '<figcaption>' +
            (a.title ? '<span class="t">' + esc(a.title) + '</span>' : '') +
            (d ? '<span class="d">' + esc(d) + '</span>' : '') +
            (a.description ? '<p class="note">' + esc(a.description) + '</p>' : '') +
          '</figcaption>' : '') +
        '</figure>';
      }).join("") + '</div>' +
      (many ? '<div class="car-nav">' +
        '<button type="button" class="car-btn car-prev" aria-label="Previous">&#8592;</button>' +
        '<span class="car-count" aria-live="polite">1 / ' + list.length + '</span>' +
        '<button type="button" class="car-btn car-next" aria-label="Next">&#8594;</button>' +
      '</div>' : '');
    el.classList.add("carousel");

    var track = el.querySelector(".track");
    var slides = el.querySelectorAll(".slide");
    var count = el.querySelector(".car-count");
    var prev = el.querySelector(".car-prev"), next = el.querySelector(".car-next");
    var current = 0;
    function at() { return Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); }
    function update() {
      current = Math.max(0, Math.min(slides.length - 1, at()));
      if (count) { count.textContent = (current + 1) + " / " + slides.length; count.style.setProperty("--p", ((current + 1) / slides.length * 100) + "%"); }
      if (prev) prev.disabled = false;
      if (next) next.disabled = false;
    }
    function goTo(i) {
     i = (i + slides.length) % slides.length;
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
    }
    var tick = null;
    track.addEventListener("scroll", function () { if (tick) cancelAnimationFrame(tick); tick = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", function () { track.scrollLeft = current * track.clientWidth; });
    if (prev) prev.addEventListener("click", function () { goTo(current - 1); });
    if (next) next.addEventListener("click", function () { goTo(current + 1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
    });
    document.addEventListener("keydown", function (e) {
      if (document.body.classList.contains("lightbox-open")) return;
      var t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (track.contains(t)) return;
      if (e.key === "ArrowRight") goTo(current + 1);
      if (e.key === "ArrowLeft") goTo(current - 1);
    });
    update();
    el.addEventListener("click", function (e) {
      var b = e.target.closest(".piece-open");
      if (b) Lightbox.open(list, folder, extraKey, +b.getAttribute("data-index"), b);
    });
  }

  /* ---------- 6. Forthcoming: hidden until the list has something in it ---------- */
  function forthcoming(section) {
    var items = (FORTHCOMING[section.getAttribute("data-forthcoming")] || []).filter(function (p) { return p && (p.title || p.publication); });
    if (!items.length) { section.hidden = true; return; }
    section.querySelector(".list").innerHTML = items.map(function (p) { return row(p, true); }).join("");
  }

  /* ---------- 7. Large image view ---------- */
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
      cap.textContent = a.title || "";
      desc.textContent = [details(a, a[key]), a.description].filter(Boolean).join(" — ");
      count.textContent = (index + 1) + " of " + items.length;
      prev.hidden = next.hidden = items.length < 2;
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

  /* ---------- 8. About page ---------- */
  function renderBio(el) {
    el.innerHTML = (PROFILE.biography || []).filter(Boolean).map(function (p) {
      return '<p' + (isPlaceholder(p) ? ' class="placeholder"' : "") + '>' + esc(p).replace(/\*([^*]+)\*/g, "<em>$1</em>") + '</p>';
    }).join("");
  }
  function renderContact(el) {
    var html = "";
    if (PROFILE.email) {
      html += '<span class="label">Email</span><a class="email" href="mailto:' + esc(PROFILE.email) + '">' + esc(PROFILE.email) + '</a>';
    }
    var socials = (PROFILE.socials || []).filter(function (s) { return s && s.name && s.url; });
    if (socials.length) html += '<ul>' + socials.map(function (s) { return ""; }).join("") + '</ul>';
    el.innerHTML = html;
  }

  /* ---------- 9. Start-up: run whatever this page has room for ---------- */
  var el;
  renderFooter();
if ((el = $("intro")) && PROFILE.intro) { (function (box, txt) { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { box.textContent = txt; return; } box.textContent = "\u201C" + txt + "\u201D"; box.style.minHeight = box.offsetHeight + "px"; box.setAttribute("aria-label", txt); box.innerHTML = '<span class="a"></span><span class="cur" aria-hidden="true">|</span><span class="b"></span>'; var A = box.querySelector(".a"), B = box.querySelector(".b"), i = 0, k = txt.lastIndexOf(" and ") + 1, amp = false; function gap(c) { return (/[,.]/.test(c) ? 320 : c === " " ? 90 : 40) + Math.random() * 70; } var steps = [function (n) { A.textContent = txt + "H"; n(500); }, function (n) { A.textContent = txt; n(420); }, function (n) { A.textContent = txt + "\u201D"; n(550); }, function (n) { A.textContent = ""; B.textContent = txt + "\u201D"; n(450); }, function (n) { A.textContent = "\u201C"; n(1100); }, function (n) { A.textContent = ""; n(500); }, function (n) { A.textContent = txt + "\u201D"; B.textContent = ""; n(450); }, function (n) { A.textContent = txt; n(0); }]; (function type() { if (k > 0 && i === k && !amp) { amp = true; A.textContent = txt.slice(0, k) + "&"; setTimeout(function () { A.textContent = txt.slice(0, k); setTimeout(type, 380); }, 650); return; } A.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(type, gap(txt.charAt(i - 1))); else { var s = 0; setTimeout(function run() { if (s < steps.length) steps[s++](function (ms) { setTimeout(run, ms); }); }, 700); } })(); })(el, PROFILE.intro); }   document.querySelectorAll(".portfolio-note a").forEach(function (a) { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return; var txt = a.textContent.replace(/\s+/g, " ").trim(); a.setAttribute("aria-label", txt); a.style.display = "inline-block"; a.style.minWidth = a.offsetWidth + "px"; a.style.minHeight = a.offsetHeight + "px"; a.textContent = ""; var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io.disconnect(); var i = 0; (function tick() { a.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(tick, 90); })(); }, { threshold: 0.5 }); io.observe(a.closest(".portfolio-note") || a); });

  if ((el = $("reading-books"))) readingBooks(el);
  if ((el = $("reading-poem"))) readingPoem(el);
  if ((el = $("listening"))) listening(el);
  if ((el = $("poetry-list"))) writingList(el, POETRY, "Poems will appear here.");
  if ((el = $("art-gallery"))) gallery(el, ARTWORK, "art", "medium", "New work will appear here.");
  if ((el = $("photo-gallery"))) gallery(el, PHOTOS, "photography", "place", "Photographs will appear here.");
   ["art-gallery", "photo-gallery"].forEach(function (id) { var box = document.getElementById(id), t = box && box.querySelector(".track"), paused = false; if (!t || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") paused = true; }); box.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") paused = false; }); box.addEventListener("touchstart", function () { paused = true; clearTimeout(box._r); }, { passive: true }); box.addEventListener("touchend", function () { clearTimeout(box._r); box._r = setTimeout(function () { paused = false; }, 8000); }, { passive: true }); setInterval(function () { if (paused || document.hidden) return; var w = t.clientWidth, n = Math.round(t.scrollLeft / w) + 1; if (n * w >= t.scrollWidth - 1) n = 0; t.scrollTo({ left: n * w, behavior: "smooth" }); }, 5000); });
  if ((el = $("off-gallery"))) gallery(el, OFFPAGE, "off-the-page", "date", "Keep an eye out.");
      ["off-gallery"].forEach(function (id) { var box = document.getElementById(id), t = box && box.querySelector(".track"), paused = false; if (!t || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") paused = true; }); box.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") paused = false; }); box.addEventListener("touchstart", function () { paused = true; clearTimeout(box._r); }, { passive: true }); box.addEventListener("touchend", function () { clearTimeout(box._r); box._r = setTimeout(function () { paused = false; }, 8000); }, { passive: true }); setInterval(function () { if (paused || document.hidden) return; var w = t.clientWidth, n = Math.round(t.scrollLeft / w) + 1; if (n * w >= t.scrollWidth - 1) n = 0; t.scrollTo({ left: n * w, behavior: "smooth" }); }, 5000); });

  if ((el = $("portrait-carousel"))) {
    var pics = (PROFILE.portraits || (PROFILE.portrait ? [{ file: PROFILE.portrait, alt: PROFILE.portraitAlt }] : [])).filter(function (p) { return p && p.file; });
    if (pics.length) gallery(el, pics, "portrait", "", ""); else el.remove();
     (function (box) { var t = box.querySelector(".track"), paused = false; if (!t || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; box.addEventListener("mouseenter", function () { paused = true; }); box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") paused = true; }); box.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") paused = false; }); box.addEventListener("touchstart", function () { paused = true; clearTimeout(box._r); }, { passive: true }); box.addEventListener("touchend", function () { clearTimeout(box._r); box._r = setTimeout(function () { paused = false; }, 8000); }, { passive: true }); setInterval(function () { if (paused || document.hidden) return; var w = t.clientWidth, n = Math.round(t.scrollLeft / w) + 1; if (n * w >= t.scrollWidth - 1) n = 0; t.scrollTo({ left: n * w, behavior: "smooth" }); }, 4000); })(el);
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-forthcoming]"), forthcoming);

  if ((el = $("biography"))) renderBio(el);
  if ((el = $("contact"))) renderContact(el);
})();
setTimeout(function () { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; ["reading-books", "reading-poem"].forEach(function (id) { var box = document.getElementById(id); if (!box) return; var items = Array.prototype.filter.call(box.children, function (c) { return !c.classList.contains("empty-note"); }); if (items.length < 2) return; var tall = 0; items.forEach(function (c) { tall = Math.max(tall, c.offsetHeight); }); box.style.minHeight = tall + "px"; box.style.position = "relative"; box.style.paddingLeft = "22px"; var col = document.createElement("div"); col.style.cssText = "position:absolute;left:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:4px"; var i = 0, paused = false, dots = items.map(function (c, k) { var d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", "Show item " + (k + 1)); d.style.cssText = "width:15px;height:15px;padding:4px;border:0;border-radius:50%;background:#E8E1D6;background-clip:content-box;cursor:pointer;transition:background-color .3s"; d.addEventListener("click", function () { go(k, k > i ? 1 : -1); hold(); }); col.appendChild(d); return d; }); box.appendChild(col); function go(n, dir) { i = (n + items.length) % items.length; items.forEach(function (c, k) { c.style.display = k === i ? "" : "none"; }); dots.forEach(function (d, k) { d.style.backgroundColor = k === i ? "#899D76" : "#E8E1D6"; }); if (items[i].animate) items[i].animate([{ opacity: 0, transform: "translateX(" + (dir < 0 ? -24 : 24) + "px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "ease-out" }); } function hold() { paused = true; clearTimeout(box._r); box._r = setTimeout(function () { paused = false; }, 8000); } go(0, 1); box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { paused = true; clearTimeout(box._r); } }); box.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") paused = false; }); var sx = null; box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; paused = true; clearTimeout(box._r); }, { passive: true }); box.addEventListener("touchend", function (e) { if (sx !== null) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); } sx = null; hold(); }, { passive: true }); setInterval(function () { if (paused || document.hidden) return; go(i + 1, 1); }, 6500); }); }, 0);setTimeout(function () { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; var all = document.querySelectorAll("#reading-books > li:not(.empty-note), #reading-poem .fav-poem"), tall = 0; all.forEach(function (c) { var d = c.style.display; c.style.display = ""; tall = Math.max(tall, c.offsetHeight); c.style.display = d; }); all.forEach(function (c) { c.style.boxSizing = "border-box"; c.style.minHeight = tall + "px"; }); }, 0);
setTimeout(function () { document.querySelectorAll("[data-forthcoming], .pub-split > section").forEach(function (sec) { var list = sec.querySelector(".list"); if (!list || sec.hidden || !list.children.length) return; var vp = document.createElement("div"); vp.style.cssText = "height:360px;overflow:hidden;padding:0;-webkit-mask-image:linear-gradient(transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(transparent,#000 10%,#000 90%,transparent)"; list.parentNode.insertBefore(vp, list); vp.appendChild(list); if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !list.animate) { vp.style.overflowY = "auto"; return; } var one = list.innerHTML, n = list.children.length, h = list.scrollHeight, c = 0; if (!h) return; while (list.scrollHeight < h + vp.clientHeight + 10 && c < 20) { list.insertAdjacentHTML("beforeend", one); c++; } for (var k = n; k < list.children.length; k++) { list.children[k].setAttribute("aria-hidden", "true"); list.children[k].querySelectorAll("a").forEach(function (a) { a.tabIndex = -1; }); } var down = sec.hasAttribute("data-forthcoming") && !!sec.closest(".pub-split"); var anim = list.animate(down ? [{ transform: "translateY(-" + h + "px)" }, { transform: "translateY(0)" }] : [{ transform: "translateY(0)" }, { transform: "translateY(-" + h + "px)" }], { duration: Math.max(n, 3) * 4000, iterations: Infinity }); vp.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") anim.pause(); }); vp.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") anim.play(); }); vp.addEventListener("touchstart", function () { anim.pause(); clearTimeout(vp._r); }, { passive: true }); vp.addEventListener("touchend", function () { clearTimeout(vp._r); vp._r = setTimeout(function () { anim.play(); }, 4000); }, { passive: true }); }); }, 0);
document.querySelectorAll(".mark").forEach(function (m) { if (m.children.length) return; m.innerHTML = '<svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#111111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;overflow:visible"><g stroke="#555555" stroke-width="1.2"><path class="puff" d="M22.5 5.2c-1.3-1 1.3-2 0-3"/><path class="puff puff2" d="M23.3 2.6c-1.3-1 1.3-2 0-3"/></g><path d="M4 15 16 4l12 11"/><path d="M21 8.6V6h3v5.4"/><path d="M7 13v15h18V13"/><rect x="13.5" y="19" width="5" height="9" fill="#899D76"/></svg>'; if (!document.getElementById("house-css")) { var st = document.createElement("style"); st.id = "house-css"; st.textContent = '.site-header .mark{display:inline-flex;line-height:0;transition:transform .25s ease}.site-header .mark:hover,.site-header .mark:focus-visible{transform:translateY(-3px)}.mark .puff{opacity:0;animation:hs-puff 3s ease-out infinite}.mark .puff2{animation-delay:.45s}.mark:hover .puff,.mark:focus-visible .puff{animation-duration:1.5s}@keyframes hs-puff{0%{opacity:0;transform:translateY(1px)}12%{opacity:.85}50%{opacity:0;transform:translateY(-5px)}100%{opacity:0;transform:translateY(-5px)}}@media (prefers-reduced-motion:reduce){.mark .puff{animation:none}.site-header .mark:hover,.site-header .mark:focus-visible{transform:none}}'; document.head.appendChild(st); } });
/* Glass: neon glow on the header once per visit, and glows on the footer and the Latest label when they come into view */
(function () {
  var d = document.documentElement;
  try { if (!sessionStorage.getItem("md-in")) { sessionStorage.setItem("md-in", "1"); d.classList.add("md-enter"); } } catch (e) { d.classList.add("md-enter"); }
  function glowWhenSeen(el) {
    if (!el || el.dataset.mdSeen) return; el.dataset.mdSeen = "1";
    if (!("IntersectionObserver" in window)) { el.classList.add("md-glow"); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add("md-glow"); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
  }
  glowWhenSeen(document.querySelector(".site-footer"));
  var tries = 0, t = setInterval(function () { var s = document.querySelector(".latest-strip"); if (s) { glowWhenSeen(s); clearInterval(t); } else if (++tries > 40) clearInterval(t); }, 250);
})();

/* Two little ants wandering under the header glass: stop-and-go, zig-zag, sudden turns, and they greet each other when they meet */
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var h = document.querySelector(".site-header"); if (!h || h.querySelector(".md-ants")) return;
  var box = document.createElement("div"); box.className = "md-ants"; box.setAttribute("aria-hidden", "true"); h.insertBefore(box, h.firstChild);
  var svg = '<svg width="14" height="18" viewBox="0 0 14 18"><g stroke="#151515" stroke-width=".8" stroke-linecap="round" fill="none">' +
    '<g class="l1"><path d="M5.6 7.2 1.8 5.2M5.4 9.4 1.4 10.4M5.8 11.4 2.4 15"/></g><g class="l2"><path d="M8.4 7.2 12.2 5.2M8.6 9.4 12.6 10.4M8.2 11.4 11.6 15"/></g>' +
    '<g class="an"><path d="M6.3 2.6C5.6 1.4 4.6.8 3.6.6M7.7 2.6C8.4 1.4 9.4.8 10.4.6"/></g></g>' +
    '<g fill="#141414"><ellipse cx="7" cy="3.6" rx="1.7" ry="1.6"/><ellipse cx="7" cy="7.9" rx="1.3" ry="2.3"/><ellipse cx="7" cy="13.4" rx="2.4" ry="3.3"/></g>' +
    '<ellipse cx="6.3" cy="12.4" rx=".7" ry="1.2" fill="#fff" opacity=".18"/></svg>';
  function rnd(a, b) { return a + Math.random() * (b - a); }
  var W = h.clientWidth, H = h.clientHeight;
  var ants = [0, 1].map(function (i) {
    var el = document.createElement("div"); el.className = "md-ant"; el.innerHTML = svg; box.appendChild(el);
    return { el: el, x: rnd(40, W * .45) + i * W * .45, y: rnd(16, H - 16), a: rnd(0, 6.28), v: 0, target: rnd(22, 40), turn: 0, wob: rnd(0, 6.28), pause: rnd(.2, 1.2), next: rnd(.4, 1.5), greet: 0 };
  });
  /* remember where the ants are, so they carry on from the same spot on the next page */
  try { var saved = JSON.parse(sessionStorage.getItem("md-ants") || "null"); if (saved && saved.length === 2) ants.forEach(function (t, i) { var s = saved[i]; if (s && isFinite(s.fx) && isFinite(s.fy)) { t.x = s.fx * W; t.y = s.fy * H; t.a = s.a || t.a; t.pause = s.p || 0; } }); } catch (e) {}
  function remember() { try { sessionStorage.setItem("md-ants", JSON.stringify(ants.map(function (t) { return { fx: t.x / Math.max(1, W), fy: t.y / Math.max(1, H), a: +t.a.toFixed(3), p: t.pause > 0 ? +t.pause.toFixed(2) : 0 }; }))); } catch (e) {} }
  window.addEventListener("pagehide", remember); document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) remember(); }, true); setInterval(remember, 400);
  /* a finger or cursor near an ant makes it scurry away */
  var P = { x: -999, y: -999, t: 0 };
  function poke(e) { var r = h.getBoundingClientRect(), pt = e.touches ? e.touches[0] : e; if (!pt) return; P.x = pt.clientX - r.left; P.y = pt.clientY - r.top; P.t = performance.now(); }
  h.addEventListener("pointermove", poke, { passive: true }); h.addEventListener("pointerdown", poke, { passive: true }); h.addEventListener("touchstart", poke, { passive: true }); h.addEventListener("touchmove", poke, { passive: true });
  var last = performance.now(), T = 0;
  function step(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
    W = h.clientWidth; H = h.clientHeight; var m = 12;
    ants.forEach(function (t, i) {
      var o = ants[1 - i];
      if (t.greet > 0) t.greet -= dt;
      var px = t.x - P.x, py = t.y - P.y, pd = Math.hypot(px, py);
      if (now - P.t < 160 && pd < 70) { var away = Math.atan2(px, -py); if (!(t.panic > 0)) t.a = away + rnd(-.5, .5); t.panic = rnd(.7, 1.3); t.pause = 0; t.greet = 3; t.target = rnd(120, 165); t.flee = away; }

      var dx = o.x - t.x, dy = o.y - t.y, d = Math.hypot(dx, dy);
      if (d < 26 && t.greet <= 0 && o.greet <= 0 && t.pause <= 0) { t.greet = o.greet = 6; t.pause = o.pause = rnd(.8, 1.6); t.a = Math.atan2(dx, -dy); o.a = t.a + Math.PI; }
      if (t.panic > 0) {
        t.panic -= dt; t.next = rnd(.3, .8);
        if (t.x < 22 || t.x > W - 22) { t.flee = -t.flee; t.x = Math.max(23, Math.min(W - 23, t.x)); } if (t.y < 14 || t.y > H - 14) { t.flee = Math.PI - t.flee; t.y = Math.max(15, Math.min(H - 15, t.y)); }
        var fd = ((t.flee - t.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI; t.a += fd * Math.min(1, dt * 4) + rnd(-7, 7) * dt;
        t.v += (t.target - t.v) * Math.min(1, dt * 14);
        if (t.panic <= 0) { t.target = rnd(14, 26); t.pause = Math.random() < .6 ? rnd(.4, 1.2) : 0; t.turn = rnd(-2, 2); }
      } else if (t.pause > 0) {
        t.pause -= dt; t.v *= Math.pow(.02, dt);
        if (t.pause <= 0) { t.target = rnd(18, 48); t.turn = rnd(-2.5, 2.5); }
      } else {
        t.next -= dt;
        if (t.next <= 0) {
          t.next = rnd(.25, 1.6);
          var r = Math.random();
          if (r < .16) { t.pause = rnd(.3, 2.2); }
          else if (r < .30) { t.a += (Math.random() < .5 ? -1 : 1) * rnd(1, 2.6); t.v *= .4; }
          else { t.turn = rnd(-3, 3); t.target = Math.random() < .25 ? rnd(45, 65) : rnd(16, 40); }
        }
        t.v += (t.target - t.v) * Math.min(1, dt * 6);
        t.a += (t.turn + rnd(-1.5, 1.5)) * dt;
        var cx = W / 2, cy = H / 2, ex = t.x < 40 ? 1 : t.x > W - 40 ? -1 : 0, ey = t.y < 18 ? 1 : t.y > H - 18 ? -1 : 0;
        if (ex || ey) { var want = Math.atan2(cx - t.x, -(cy - t.y)), diff = ((want - t.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI; t.a += diff * Math.min(1, dt * 3); }
      }
      t.x = Math.max(m, Math.min(W - m, t.x + Math.sin(t.a) * t.v * dt));
      t.y = Math.max(m, Math.min(H - m, t.y - Math.cos(t.a) * t.v * dt));
      var moving = t.v > 4, zig = moving ? Math.sin(T * 9 + t.wob) * .22 : 0, jit = moving ? 0 : Math.sin(T * 23 + t.wob) * .04;
      t.el.classList.toggle("walk", moving);
      t.el.style.setProperty("--leg", (moving ? Math.max(.09, Math.min(.3, 6 / t.v)) : .3).toFixed(2) + "s");
      t.el.style.transform = "translate(" + t.x.toFixed(1) + "px," + t.y.toFixed(1) + "px) rotate(" + ((t.a + zig + jit) * 57.2958).toFixed(1) + "deg)";
    });
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();

/* Spotify button glow on click */
document.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest(".listen-card");if(!c)return;c.classList.remove("md-tap");void c.offsetWidth;c.classList.add("md-tap");},true);

/* Gallery photos in glass casing */
(function(){
  var tries=0,t=setInterval(function(){tries++;var cs=document.querySelectorAll(".carousel:not(#portrait-carousel)");if(cs.length||tries>50){clearInterval(t);[].forEach.call(cs,setup);}},200);
  function setup(c){
    var frames=c.querySelectorAll(".slide-frame");if(!frames.length)return;
    var m=window.innerWidth<641?{x:10,y:20}:{x:14,y:24};
    [].forEach.call(frames,function(f){var g=document.createElement("div");g.className="gcase";g.setAttribute("aria-hidden","true");g.innerHTML='<span class="sw"></span>';f.appendChild(g);});
    function pos(){m=window.innerWidth<641?{x:10,y:20}:{x:14,y:24};[].forEach.call(frames,function(f){var i=f.querySelector("img"),g=f.querySelector(".gcase");if(!i||!g||!i.offsetWidth)return;var fr=f.getBoundingClientRect(),ir=i.getBoundingClientRect();g.style.left=(ir.left-fr.left-m.x)+"px";g.style.top=(ir.top-fr.top-m.y)+"px";g.style.width=(ir.width+2*m.x)+"px";g.style.height=(ir.height+2*m.y)+"px";});}
    function sweep(n){var g=frames[n]&&frames[n].querySelector(".gcase");if(!g)return;g.classList.remove("sweep");void g.offsetWidth;g.classList.add("sweep");}
    var tr=c.querySelector(".track"),idx=0,st;
    if(tr)tr.addEventListener("scroll",function(){clearTimeout(st);st=setTimeout(function(){var n=Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));if(n!==idx){idx=n;sweep(n);}},90);},{passive:true});
    pos();window.addEventListener("load",pos);window.addEventListener("resize",pos);
    [].forEach.call(c.querySelectorAll("img"),function(i){i.addEventListener("load",pos)});
    setTimeout(pos,600);setTimeout(pos,1800);setTimeout(function(){sweep(0)},700);
  }
})();
/* Home key: orange door glows once when tapped, then goes home */
document.addEventListener("click", function (e) {
  var m = e.target.closest && e.target.closest(".site-header .mark"); if (!m) return;
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); m.classList.remove("md-door"); void m.offsetWidth; m.classList.add("md-door");
  var go = m.href; setTimeout(function () { location.href = go; }, 480);
}, true);
/* Home section buttons glow orange once when tapped, then open */
document.addEventListener("click", function (e) {
  var t = e.target.closest && e.target.closest(".tiles .tile"); if (!t || !t.href) return;
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); t.classList.remove("md-tap"); void t.offsetWidth; t.classList.add("md-tap");
  var go = t.href; setTimeout(function () { location.href = go; }, 450);
}, true);

/* On my desk: soft shimmer across the book cover each time a book appears */
(function () {
  var tries = 0, t = setInterval(function () {
    var box = document.getElementById("reading-books"); tries++;
    if (!box || !box.querySelector(".cover")) { if (tries > 40) clearInterval(t); return; }
    clearInterval(t);
    function shine(li) { var c = li.querySelector(".cover"); if (!c) return; c.classList.remove("md-shine"); void c.offsetWidth; c.classList.add("md-shine"); }
    var seen = false;
    function first() { var li = [].filter.call(box.querySelectorAll("li"), function (l) { return l.style.display !== "none"; })[0]; if (li) shine(li); }
    if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting && !seen) { seen = true; first(); io.disconnect(); } }, { threshold: .4 }); io.observe(box); } else { seen = true; first(); }
    new MutationObserver(function (ms) { if (!seen) return; ms.forEach(function (m) { var li = m.target; if (li.tagName === "LI" && li.style.display !== "none" && m.oldValue && m.oldValue.indexOf("display: none") > -1) shine(li); }); })
      .observe(box, { subtree: true, attributes: true, attributeFilter: ["style"], attributeOldValue: true });
  }, 250);
})();

/* Selected publications: lay a pane of glass over each scrolling list */
(function () {
  var n = 0, t = setInterval(function () {
    var vps = document.querySelectorAll('.pub-split > .section > div[style*="360px"]'); n++;
    if (!vps.length) { if (n > 40) clearInterval(t); return; }
    clearInterval(t);
    [].forEach.call(vps, function (vp) { if (vp.querySelector(".pub-glass")) return; var g = document.createElement("div"); g.className = "pub-glass"; g.setAttribute("aria-hidden", "true"); vp.appendChild(g); });
  }, 250);
})();

/* Arrow buttons glow orange whenever touched */
document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".car-btn"); if (!b || b.disabled) return; b.classList.remove("md-tap"); void b.offsetWidth; b.classList.add("md-tap"); }, true);
/* Home: one quick shimmer across the header on arrival; footer icons glow when touched */
(function () {
  if (document.querySelector(".tiles")) { var h = document.querySelector(".site-header"); if (h && !h.querySelector(".md-hsweep")) { var s = document.createElement("span"); s.className = "md-hsweep"; s.setAttribute("aria-hidden", "true"); h.appendChild(s); setTimeout(function () { s.remove(); }, 1400); } }
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("#footer-links a"); if (!a) return; a.classList.add("md-tap"); setTimeout(function () { a.classList.remove("md-tap"); }, 900); }, true);
})();
/* Count clicks on "Listen on Spotify" in GoatCounter (shows up as "spotify-playlist-click") */
document.addEventListener("click", function (e) {
  var c = e.target.closest && e.target.closest(".listen-card"); if (!c) return;
  try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "spotify-playlist-click", title: "Listen on Spotify", event: true }); } catch (err) {}
}, true);
/* Sunset glass: follows the real sunset for the time of year on each visitor's own clock.
   Golden hour (1 hour before sunset) the glass warms; it stays warm through the night and cools in the hour after sunrise. */
(function () {
  var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  var LAT = /^Africa\/(Johannesburg|Maputo|Harare|Windhoek|Gaborone|Maseru|Mbabane)/.test(tz) ? -26
    : /^Africa\//.test(tz) ? 8
    : /^Australia\//.test(tz) ? -32 : /^Pacific\/(Auckland|Chatham)/.test(tz) ? -40
    : /^America\/(Sao_Paulo|Argentina|Buenos_Aires|Santiago|Montevideo|Asuncion)/.test(tz) ? -28
    : /^America\/(Bogota|Caracas|Lima|Guayaquil|Panama|Costa_Rica|Managua|Tegucigalpa|El_Salvador|Guatemala|Belize)/.test(tz) ? 8
    : /^Asia\/(Kolkata|Calcutta|Colombo|Dhaka|Bangkok|Ho_Chi_Minh|Saigon|Manila|Jakarta|Kuala_Lumpur|Singapore)/.test(tz) ? 14
    : /^America\/(Anchorage|Juneau)|^Europe\/(Oslo|Stockholm|Helsinki|Reykjavik)|^Atlantic\/Reykjavik/.test(tz) ? 60
    : /^Europe\//.test(tz) ? 50 : 35;
  function sun(now) {
    var y = now.getFullYear(), start = new Date(y, 0, 1), N = Math.floor((now - start) / 864e5) + 1;
    var dec = -23.44 * Math.cos(2 * Math.PI / 365 * (N + 10)) * Math.PI / 180, lat = LAT * Math.PI / 180;
    var c = -Math.tan(lat) * Math.tan(dec); c = Math.max(-1, Math.min(1, c));
    var half = Math.acos(c) * 180 / Math.PI / 15;
    var jan = new Date(y, 0, 1).getTimezoneOffset(), jul = new Date(y, 6, 1).getTimezoneOffset();
    var dst = (Math.max(jan, jul) - now.getTimezoneOffset()) / 60;
    var lon = /^Africa\/(Lagos|Porto-Novo|Douala|Libreville|Malabo|Niamey)/.test(tz) ? .75 : 0;
    return { rise: 12 - half + dst + lon, set: 12 + half + dst + lon };
  }
  function level() {
    var n = new Date(), h = n.getHours() + n.getMinutes() / 60, s = sun(n);
    if (h >= s.set - 1 && h < s.set) return h - (s.set - 1);
    if (h >= s.set || h < s.rise) return 1;
    if (h >= s.rise && h < s.rise + 1) return 1 - (h - s.rise);
    return 0;
  }
  function apply() { var d = level(), r = document.documentElement; r.style.setProperty("--d", d.toFixed(3)); r.classList.toggle("md-dusk", d > 0); }
  apply(); setInterval(apply, 60000);
})();
/* Material: a light layer inside the header glass for its reflections */
(function () { var h = document.querySelector(".site-header"); if (h && !h.querySelector(".md-glass-light")) { var l = document.createElement("span"); l.className = "md-glass-light"; l.setAttribute("aria-hidden", "true"); h.appendChild(l); } })();
/* Selected publications: pull the slim handle to move the list up or down; it carries on scrolling a second after you let go */
setTimeout(function () {
  document.querySelectorAll(".pub-split > .section").forEach(function (sec) {
    var list = sec.querySelector(".list"), vp = list && list.parentNode; if (!vp || vp === sec || sec.querySelector(".md-pull")) return;
    var anim = list.getAnimations ? list.getAnimations()[0] : null; if (!anim) return;
    var kf = anim.effect.getKeyframes(), from = new DOMMatrixReadOnly(kf[0].transform).m42, to = new DOMMatrixReadOnly(kf[kf.length - 1].transform).m42;
    var dur = anim.effect.getTiming().duration, pxPerMs = (to - from) / dur;
    var p = document.createElement("span"); p.className = "md-pull"; p.setAttribute("role", "slider"); p.setAttribute("aria-label", "Move the list up or down"); p.tabIndex = 0;
    p.innerHTML = '<span class="rail"></span><span class="grip"></span>'; sec.appendChild(p);
    function place() { p.style.top = (vp.offsetTop) + "px"; p.style.height = vp.offsetHeight + "px"; }
    place(); window.addEventListener("resize", place);
    var grip = p.querySelector(".grip"), y0 = null, t0 = 0, resume;
    function shift(dy) { var t = t0 + dy / pxPerMs; anim.currentTime = ((t % dur) + dur) % dur; var lim = vp.offsetHeight / 2 - 30; grip.style.transform = "translateY(" + Math.max(-lim, Math.min(lim, dy)) + "px)"; }
    function start(y) { clearTimeout(resume); clearTimeout(vp._r); anim.pause(); t0 = anim.currentTime || 0; y0 = y; p.classList.add("on"); }
    function end() { if (y0 === null) return; y0 = null; p.classList.remove("on"); grip.style.transform = ""; resume = setTimeout(function () { anim.play(); }, 1000); }
    p.addEventListener("pointerdown", function (e) { p.setPointerCapture(e.pointerId); start(e.clientY); e.preventDefault(); });
    p.addEventListener("pointermove", function (e) { if (y0 !== null) shift(e.clientY - y0); });
    p.addEventListener("pointerup", end); p.addEventListener("pointercancel", end);
    p.addEventListener("keydown", function (e) { if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return; e.preventDefault(); start(0); shift(e.key === "ArrowUp" ? -40 : 40); setTimeout(end, 120); });
    vp.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse" && p.classList.contains("on")) anim.pause(); });
  });
}, 60);
/* Latest: grab the moving line and pull or flick it left or right; it glides with momentum, then carries on a second after it settles */
(function () {
  var tries = 0, t = setInterval(function () {
    var strip = document.querySelector(".latest-strip"), run = strip && strip.querySelector(".lt-run"); tries++;
    if (!run) { if (tries > 60) clearInterval(t); return; } clearInterval(t);
    var view = strip.querySelector(".lt-view"), anim = run.getAnimations ? run.getAnimations()[0] : null; if (!anim) return;
    var x0 = null, t0 = 0, moved = false, resume, over = false, glide = 0, samples = [];
    function setW() { var s = run.querySelector(".lt-set"); return s ? s.getBoundingClientRect().width : 1; }
    function dur() { var d = anim.effect.getComputedTiming().duration; return typeof d === "number" ? d : 40000; }
    function moveBy(px) { var D = dur(), tm = (anim.currentTime || 0) - px * D / setW(); anim.currentTime = ((tm % D) + D) % D; }
    function stopGlide() { if (glide) { cancelAnimationFrame(glide); glide = 0; } }
    function hold() { clearTimeout(resume); stopGlide(); anim.pause(); }
    function later() { clearTimeout(resume); resume = setTimeout(function () { if (!over && x0 === null && !glide) anim.play(); }, 1000); }
    strip.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { over = true; if (!glide) hold(); } });
    strip.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { over = false; if (x0 === null && !glide) later(); } });
    view.addEventListener("pointerdown", function (e) { if (e.button) return; hold(); t0 = anim.currentTime || 0; x0 = e.clientX; moved = false; samples = [{ x: e.clientX, t: performance.now() }]; });
    view.addEventListener("pointermove", function (e) {
      if (x0 === null) return; var dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 6) { moved = true; view.classList.add("md-drag"); try { view.setPointerCapture(e.pointerId); } catch (err) {} }
      if (moved) { var D = dur(), tm = t0 - dx * D / setW(); anim.currentTime = ((tm % D) + D) % D; }
      samples.push({ x: e.clientX, t: performance.now() }); if (samples.length > 6) samples.shift();
    });
    function up() {
      if (x0 === null) return; x0 = null; view.classList.remove("md-drag");
      var a = samples[0], b = samples[samples.length - 1], v = 0;
      if (moved && b && a && b.t - a.t > 0 && performance.now() - b.t < 90) v = (b.x - a.x) / (b.t - a.t); /* px per ms */
      v = Math.max(-4, Math.min(4, v));
      if (Math.abs(v) > .15) {                       /* a flick: let it roll and slow down naturally */
        var last = performance.now();
        glide = requestAnimationFrame(function step(now) {
          var dt = Math.min(40, now - last); last = now;
          moveBy(v * dt); v *= Math.pow(.955, dt / 16.7);
          if (Math.abs(v) > .02) glide = requestAnimationFrame(step); else { glide = 0; later(); }
        });
      } else later();
    }
    view.addEventListener("pointerup", up); view.addEventListener("pointercancel", up);
    view.addEventListener("wheel", function (e) { var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0; if (!d) return; e.preventDefault(); hold(); moveBy(-d); later(); }, { passive: false });
    view.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  }, 250);
})();
/* ===== Step 29: the gallery is only as tall as the picture on show ===== */
(function () {
  function fit(track) {
    var slides = track.children, w = Math.max(1, track.clientWidth);
    var s = slides[Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / w)))];
    if (s) track.style.height = s.offsetHeight + 2 + "px";
  }
  function start() {
    [].forEach.call(document.querySelectorAll(".gallery .track"), function (track) {
      var f = function () { fit(track); };
      track.addEventListener("scroll", f, { passive: true });
      window.addEventListener("resize", f);
      if (window.ResizeObserver) { var ro = new ResizeObserver(f); [].forEach.call(track.children, function (c) { ro.observe(c); }); }
      [].forEach.call(track.querySelectorAll("img"), function (i) { i.addEventListener("load", f); });
      f(); setTimeout(f, 600); setTimeout(f, 2000);
    });
  }
  if (document.readyState === "complete") setTimeout(start, 400); else window.addEventListener("load", function () { setTimeout(start, 400); });
})();
/* ===== Step 32: every typed letter lands like a typewriter key ===== */
(function () {
  function fx(box, sel) {
    if (!box || !window.MutationObserver) return;
    var prev = 0;
    var mo = new MutationObserver(function () {
      var t = sel ? box.querySelector(sel) : box;
      if (!t || t.childNodes.length !== 1 || t.firstChild.nodeType !== 3) return;
      var s = t.firstChild.data, n = s.length, ok = n === prev + 1 && /\S/.test(s.slice(-1));
      prev = n;
      if (!ok) return;
      var sp = document.createElement("span");
      sp.className = "md-key"; sp.textContent = s.slice(-1);
      sp.style.setProperty("--r", (Math.random() * 3 - 1.5).toFixed(2) + "deg");
      sp.style.setProperty("--y", (Math.random() * 0.8).toFixed(2) + "px");
      t.firstChild.data = s.slice(0, -1); t.appendChild(sp); mo.takeRecords();
    });
    mo.observe(box, { childList: true, characterData: true, subtree: true });
  }
  window.mdKeyFx = fx;
  fx(document.getElementById("intro"), ".a");
})();
/* ===== Step 35: the Sankofa tray and the one-page reading mode ===== */
(function () {
  if (window.self !== window.top) return;                       // not inside the long page itself
  var wrap = document.querySelector(".site-footer .wrap"), main = document.querySelector("main"), base = document.body.getAttribute("data-base") || "";
  if (!wrap || !main) return;
  var PAGES = ["home", "poetry", "visual-art", "photography", "off-the-page", "about"], on = false, started = false, box = null, frames = [], seen = false;
  try { seen = sessionStorage.getItem("md-sk-seen") === "1"; } catch (e) {}
  var sk = document.createElement("div");
  sk.className = "md-sk";
  var BIRD = '<svg viewBox="0 0 320 300" aria-hidden="true"><g fill="none" stroke="#899D76" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M96 176 C92 136 124 116 168 118 C214 120 244 148 246 178 C248 210 216 230 172 230 C128 230 100 212 96 176 Z" fill="#E1D3C1"/><path d="M244 170 L298 144 L282 176 L304 198 L246 194"/>' +
    '<path d="M132 182 C158 158 200 158 230 180"/><path d="M142 196 C164 180 196 180 218 196"/><path d="M104 160 C82 120 96 66 146 52"/><path d="M128 140 C114 112 122 88 150 84"/>' +
    '<circle cx="160" cy="68" r="20" fill="#E1D3C1"/><path d="M178 60 L206 78 L176 80"/><path d="M150 230 L144 270 M136 270 L156 270"/><path d="M188 230 L188 270 M180 270 L200 270"/></g>' +
    '<ellipse cx="216" cy="94" rx="11" ry="14" fill="#899D76"/></svg>';
  sk.innerHTML =
    '<div class="md-sk-tray" id="md-sk-tray" role="region" aria-label="Reading options">' +
    '<button class="md-sk-go" type="button"><span class="md-sk-pg" aria-hidden="true"></span><span class="md-sk-t">Read as one page</span></button></div>' +
    '<button class="md-sk-btn" type="button" aria-expanded="false" aria-controls="md-sk-tray" aria-label="Reading options">' + BIRD + '</button>';
  wrap.appendChild(sk);
  // it shows itself when the reader scrolls down to the footer, and tucks away again when they leave
  function shown(v) {
    if (v) { sk.classList.add("show"); if (!seen) { seen = true; sk.classList.add("pulse"); try { sessionStorage.setItem("md-sk-seen", "1"); } catch (e) {} } }
    else { sk.classList.remove("show"); sk.classList.remove("open"); }
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { shown(es[0].isIntersecting); }, { threshold: 0.4 }).observe(wrap);
  else shown(true);
  var btn = sk.querySelector(".md-sk-btn"), go = sk.querySelector(".md-sk-go"), lab = sk.querySelector(".md-sk-t");
  function tray(o) { sk.classList.toggle("open", o); btn.setAttribute("aria-expanded", o ? "true" : "false"); }
  btn.addEventListener("click", function (e) { e.stopPropagation(); btn.classList.remove("glow"); void btn.offsetWidth; btn.classList.add("glow"); tray(!sk.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (!sk.contains(e.target)) tray(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") tray(false); });

  function total() { var h = 0; frames.forEach(function (f) { h += f.offsetHeight + 57; }); return h; }
  function size(f) { try { var d = f.contentDocument, h = Math.max(d.body.scrollHeight, d.documentElement.scrollHeight); if (h) f.style.height = h + "px"; } catch (e) {} if (box && on) box.style.maxHeight = total() + 400 + "px"; }
  function prep(f) {
    try {
      var d = f.contentDocument, st = d.createElement("style"), bs = d.createElement("base");
      st.textContent = "html,body{background:transparent!important;overflow:hidden!important}body::before,body::after{display:none!important}.site-header,.site-footer,.skip-link,.md-sk{display:none!important}body{padding-top:0!important;margin-top:0!important}";
      bs.target = "_top"; d.head.appendChild(st); d.head.appendChild(bs);
      if (window.ResizeObserver) new ResizeObserver(function () { size(f); }).observe(d.body);
      [].forEach.call(d.images, function (i) { i.addEventListener("load", function () { size(f); }); });
    } catch (e) {}
    size(f); setTimeout(function () { size(f); }, 700); setTimeout(function () { size(f); }, 2200);
  }
  function enter() {
    on = true; started = false; sk.classList.add("md-one-on"); document.body.classList.add("md-one-on"); lab.textContent = "Back to pages";
    box = document.createElement("section"); box.className = "md-one"; box.setAttribute("aria-label", "All pages as one");
    PAGES.forEach(function (p, i) {
      if (i) { var s = document.createElement("div"); s.className = "md-one-sep"; s.setAttribute("aria-hidden", "true"); box.appendChild(s); }
      var f = document.createElement("iframe"); f.className = "md-one-frame"; f.title = p.replace(/-/g, " "); f.setAttribute("scrolling", "no");
      f.style.setProperty("--rot", (i % 2 ? 1.4 : -1.4) + "deg"); f.addEventListener("load", function () { prep(f); begin(); setTimeout(function () { if (!on) return; f.classList.add("in"); if (f.previousSibling && f.previousSibling.classList) f.previousSibling.classList.add("in"); }, 250 + i * 170); }); f.src = base + p + "/index.html"; frames.push(f); box.appendChild(f);
    });
    main.parentNode.insertBefore(box, main.nextSibling);
    setTimeout(begin, 2600);                                     // safety: start even if a page is slow
  }
  function begin() {
    if (started || !on) return; started = true;
    main.style.maxHeight = main.offsetHeight + "px"; void main.offsetHeight;
    main.classList.add("md-away"); box.style.maxHeight = "2400px"; void box.offsetHeight; box.classList.add("open");
    setTimeout(function () { if (!on || !box) return; var top = box.getBoundingClientRect().top + window.pageYOffset - 90; window.scrollTo({ top: Math.max(0, top), behavior: "smooth" }); }, 450);
  }
  function leave() {
    on = false; sk.classList.remove("md-one-on"); document.body.classList.remove("md-one-on"); lab.textContent = "Read as one page";
    var b = box; box = null; frames = [];
    var items = [].slice.call(b.children).reverse(), n = items.length;
    b.classList.add("out");
    items.forEach(function (el, k) { setTimeout(function () { el.classList.remove("in"); }, k * 90); });
    setTimeout(function () {
      b.classList.remove("open"); b.style.maxHeight = "0px";
      main.classList.remove("md-away"); main.style.maxHeight = main.scrollHeight + "px";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, n * 90 + 250);
    setTimeout(function () { main.style.maxHeight = ""; if (b.parentNode) b.parentNode.removeChild(b); }, n * 90 + 1350);
  }
  go.addEventListener("click", function () { tray(false); if (on) leave(); else enter(); });
})();
/* ===== Step 36: swipe or drag to turn between pages ===== */
(function () {
  if (window.self !== window.top) return;
  var PAGES = ["home", "poetry", "visual-art", "photography", "off-the-page", "about"];
  var m = location.pathname.match(/\/(home|poetry|visual-art|photography|off-the-page|about)\/(?:index\.html)?$/);
  var main = document.querySelector("main"), foot = document.querySelector(".site-footer");
  if (!m || !main) return;
  var idx = PAGES.indexOf(m[1]), base = document.body.getAttribute("data-base") || "../", els = [main, foot].filter(Boolean);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches, doc = document.documentElement;
  var shade = document.createElement("div"); shade.className = "md-flip-shade"; shade.setAttribute("aria-hidden", "true"); document.body.appendChild(shade);
  function url(i) { return base + PAGES[i] + "/index.html"; }

  // the page we arrive on settles into place from the side we came from
  try {
    var f = sessionStorage.getItem("md-flip");
    if (f) { sessionStorage.removeItem("md-flip"); var o = JSON.parse(f);
      if (Date.now() - o.t < 4000 && !reduce) { var c = o.d > 0 ? "md-in-r" : "md-in-l"; doc.classList.add(c); setTimeout(function () { doc.classList.remove(c); }, 750); } }
  } catch (e) {}
  setTimeout(function () { [idx - 1, idx + 1].forEach(function (i) { if (i >= 0 && i < PAGES.length) { var l = document.createElement("link"); l.rel = "prefetch"; l.href = url(i); document.head.appendChild(l); } }); }, 1500);

  var BLOCK = ".track,.carousel,.gallery,.lt-view,.latest-strip,.md-pull,.pub-split,.md-one,.portrait-carousel,iframe,video,input,textarea,select,button,a,.an-card,.an-hanger,.site-header,.site-nav,.md-sk";
  var WBLOCK = ".track,.carousel,.gallery,.lt-view,.latest-strip,.md-pull,.pub-split,.md-one,.portrait-carousel,iframe,video,.an-card";
  function busy() { return document.body.classList.contains("md-one-on"); }
  function ownText(el) { for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.data)) return true; return false; }

  function put(dx) {
    var w = window.innerWidth || 1, edge = (dx > 0 && idx === 0) || (dx < 0 && idx === PAGES.length - 1), d = edge ? dx * 0.22 : dx, p = d / w;
    els.forEach(function (e) { e.style.transition = "none"; e.style.transformOrigin = d < 0 ? "0% 50%" : "100% 50%"; e.style.transform = "perspective(1400px) translateX(" + (d * 0.85) + "px) rotateY(" + (-p * 14) + "deg)"; e.style.opacity = String(1 - Math.min(0.55, Math.abs(p) * 0.6)); });
    shade.className = "md-flip-shade " + (d < 0 ? "r" : "l"); shade.style.transition = "none"; shade.style.opacity = String(Math.min(1, Math.abs(p) * 2.2));
  }
  function rest() {
    els.forEach(function (e) { e.style.transition = "transform .38s cubic-bezier(.2,.9,.25,1), opacity .3s"; e.style.transform = ""; e.style.opacity = ""; });
    shade.style.transition = "opacity .25s"; shade.style.opacity = "0";
    setTimeout(function () { els.forEach(function (e) { e.style.transition = ""; e.style.transformOrigin = ""; }); }, 450);
  }
  function go(dir) {
    var ni = idx + dir;
    if (ni < 0 || ni >= PAGES.length) { rest(); return; }
    if (reduce) { location.href = url(ni); return; }
    try { sessionStorage.setItem("md-flip", JSON.stringify({ d: dir, t: Date.now() })); } catch (e) {}
    els.forEach(function (e) { e.style.transition = "transform .3s cubic-bezier(.5,0,.9,.5), opacity .28s"; e.style.transform = "perspective(1400px) translateX(" + (-dir * window.innerWidth * 0.9) + "px) rotateY(" + (dir * 14) + "deg)"; e.style.opacity = "0"; });
    shade.style.transition = "opacity .3s"; shade.style.opacity = "1";
    setTimeout(function () { location.href = url(ni); }, 290);
  }
  function settle(dx, dt) {
    var v = dx / Math.max(1, dt);
    if (Math.abs(dx) > window.innerWidth * 0.28 || (Math.abs(dx) > 60 && Math.abs(v) > 0.5)) go(dx < 0 ? 1 : -1); else rest();
  }
  window.addEventListener("pageshow", function (e) { if (e.persisted) { els.forEach(function (x) { x.style.transition = x.style.transform = x.style.opacity = ""; }); shade.style.opacity = "0"; } });

  // fingers
  var t0 = null, tOn = false;
  document.addEventListener("touchstart", function (e) {
    t0 = null; tOn = false;
    if (busy() || e.touches.length !== 1) return;
    var t = e.touches[0]; if (t.clientX < 24 || t.clientX > window.innerWidth - 24) return;
    if (e.target.closest && e.target.closest(BLOCK)) return;
    t0 = { x: t.clientX, y: t.clientY, t: Date.now() };
  }, { passive: true });
  document.addEventListener("touchmove", function (e) {
    if (!t0) return; var t = e.touches[0], dx = t.clientX - t0.x, dy = t.clientY - t0.y;
    if (!tOn) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { t0 = null; return; } if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.6) tOn = true; else return; }
    if (e.cancelable) e.preventDefault(); put(dx - (dx > 0 ? 14 : -14));
  }, { passive: false });
  function tEnd(e) { if (!t0 || !tOn) { t0 = null; return; } var t = (e.changedTouches && e.changedTouches[0]) || { clientX: t0.x }; settle(t.clientX - t0.x, Date.now() - t0.t); t0 = null; tOn = false; }
  document.addEventListener("touchend", tEnd, { passive: true });
  document.addEventListener("touchcancel", function () { if (tOn) rest(); t0 = null; tOn = false; }, { passive: true });

  // mouse: drag on empty page space (never on text, links or pictures)
  var m0 = null, mOn = false, swallow = false;
  document.addEventListener("mousedown", function (e) {
    m0 = null; mOn = false;
    if (e.button !== 0 || busy()) return; var el = e.target;
    if (!el.closest || el.closest(BLOCK) || !/^(MAIN|BODY|HTML|SECTION|DIV|ARTICLE|FOOTER|UL|H1|H2)$/.test(el.tagName) || ownText(el)) return;
    m0 = { x: e.clientX, y: e.clientY, t: Date.now() };
  });
  document.addEventListener("mousemove", function (e) {
    if (!m0) return; var dx = e.clientX - m0.x, dy = e.clientY - m0.y;
    if (!mOn) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { m0 = null; return; } if (Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * 1.6) { mOn = true; document.body.classList.add("md-flipping"); var s = window.getSelection && window.getSelection(); if (s && s.removeAllRanges) s.removeAllRanges(); } else return; }
    put(dx - (dx > 0 ? 16 : -16));
  });
  document.addEventListener("mouseup", function (e) {
    if (!m0) return; var dx = e.clientX - m0.x, dt = Date.now() - m0.t, on = mOn; m0 = null; mOn = false; document.body.classList.remove("md-flipping");
    if (on) { swallow = true; setTimeout(function () { swallow = false; }, 50); settle(dx, dt); }
  });
  document.addEventListener("click", function (e) { if (swallow) { e.preventDefault(); e.stopPropagation(); } }, true);

  // trackpad: two fingers sideways
  var acc = 0, idle = null, lock = false;
  window.addEventListener("wheel", function (e) {
    if (busy() || lock || e.ctrlKey) return;
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.4 || Math.abs(e.deltaX) < 2) return;
    if (!acc && e.target.closest && e.target.closest(WBLOCK)) return;      // judged once, where the gesture starts
    e.preventDefault(); acc += e.deltaX; put(-acc * 0.6);
    clearTimeout(idle); idle = setTimeout(function () { if (!lock) rest(); acc = 0; }, 170);
    if (Math.abs(acc) > 150) { lock = true; var d = acc > 0 ? 1 : -1; acc = 0; clearTimeout(idle); go(d); setTimeout(function () { lock = false; }, 1200); }
  }, { passive: false });
})();
/* Step 38: news drawer (posts from js/data/drawer.json, edited in MD Studio) and home tiles removed. */
(function () {
  if (window.self !== window.top) return;
  var css = document.createElement("style");
  css.textContent =
".md-dw-tab{position:fixed;right:0;top:58%;z-index:60;width:30px;height:70px;border:0;padding:0;cursor:pointer;border-radius:16px 0 0 16px;background:linear-gradient(180deg,#E7DDCF,#E8DFD0);box-shadow:inset 0 1.5px 0 #fff,inset 1.5px 0 0 rgba(255,255,255,.7),-4px 6px 14px -6px rgba(50,55,45,.35);transform:translateX(34px);transition:transform .7s cubic-bezier(.2,.8,.2,1),width .25s ease}" +
".md-dw-tab.show{transform:none}.md-dw-tab:hover{width:34px}" +
".md-dw-tab i{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#A9C191,#7B8F67);box-shadow:0 0 0 2px rgba(255,255,255,.7),0 0 6px rgba(118,148,90,.4);opacity:.55}" +
".md-dw-tab.new i{opacity:1;animation:mdDwPulse 2.2s ease-in-out infinite}" +
"@keyframes mdDwPulse{0%,100%{box-shadow:0 0 0 2px rgba(255,255,255,.7),0 0 6px 1px rgba(118,148,90,.45)}50%{box-shadow:0 0 0 2px rgba(255,255,255,.7),0 0 16px 6px rgba(118,148,90,.8)}}" +
".md-dw{position:fixed;right:0;top:50%;z-index:61;width:min(340px,86vw);max-height:78vh;overflow:auto;box-sizing:border-box;padding:28px 28px 26px;border-radius:22px 0 0 22px;background:linear-gradient(180deg,#E4D8C8,#E7DECE);box-shadow:inset 0 1.5px 0 #fff,inset 0 0 0 1px rgba(255,255,255,.4),-14px 16px 34px -12px rgba(50,55,45,.45);transform:translate(105%,-50%);transition:transform .6s cubic-bezier(.2,.8,.2,1);visibility:hidden}" +
".md-dw.open{transform:translate(0,-50%);visibility:visible}" +
".md-dw h3{margin:0 0 12px;font:400 24px/1.2 'EB Garamond Deep','EB Garamond',serif;color:#6E815D}" +
".md-dw p{margin:0 0 14px;font:400 18px/1.55 'EB Garamond Deep','EB Garamond',serif;color:#3a2a1c;white-space:pre-line}" +
".md-dw a{display:inline-block;font:500 12px Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#3a2a1c;text-decoration:none;border-bottom:2px solid #899D76;padding-bottom:3px}" +
"body .tiles{display:none!important}" +
".md-dw img{display:block;width:100%;max-height:36vh;object-fit:cover;border-radius:12px;margin:0 0 16px;box-shadow:0 8px 16px -10px rgba(50,55,45,.5)}" +
".md-dw-nav{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:20px;font:500 12px Inter,sans-serif;letter-spacing:.12em;color:#7a5a3c}" +
".md-dw-nav button{width:34px;height:34px;border:0;border-radius:50%;cursor:pointer;font-size:20px;line-height:1;color:#6E815D;background:linear-gradient(180deg,#E7DDCF,#E8DFD0);box-shadow:inset 0 1.5px 0 #fff,0 4px 8px -4px rgba(50,55,45,.4)}" +
".md-dw-x{position:absolute;right:14px;top:10px;border:0;background:none;font-size:24px;line-height:1;color:#6E815D;cursor:pointer}";
  document.head.appendChild(css);

  fetch("/js/data/drawer.json?v=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    var PG = { "home": "home", "poetry": "poetry", "visual-art": "visual_art", "photography": "photography", "off-the-page": "off_the_page", "about": "about" }, seg = location.pathname.split("/").filter(Boolean)[0] || "", posts = (d && PG[seg] && d[PG[seg]]) || [];
    posts = posts.filter(function (q) { return q && (q.message || q.image || q.title); });
    if (!posts.length) return;
    function pid(q) { return String(q.id || q.title || q.message || q.image); }
    var seen = [];
    try { seen = JSON.parse(localStorage.getItem("md-drawer-seen") || "[]"); } catch (e) {}
    function unseen() { return posts.some(function (q) { return seen.indexOf(pid(q)) < 0; }); }
    var tab = document.createElement("button");
    tab.className = "md-dw-tab" + (unseen() ? " new" : "");
    tab.setAttribute("aria-label", "News from Martins"); tab.innerHTML = "<i></i>";
    var box = document.createElement("div");
    box.className = "md-dw"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "News from Martins");
    document.body.appendChild(tab); document.body.appendChild(box);
    ["touchstart", "mousedown", "wheel"].forEach(function (t) { box.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
    var cur = 0;
    function mark(q) {
      if (seen.indexOf(pid(q)) < 0) { seen.push(pid(q)); try { localStorage.setItem("md-drawer-seen", JSON.stringify(seen.slice(-200))); } catch (e) {} }
      if (!unseen()) tab.classList.remove("new");
    }
    function draw() {
      var q = posts[cur]; box.innerHTML = "";
      var x = document.createElement("button"); x.className = "md-dw-x"; x.setAttribute("aria-label", "Close"); x.innerHTML = "&times;"; x.onclick = shut; box.appendChild(x);
      if (q.image) { var im = document.createElement("img"); im.alt = q.alt || q.title || ""; im.src = /^(https?:)?\//.test(q.image) ? q.image : "/" + q.image; box.appendChild(im); }
      if (q.title) { var h = document.createElement("h3"); h.textContent = q.title; box.appendChild(h); }
      if (q.message) { var p = document.createElement("p"); p.textContent = q.message; box.appendChild(p); }
      if (q.link_url) { var a = document.createElement("a"); a.href = q.link_url; a.textContent = q.link_text || "Open"; box.appendChild(a); }
      if (posts.length > 1) {
        var nv = document.createElement("div"); nv.className = "md-dw-nav";
        var b1 = document.createElement("button"); b1.innerHTML = "&#8249;"; b1.setAttribute("aria-label", "Previous");
        var b2 = document.createElement("button"); b2.innerHTML = "&#8250;"; b2.setAttribute("aria-label", "Next");
        var c = document.createElement("span"); c.textContent = (cur + 1) + " / " + posts.length;
        b1.onclick = function () { cur = (cur - 1 + posts.length) % posts.length; draw(); };
        b2.onclick = function () { cur = (cur + 1) % posts.length; draw(); };
        nv.appendChild(b1); nv.appendChild(c); nv.appendChild(b2); box.appendChild(nv);
      }
      mark(q);
    }
    setTimeout(function () { tab.classList.add("show"); }, 1800);
    function shut() { box.classList.remove("open"); }
    tab.addEventListener("click", function (e) {
      e.stopPropagation();
      if (box.classList.toggle("open")) {
        cur = 0; for (var k = 0; k < posts.length; k++) { if (seen.indexOf(pid(posts[k])) < 0) { cur = k; break; } }
        draw();
      }
    });
    document.addEventListener("click", function (e) { if (box.classList.contains("open") && e.target.isConnected && !box.contains(e.target)) shut(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") shut(); });
  }).catch(function () {});
})();
/* ===== Step 69: the news tab is glassy sage, and three gold vines run around it when there is something new ===== */
(function () {
  var css = ":root:root body .md-dw-tab{width:32px !important;border-radius:16px 0 0 16px !important;overflow:visible;" +
    "background:radial-gradient(130% 46% at 55% -6%,rgba(255,255,255,.95),rgba(255,255,255,.42) 48%,rgba(255,255,255,0) 72%),linear-gradient(108deg,rgba(255,255,255,0) 18%,rgba(255,255,255,.34) 27%,rgba(255,255,255,.05) 38%,rgba(255,255,255,0) 40%),radial-gradient(100% 38% at 50% 106%,rgba(222,242,198,.7),rgba(222,242,198,0) 72%),linear-gradient(180deg,#CFE0BC 0%,#A9C092 28%,#88A173 62%,#6F8A5D 100%) !important;" +
    "-webkit-backdrop-filter:blur(3px) saturate(1.4);backdrop-filter:blur(3px) saturate(1.4);" +
    "box-shadow:inset 0 1.5px 0 rgba(255,255,255,1),inset 1.5px 0 0 rgba(255,255,255,.75),inset 0 -1.5px 0 rgba(48,72,40,.55),inset 0 -11px 14px -9px rgba(52,78,42,.6),inset 0 0 0 1px rgba(255,255,255,.18),0 0 0 .5px rgba(255,255,255,.5),-5px 9px 16px -8px rgba(40,52,36,.5) !important}" +
    ":root:root body .md-dw-tab.new{box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 1.5px 0 0 rgba(255,255,255,.6),inset 0 -9px 12px -8px rgba(62,86,52,.55),-4px 8px 14px -8px rgba(50,55,45,.4),0 0 6px 0 rgba(150,178,120,.25) !important;animation:mdTabGlow 11s ease-in-out infinite}" +
    ".md-dw-tab:hover{width:36px !important}" +
    ":root:root body .md-dw-tab i{z-index:2;width:10px;height:10px;background:radial-gradient(circle at 35% 30%,#fff 0 14%,#F4EEDF 38%,#CFC6AE 100%);box-shadow:0 0 0 1.5px rgba(212,175,120,.9),0 1px 2px rgba(50,60,40,.45);opacity:.9}" +
    "@keyframes mdDwPearl{0%,100%{box-shadow:0 0 0 1.5px rgba(212,175,120,.9),0 0 5px 1px rgba(255,248,225,.6),0 1px 2px rgba(50,60,40,.45)}50%{box-shadow:0 0 0 1.5px rgba(226,190,128,1),0 0 13px 4px rgba(255,244,210,.95),0 1px 2px rgba(50,60,40,.45)}}" +
    ":root:root body .md-dw-tab i{display:none !important}" +
    ".md-dw-vines{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;opacity:0;transition:opacity .6s ease}" +
    ".md-dw-tab.new .md-dw-vines{opacity:1}" +
    ".md-dw-vines .v{fill:none;stroke:#EBD39A;stroke-linecap:round;stroke-linejoin:round}" +
    ".md-dw-vines .st{stroke-width:.7;stroke-dasharray:1;stroke-dashoffset:1}" +
    ".md-dw-vines .lf{stroke-width:.4;fill:#EBD39A;fill-opacity:.35;opacity:0;transform-box:fill-box;transform-origin:var(--ox) var(--oy);transform:scale(.2)}" +
    ".md-dw-vines .tn{stroke-width:.4;stroke-dasharray:1;stroke-dashoffset:1}" +
    ".md-dw-tab.new .md-dw-vines .st,.md-dw-tab.new .md-dw-vines .tn{animation:mdDraw 1.9s cubic-bezier(.4,.1,.3,1) both}" +
    ".md-dw-tab.new .md-dw-vines .lf{animation:mdPop .6s ease-out both,mdLeafShim 11s linear infinite;animation-delay:var(--pd),var(--sd)}" +
    "@keyframes mdDraw{to{stroke-dashoffset:0}}@keyframes mdPop{to{opacity:1;transform:scale(1)}}" +
    ".md-dw-vines .sh{fill:none;stroke:#FFF4D0;stroke-width:1.15;stroke-linecap:round;stroke-dasharray:.13 1.3;stroke-dashoffset:.13;opacity:0;filter:drop-shadow(0 0 2px #FFF0B8) drop-shadow(0 0 5px rgba(255,236,170,.9))}" +
    ".md-dw-tab.new .md-dw-vines .sh{opacity:1;animation:mdShim 11s linear infinite}" +
    "@keyframes mdShim{0%{stroke-dashoffset:.13}11%{stroke-dashoffset:-1}11.1%,17%{stroke-dashoffset:.13}28%{stroke-dashoffset:-1}28.1%,34%{stroke-dashoffset:.13}45%,100%{stroke-dashoffset:-1}}" +
    "@keyframes mdLeafShim{0%,100%{fill-opacity:.35;stroke:#EBD39A}2%{fill-opacity:1;stroke:#FFF4D0}5%{fill-opacity:.35;stroke:#EBD39A}17%{fill-opacity:.35}19%{fill-opacity:1;stroke:#FFF4D0}22%{fill-opacity:.35;stroke:#EBD39A}34%{fill-opacity:.35}36%{fill-opacity:1;stroke:#FFF4D0}39%{fill-opacity:.35;stroke:#EBD39A}}" +
    "@keyframes mdTabGlow{0%,100%{box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 1.5px 0 0 rgba(255,255,255,.6),inset 0 -9px 12px -8px rgba(62,86,52,.55),-4px 8px 14px -8px rgba(50,55,45,.4),0 0 4px 0 rgba(150,178,120,.2)}6%,23%,40%{box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 1.5px 0 0 rgba(255,255,255,.6),inset 0 0 14px 1px rgba(255,246,205,.45),-4px 8px 14px -8px rgba(50,55,45,.4),0 0 16px 3px rgba(170,200,130,.7)}12%,29%,46%{box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 1.5px 0 0 rgba(255,255,255,.6),inset 0 -9px 12px -8px rgba(62,86,52,.55),-4px 8px 14px -8px rgba(50,55,45,.4),0 0 4px 0 rgba(150,178,120,.2)}}" +
    "@media (prefers-reduced-motion:reduce){.md-dw-tab.new,.md-dw-tab.new .md-dw-vines,.md-dw-tab.new .md-dw-vines *{animation:none !important}.md-dw-vines .st,.md-dw-vines .tn{stroke-dashoffset:0}.md-dw-vines .lf{opacity:1;transform:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  function f(n) { return n.toFixed(2); }
  function wreath(R, sc, rot, dly, N, step, shd) {
    var cx = 16, cy = 35, out = "", k, j;
    for (k = 0; k < 3; k++) {
      var a0 = k * 2.0944 + rot, span = 1.82, pts = [], leaves = "", d, delay = dly + k * .55;
      for (j = 0; j <= N; j++) {
        var t = j / N, a = a0 + span * t, r = R + 1.0 * sc * Math.sin(t * 15 + k * 2) * (1 - .3 * t);
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, a, r]);
      }
      d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
      for (j = 1; j < pts.length - 1; j++) d += "Q" + f(pts[j][0]) + " " + f(pts[j][1]) + " " + f((pts[j][0] + pts[j + 1][0]) / 2) + " " + f((pts[j][1] + pts[j + 1][1]) / 2);
      for (j = 4; j < N - 2; j += step) {
        var p = pts[j], side = sc < 1 ? 1 : (((j / step) | 0) % 2 ? 1 : -1), ta = p[2] + Math.PI / 2, nx = Math.cos(p[2]) * side, ny = Math.sin(p[2]) * side, tx = Math.cos(ta), ty = Math.sin(ta), L = 3.6 * sc, W = 1.3 * sc;
        var ex = p[0] + nx * L * .8 + tx * L * .6, ey = p[1] + ny * L * .8 + ty * L * .6;
        leaves += '<path class="lf" d="M' + f(p[0]) + " " + f(p[1]) + "C" + f(p[0] + nx * W * 1.6 + tx * 0) + " " + f(p[1] + ny * W * 1.6) + " " + f(ex - nx * 1.1 * sc - tx * 2 * sc) + " " + f(ey - ny * 1.1 * sc - ty * 2 * sc) + " " + f(ex) + " " + f(ey) + "C" + f(ex - nx * 2.2 + tx * .4) + " " + f(ey - ny * 2.2 + ty * .4) + " " + f(p[0] - nx * .2 + tx * 1.4) + " " + f(p[1] - ny * .2 + ty * 1.4) + " " + f(p[0]) + " " + f(p[1]) + 'Z" style="--ox:' + f(p[0]) + "px;--oy:" + f(p[1]) + "px;--pd:" + f(delay + 1.9 * j / N + .1) + "s;--sd:" + f(shd + k * .1 + 1.0 * j / N) + 's"/>';
      }
      var e = pts[N], ca = e[2] + Math.PI / 2, curl = "M" + f(e[0]) + " " + f(e[1]) + "C" + f(e[0] + Math.cos(ca) * 2.2 * sc) + " " + f(e[1] + Math.sin(ca) * 2.2 * sc) + " " + f(e[0] + (Math.cos(ca) * 2.6 + Math.cos(e[2]) * 2) * sc) + " " + f(e[1] + (Math.sin(ca) * 2.6 + Math.sin(e[2]) * 2) * sc) + " " + f(e[0] + (Math.cos(ca) * 1.2 + Math.cos(e[2]) * 1.8) * sc) + " " + f(e[1] + (Math.sin(ca) * 1.2 + Math.sin(e[2]) * 1.8) * sc);
      out += '<g class="v"><path class="st" pathLength="1" d="' + d + '" style="animation-delay:' + f(delay) + 's"/>' + leaves + '<path class="tn" pathLength="1" d="' + curl + '" style="animation-delay:' + f(delay + 1.7) + 's"/><path class="sh" pathLength="1" d="' + d + '" style="animation-delay:' + f(shd + k * .1) + 's"/></g>';
    }
    return out;
  }
  function dress(tab) {
    if (tab.querySelector(".md-dw-vines")) return;
    tab.insertAdjacentHTML("beforeend", '<svg class="md-dw-vines" viewBox="0 0 32 70" aria-hidden="true">' + wreath(11, 1, .12, 0, 46, 7, 1.0) + wreath(6.9, .5, .9, .35, 32, 6, .5) + wreath(3.1, .24, 2.1, .7, 20, 5, 0) + "</svg>");
  }
  function look() { var t = document.querySelector(".md-dw-tab"); if (t) { dress(t); return true; } return false; }
  if (!look()) { var mo = new MutationObserver(function () { if (look()) mo.disconnect(); }); mo.observe(document.documentElement, { childList: true, subtree: true }); }
})();
/* ===== Step 70: the gold vines always stay on the tab; they only glow while something is unread ===== */
(function () {
  var st = document.createElement("style");
  st.textContent = ".md-dw-vines{opacity:1 !important;transition:none !important}" +
    ".md-dw-vines .st,.md-dw-vines .tn{stroke-dashoffset:0 !important}" +
    ".md-dw-vines .lf{opacity:1 !important;transform:none !important}" +
    ".md-dw-tab:not(.new) .md-dw-vines .sh{opacity:0 !important}";
  document.head.appendChild(st);
})();
/* Step 74: calmer gestures. Page-flip swipes now need a clearly deliberate sideways movement, so scrolling and touching pictures no longer flips to the next page by accident. */
(function () {
  var st = null;
  window.addEventListener("wheel", function (e) {
    if (e.ctrlKey) return;
    var ax = Math.abs(e.deltaX), ay = Math.abs(e.deltaY);
    if (ax > ay * 1.4 && ax <= ay * 3.2 && !e.target.closest(".track,.carousel,.gallery,.lt-view,.latest-strip,.portrait-carousel")) e.stopImmediatePropagation();
  }, { capture: true, passive: true });
  window.addEventListener("touchstart", function (e) { st = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, on: false } : null; }, { capture: true, passive: true });
  window.addEventListener("touchmove", function (e) {
    if (!st) return;
    if (!st.on) {
      var dx = e.touches[0].clientX - st.x, dy = e.touches[0].clientY - st.y;
      if (Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(dy) * 2.8) st.on = true; else { e.stopImmediatePropagation(); return; }
    }
  }, { capture: true, passive: true });
  window.addEventListener("mousedown", function (e) { e.stopImmediatePropagation(); }, true);
})();
/* Step 79: the handle on Selected publications stays exactly where you leave it, and the list stays put so you can read it. */
setTimeout(function () {
  document.querySelectorAll(".md-pull").forEach(function (p) {
    var sec = p.parentNode, list = sec.querySelector(".list"), vp = list && list.parentNode, anim = list && list.getAnimations ? list.getAnimations()[0] : null, grip = p.querySelector(".grip");
    if (!anim || !vp || !grip) return;
    var kf = anim.effect.getKeyframes(), from = new DOMMatrixReadOnly(kf[0].transform).m42, to = new DOMMatrixReadOnly(kf[kf.length - 1].transform).m42;
    var dur = anim.effect.getTiming().duration, pxPerMs = (to - from) / dur, off = 0, base = 0, y0 = null, t0 = 0;
    function lim() { return vp.offsetHeight / 2 - 30; }
    function put(v) { off = Math.max(-lim(), Math.min(lim(), v)); grip.style.transform = "translateY(" + off + "px)"; }
    p.addEventListener("pointerdown", function (e) { e.stopImmediatePropagation(); e.preventDefault(); try { p.setPointerCapture(e.pointerId); } catch (x) {} anim.pause(); t0 = anim.currentTime || 0; y0 = e.clientY; base = off; p.classList.add("on"); }, true);
    p.addEventListener("pointermove", function (e) { if (y0 === null) return; e.stopImmediatePropagation(); var dy = e.clientY - y0; anim.currentTime = (((t0 + dy / pxPerMs) % dur) + dur) % dur; put(base + dy); }, true);
    function up(e) { if (y0 === null) return; e.stopImmediatePropagation(); y0 = null; p.classList.remove("on"); }
    p.addEventListener("pointerup", up, true); p.addEventListener("pointercancel", up, true);
  });
}, 600);
/* Step 83: the two arrows and the counter under the galleries are replaced by a sunken strip of small pictures above each gallery. Tap one to go to it. */
(function () {
  var st = document.createElement("style");
  st.textContent =
    ".carousel .car-nav{display:none !important}" +
    ".md-strip{display:flex;gap:8px;align-items:flex-end;width:fit-content;max-width:calc(100% - 8px);margin:4px auto 18px;padding:10px 11px 8px;border-radius:14px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;touch-action:pan-x;" +
    "background:linear-gradient(180deg,rgba(104,124,86,.22),rgba(255,255,255,.26) 55%,rgba(255,255,255,.5));" +
    "box-shadow:inset 0 2px 4px rgba(64,80,52,.34),inset 1.5px 0 3px rgba(64,80,52,.2),inset 0 -1px 0 rgba(255,255,255,.95),0 1px 0 rgba(255,255,255,.75)}" +
    ".md-strip::-webkit-scrollbar{display:none}" +
    ".md-strip{cursor:grab;overscroll-behavior-x:contain;-webkit-user-select:none;user-select:none}.md-strip.md-drag{cursor:grabbing}.md-strip.md-drag button{pointer-events:none}.md-strip.md-fade{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 16px,#000 calc(100% - 16px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 16px,#000 calc(100% - 16px),transparent 100%)}" +
    ".md-strip button{flex:0 0 auto;width:32px;height:42px;padding:0;border:0;border-radius:5px;overflow:hidden;background:#d9d1c1;cursor:pointer;opacity:.6;filter:saturate(.75);transition:transform .22s ease,opacity .22s ease,filter .22s ease,box-shadow .22s ease;box-shadow:inset 0 0 0 1px rgba(64,80,52,.25)}" +
    ".md-strip button img{display:block;width:100%;height:100%;object-fit:cover}" +
    ".md-strip button.on{opacity:1;filter:none;transform:translateY(-4px);box-shadow:0 0 0 2px #D4AF78,0 4px 6px -2px rgba(50,55,45,.4)}" +
    ".md-strip button:focus-visible{outline:2px solid #3E5B46;outline-offset:2px}" +
    "@media (prefers-reduced-motion:reduce){.md-strip button{transition:none}}";
  document.head.appendChild(st);
  document.querySelectorAll(".carousel").forEach(function (box) {
    var track = box.querySelector(".track"), imgs = box.querySelectorAll(".slide img"), nav = box.querySelector(".car-nav"), count = box.querySelector(".car-count");
    if (!track || imgs.length < 2 || !nav || box.querySelector(".md-strip")) return;
    var strip = document.createElement("div"); strip.className = "md-strip"; strip.setAttribute("role", "group"); strip.setAttribute("aria-label", "Choose a piece");
    var btns = [];
    Array.prototype.forEach.call(imgs, function (im, i) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Go to " + (i + 1) + " of " + imgs.length);
      var t = document.createElement("img"); t.alt = ""; t.loading = "lazy"; t.decoding = "async"; t.src = im.currentSrc || im.src; b.appendChild(t);
      b.addEventListener("click", function () { track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" }); });
      strip.appendChild(b); btns.push(b);
    });
    track.parentNode.insertBefore(strip, track);
    function sync() {
      var n = Math.max(0, Math.min(btns.length - 1, Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));
      btns.forEach(function (b, i) { b.classList.toggle("on", i === n); if (i === n) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      var b = btns[n], l = b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2; if (strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: l, behavior: "smooth" });
    }

    /* drag with the mouse or a finger; it glides on after you let go */
    var x0 = null, s0 = 0, moved = false, v = 0, lx = 0, lt = 0, glide = 0;
    function fade() { strip.classList.toggle("md-fade", strip.scrollWidth > strip.clientWidth + 2); }
    fade(); window.addEventListener("resize", fade);
    function stop() { if (glide) { cancelAnimationFrame(glide); glide = 0; } }
    strip.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button) return; stop(); x0 = e.clientX; s0 = strip.scrollLeft; moved = false; v = 0; lx = e.clientX; lt = performance.now(); });
    window.addEventListener("pointermove", function (e) {
      if (x0 === null || e.pointerType !== "mouse") return; var dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 4) { moved = true; strip.classList.add("md-drag"); }
      if (moved) { strip.scrollLeft = s0 - dx; var n = performance.now(), dt = Math.max(1, n - lt); v = .8 * v + .2 * ((lx - e.clientX) / dt); lx = e.clientX; lt = n; }
    });
    window.addEventListener("pointerup", function () {
      if (x0 === null) return; x0 = null; strip.classList.remove("md-drag");
      if (moved && Math.abs(v) > .05) { var last = performance.now(); glide = requestAnimationFrame(function step(now) { var dt = Math.min(40, now - last); last = now; strip.scrollLeft += v * dt; v *= Math.pow(.94, dt / 16.7); if (Math.abs(v) > .02) glide = requestAnimationFrame(step); else glide = 0; }); }
    });
    strip.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener("scroll", function () { requestAnimationFrame(sync); }, { passive: true });
    sync();
  });
})();
/* Step 86: the Reading cards turn like pages. Flick left, right, up or down on a card and the page flips to the next or previous piece. */
setTimeout(function () {
  if (!Element.prototype.animate) return;
  ["reading-books", "reading-poem"].forEach(function (id) {
    var box = document.getElementById(id); if (!box) return;
    var col = Array.prototype.filter.call(box.children, function (c) { return c.tagName === "DIV" && c.querySelector('[aria-label^="Show item"]'); })[0]; if (!col) return;
    var btns = Array.prototype.slice.call(col.querySelectorAll('[aria-label^="Show item"]')), n = btns.length, busy = false;
    box.classList.add("lt-view"); box.style.touchAction = "none"; /* tells the site's page-to-page swipes to leave these cards alone */
    function cur() { var a = 0; btns.forEach(function (b, i) { if ((b.getAttribute("style") || "").indexOf("137, 157, 118") > -1) a = i; }); return a; }
    function vis() { return Array.prototype.filter.call(box.children, function (c) { return c !== col && !c.classList.contains("empty-note") && c.style.display !== "none"; })[0]; }
    function flip(dir, axis) {
      if (busy) return; busy = true;
      var out = vis(), rot = axis === "x" ? "rotateX" : "rotateY", org = axis === "x" ? (dir > 0 ? "50% 0" : "50% 100%") : (dir > 0 ? "0 50%" : "100% 50%"), s = dir > 0 ? -1 : 1;
      var done = function () { busy = false; };
      if (!out) return done();
      out.style.transformOrigin = org;
      var a = out.animate([{ transform: "perspective(1100px) " + rot + "(0)", opacity: 1, filter: "brightness(1)" }, { transform: "perspective(1100px) " + rot + "(" + (s * 82) + "deg)", opacity: .15, filter: "brightness(.82)" }], { duration: 230, easing: "ease-in", fill: "forwards" });
      a.onfinish = function () {
        btns[(cur() + (dir > 0 ? 1 : n - 1)) % n].click(); a.cancel();
        var nw = vis(); if (!nw) return done();
        nw.style.transformOrigin = org;
        var b = nw.animate([{ transform: "perspective(1100px) " + rot + "(" + (-s * 82) + "deg)", opacity: .15, filter: "brightness(.82)" }, { transform: "perspective(1100px) " + rot + "(0)", opacity: 1, filter: "brightness(1)" }], { duration: 300, easing: "cubic-bezier(.2,.9,.3,1)" });
        b.onfinish = function () { nw.style.transformOrigin = ""; done(); };
      };
    }
    var sx = 0, sy = 0, st = 0, mode = "";
    box.addEventListener("touchstart", function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); mode = ""; e.stopPropagation(); }, { capture: true, passive: true });
    box.addEventListener("touchend", function (e) {
      e.stopPropagation(); var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy, fast = Date.now() - st < 420;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) flip(dx < 0 ? 1 : -1, "y");
      else if (fast && Math.abs(dy) > 46 && Math.abs(dy) > Math.abs(dx) * 1.2) flip(dy < 0 ? 1 : -1, "x");
      mode = "";
    }, { capture: true, passive: true });
  });
}, 900);
/* Step 89: keep the side arrows level with the middle of the picture, whatever its size. */
(function () {
  function place() {
    ["art-gallery", "photo-gallery", "off-gallery"].forEach(function (id) {
      var box = document.getElementById(id), nav = box && box.querySelector(".car-nav"), fr = box && box.querySelector(".slide-frame");
      if (!nav || !fr) return;
      var b = box.getBoundingClientRect(), f = fr.getBoundingClientRect(), tr = box.querySelector(".track"), im = box.querySelectorAll(".slide img"), pic = tr && im.length ? im[Math.min(im.length - 1, Math.max(0, Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth))))] : null, p = pic ? pic.getBoundingClientRect() : f;
      if (f.height) nav.style.top = Math.round(f.top - b.top + f.height / 2) + "px";
      if (window.innerWidth > 700) { nav.style.left = Math.round(p.left - b.left - 80) + "px"; nav.style.right = "auto"; nav.style.width = Math.round(p.width + 160) + "px"; } else { nav.style.left = nav.style.width = nav.style.right = ""; }
    });
  }
  [400, 1200, 2800].forEach(function (t) { setTimeout(place, t); });
  window.addEventListener("resize", place); window.addEventListener("load", place);
  document.addEventListener("scroll", function (e) { if (e.target && e.target.classList && e.target.classList.contains("track")) place(); }, true);
})();
/* Step 94: the Reading cards no longer flip on swipes; a simple tap turns the page, and the page scrolls normally under your finger. */
(function () {
  var ids = ["reading-books", "reading-poem"];
  function inCard(t) { return t && t.closest && t.closest("#reading-books, #reading-poem"); }
  /* swallow the swipe handler from Step 86 before it can see the finger lift */
  window.addEventListener("touchend", function (e) { if (inCard(e.target)) e.stopImmediatePropagation(); }, true);
  setTimeout(function () {
    ids.forEach(function (id) {
      var box = document.getElementById(id); if (!box) return;
      box.style.touchAction = "";
      var col = Array.prototype.filter.call(box.children, function (c) { return c.tagName === "DIV" && c.querySelector('[aria-label^="Show item"]'); })[0]; if (!col) return;
      var btns = Array.prototype.slice.call(col.querySelectorAll('[aria-label^="Show item"]')), n = btns.length, busy = false;
      function cur() { var a = 0; btns.forEach(function (b, i) { if ((b.getAttribute("style") || "").indexOf("137, 157, 118") > -1) a = i; }); return a; }
      function vis() { return Array.prototype.filter.call(box.children, function (c) { return c !== col && !c.classList.contains("empty-note") && c.style.display !== "none"; })[0]; }
      box.addEventListener("click", function (e) {
        if (busy || n < 2 || (e.target.closest && e.target.closest("a, button"))) return;
        busy = true;
        var out = vis(); if (!out || !out.animate) { btns[(cur() + 1) % n].click(); busy = false; return; }
        out.style.transformOrigin = "0 50%";
        var a = out.animate([{ transform: "perspective(1100px) rotateY(0)", opacity: 1, filter: "brightness(1)" }, { transform: "perspective(1100px) rotateY(-82deg)", opacity: .15, filter: "brightness(.82)" }], { duration: 230, easing: "ease-in", fill: "forwards" });
        a.onfinish = function () {
          btns[(cur() + 1) % n].click(); a.cancel();
          var nw = vis(); if (!nw) { busy = false; return; }
          nw.style.transformOrigin = "0 50%";
          var b = nw.animate([{ transform: "perspective(1100px) rotateY(82deg)", opacity: .15, filter: "brightness(.82)" }, { transform: "perspective(1100px) rotateY(0)", opacity: 1, filter: "brightness(1)" }], { duration: 300, easing: "cubic-bezier(.2,.9,.3,1)" });
          b.onfinish = function () { nw.style.transformOrigin = ""; busy = false; };
        };
      });
    });
  }, 1400);
})();
/* Step 101: after the About page email has typed itself, the cursor stays and keeps blinking between black and sage. */
(function () {
  var n = 0, t = setInterval(function () {
    var p = document.querySelector(".write-to"); n++;
    if (n > 120) return clearInterval(t);
    if (!p || !p.classList.contains("wt-glow")) return;
    clearInterval(t);
    if (!p.querySelector(".cur")) { var c = document.createElement("span"); c.className = "cur"; c.setAttribute("aria-hidden", "true"); p.appendChild(c); }
  }, 500);
})();
/* Step 102: tapping a Reading card now changes the piece instantly, with no turning or sliding. */
(function () {
  var st = document.createElement("style");
  st.textContent = ".md-instant, .md-instant * { animation: none !important; transition: none !important; }";
  document.head.appendChild(st);
  window.addEventListener("click", function (e) {
    var box = e.target.closest && e.target.closest("#reading-books, #reading-poem");
    if (!box || (e.target.closest("a, button"))) return;
    e.stopImmediatePropagation();
    var btns = box.querySelectorAll('[aria-label^="Show item"]'), n = btns.length; if (n < 2) return;
    var cur = 0; Array.prototype.forEach.call(btns, function (b, i) { if ((b.getAttribute("style") || "").indexOf("137, 157, 118") > -1) cur = i; });
    box.classList.add("md-instant");
    btns[(cur + 1) % n].click();
    setTimeout(function () { box.classList.remove("md-instant"); }, 60);
  }, true);
})();
/* Step 102: tapping a Reading card now changes the piece instantly, with no turning or sliding. */
(function () {
  var st = document.createElement("style");
  st.textContent = ".md-instant, .md-instant * { animation: none !important; transition: none !important; }";
  document.head.appendChild(st);
  window.addEventListener("click", function (e) {
    var box = e.target.closest && e.target.closest("#reading-books, #reading-poem");
    if (!box || (e.target.closest("a, button"))) return;
    e.stopImmediatePropagation();
    var btns = box.querySelectorAll('[aria-label^="Show item"]'), n = btns.length; if (n < 2) return;
    var cur = 0; Array.prototype.forEach.call(btns, function (b, i) { if ((b.getAttribute("style") || "").indexOf("137, 157, 118") > -1) cur = i; });
    box.classList.add("md-instant");
    btns[(cur + 1) % n].click();
    setTimeout(function () { box.classList.remove("md-instant"); }, 60);
  }, true);
})();
/* Step 104: the blinking cursor on the About page now sits inside the email line, right after ".com", so on a phone it can no longer drop onto a new line. */
(function () {
  var n = 0, t = setInterval(function () {
    var p = document.querySelector(".write-to"); n++;
    if (n > 240) return clearInterval(t);
    if (!p || !p.classList.contains("wt-glow")) return;
    var a = p.querySelector("a"), c = p.querySelector(".cur");
    if (!a) return;
    if (!c) return;
    clearInterval(t);
    c.style.display = "inline-block"; c.style.verticalAlign = "text-bottom"; c.style.margin = "0 0 0 2px";
    a.appendChild(c);
  }, 250);
})();
/* Step 117: a poem on the home page can now carry a picture (a screenshot or photo of the page it lives on). When it does, "Read it here" opens that picture full screen, with no link out to a site. */
(function () {
  var box = document.getElementById("reading-poem");
  if (!box) return;
  var pics = null, lb = null, opener = null;
  function src(p) { p = String(p || "").trim(); if (!p) return ""; if (/^https?:/i.test(p)) return p; return "/" + p.replace(/^\/+/, "").split("/").map(function (s) { return encodeURIComponent(decodeURIComponent(s)); }).join("/"); }
  function close() { if (!lb) return; lb.classList.remove("on"); var l = lb; lb = null; document.documentElement.classList.remove("md-lb-open"); document.removeEventListener("keydown", key, true); setTimeout(function () { l.remove(); }, 220); if (opener && opener.focus) opener.focus(); }
  function key(e) { if (e.key === "Escape") { e.preventDefault(); close(); } }
  function open(url, title, by, from) {
    if (lb) return; opener = from;
    lb = document.createElement("div"); lb.className = "md-lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", title);
    var img = document.createElement("img"); img.src = url; img.alt = title + (by ? ", by " + by : "");
    var cap = document.createElement("p"); cap.className = "md-lb-cap"; cap.textContent = title + (by ? " · " + by : "");
    var x = document.createElement("button"); x.type = "button"; x.className = "md-lb-x"; x.setAttribute("aria-label", "Close"); x.innerHTML = "&times;";
    var fig = document.createElement("div"); fig.className = "md-lb-fig"; fig.appendChild(img); fig.appendChild(cap);
    lb.appendChild(fig); lb.appendChild(x);
    lb.addEventListener("click", function (e) { if (e.target !== img) close(); });
    document.body.appendChild(lb); document.documentElement.classList.add("md-lb-open"); document.addEventListener("keydown", key, true);
    requestAnimationFrame(function () { lb.classList.add("on"); x.focus(); });
  }
  function enhance() {
    if (!pics) return;
    Array.prototype.forEach.call(box.querySelectorAll(".fav-poem"), function (c) {
      if (c.querySelector(".md-pic")) return;
      var h = c.querySelector("h3"); if (!h) return;
      var t = h.textContent.trim(), url = pics[t]; if (!url) return;
      var old = c.querySelector("a.more"); if (old) old.remove();
      var by = c.querySelector(".by span"), a = document.createElement("a");
      a.className = "more md-pic"; a.href = url; a.textContent = "Read it here"; a.setAttribute("role", "button");
      a.addEventListener("click", function (e) { e.preventDefault(); open(url, t, by ? by.textContent : "", a); });
      c.appendChild(a);
    });
  }
  fetch("/js/data/poems.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    var it = (d && d.items) || []; pics = {};
    it.forEach(function (o) { if (o && o.title && o.image) pics[String(o.title).trim()] = src(o.image); });
    if (!Object.keys(pics).length) return;
    enhance(); new MutationObserver(enhance).observe(box, { childList: true, subtree: true });
  }).catch(function () {});
})();
/* Step 123: a shelf of finds under the gallery on Visual Art, Photography and Off the Page, built from js/data/finds.json (edited in MD Studio). It uses the same card as On my desk. */
(function () {
  var path = location.pathname.toLowerCase(), key = /visual-art/.test(path) ? "art" : /photography/.test(path) ? "photography" : /off-the-page/.test(path) ? "offpage" : "";
  if (!key) return;
  var LABEL = { art: "Art I can\u2019t look away from", photography: "Photographs I keep thinking about", offpage: "Random things" };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function src(p) { p = String(p || "").trim(); if (!p) return ""; if (/^https?:/i.test(p)) return p; return "/" + p.replace(/^\/+/, "").split("/").map(function (s) { return encodeURIComponent(decodeURIComponent(s)); }).join("/"); }
  var lb = null, opener = null;
  function close() { if (!lb) return; lb.classList.remove("on"); var l = lb; lb = null; document.documentElement.classList.remove("md-lb-open"); document.removeEventListener("keydown", kd, true); setTimeout(function () { l.remove(); }, 220); if (opener && opener.focus) opener.focus(); }
  function kd(e) { if (e.key === "Escape") { e.preventDefault(); close(); } }
  function openPic(url, title, by, from) {
    if (lb) return; opener = from;
    lb = document.createElement("div"); lb.className = "md-lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", title);
    var img = document.createElement("img"); img.src = url; img.alt = title + (by ? ", by " + by : "");
    var cap = document.createElement("p"); cap.className = "md-lb-cap"; cap.textContent = title + (by ? " \u00b7 " + by : "");
    var x = document.createElement("button"); x.type = "button"; x.className = "md-lb-x"; x.setAttribute("aria-label", "Close"); x.innerHTML = "&times;";
    var fig = document.createElement("div"); fig.className = "md-lb-fig"; fig.appendChild(img); fig.appendChild(cap);
    lb.appendChild(fig); lb.appendChild(x);
    lb.addEventListener("click", function (e) { if (e.target !== img) close(); });
    document.body.appendChild(lb); document.documentElement.classList.add("md-lb-open"); document.addEventListener("keydown", kd, true);
    requestAnimationFrame(function () { lb.classList.add("on"); x.focus(); });
  }
  function build(items) {
    var main = document.getElementById("main") || document.querySelector("main"); if (!main) return;
    var sec = document.createElement("section"); sec.className = "section reading md-finds"; sec.setAttribute("aria-labelledby", "h-finds");
    sec.innerHTML = '<div class="reading-col"><div class="section-head"><h2 id="h-finds">' + esc(LABEL[key]) + '</h2></div><ul class="list small" id="reading-books"></ul></div>';
    var gal = main.querySelector(".gallery");
    if (gal && gal.parentNode === main) gal.insertAdjacentElement("afterend", sec);
    else { var ref = main.querySelector("[data-forthcoming], #listening-section, .portfolio-note"); if (ref) main.insertBefore(sec, ref); else main.appendChild(sec); }
    var box = sec.querySelector("#reading-books");
    box.innerHTML = items.map(function (b) {
      var pic = src(b.image), by = [b.artist, b.source].filter(Boolean).join(" \u00b7 ");
      var inner = '<span class="cover" aria-hidden="true"><span class="cover-text">' + esc(b.title) + '</span>' + (pic ? '<img src="' + esc(pic) + '" alt="" loading="lazy" onerror="this.remove()">' : '') + '</span>' +
        '<span class="book"><span class="t">' + esc(b.title) + '</span>' + (by ? '<span class="pub">' + esc(by) + '</span>' : '') + '</span>';
      var link = String(b.link || "").trim();
      return '<li>' + (link ? '<a class="row" href="' + esc(link) + '" target="_blank" rel="noopener">' : '<a class="row md-find-pic" href="' + esc(pic || "#") + '" data-t="' + esc(b.title) + '" data-by="' + esc(b.artist || "") + '">') + inner + '</a></li>';
    }).join("");
    Array.prototype.forEach.call(box.querySelectorAll(".md-find-pic"), function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); if (a.getAttribute("href") && a.getAttribute("href") !== "#") openPic(a.getAttribute("href"), a.getAttribute("data-t"), a.getAttribute("data-by"), a); });
    });
    var lis = Array.prototype.slice.call(box.children);
    if (lis.length < 2) return;
    var tall = 0; lis.forEach(function (c) { tall = Math.max(tall, c.offsetHeight); }); box.style.minHeight = tall + "px"; box.style.position = "relative"; box.style.paddingLeft = "22px";
    var col = document.createElement("div"); col.style.cssText = "position:absolute;left:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:4px";
    var i = 0, paused = false, dots = lis.map(function (c, k) {
      var d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", "Show item " + (k + 1));
      d.style.cssText = "width:15px;height:15px;padding:4px;border:0;border-radius:50%;background:#E8E1D6;background-clip:content-box;cursor:pointer;transition:background-color .3s";
      d.addEventListener("click", function () { go(k); paused = true; clearTimeout(box._r); box._r = setTimeout(function () { paused = false; }, 8000); }); col.appendChild(d); return d;
    });
    box.appendChild(col);
    function go(n) { i = (n + lis.length) % lis.length; lis.forEach(function (c, k) { c.style.display = k === i ? "" : "none"; }); dots.forEach(function (d, k) { d.style.backgroundColor = k === i ? "#899D76" : "#E8E1D6"; }); }
    go(0);
    box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") paused = true; });
    box.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") paused = false; });
    setInterval(function () { if (!paused && !document.hidden && !lb && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) go(i + 1); }, 6500);
  }
  fetch("/js/data/finds.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    var items = ((d && d[key]) || []).filter(function (o) { return o && (o.title || o.image); });
    if (items.length) build(items);
  }).catch(function () {});
})();
/* Step 124: the finds shelf headings can be changed in MD Studio. Empty means the default words stay. */
(function () {
  var path = location.pathname.toLowerCase(), key = /visual-art/.test(path) ? "art" : /photography/.test(path) ? "photography" : /off-the-page/.test(path) ? "offpage" : "";
  if (!key) return;
  fetch("/js/data/finds.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    var t = d && String(d[key + "_heading"] || "").trim(); if (!t) return;
    var n = 0, w = setInterval(function () { var h = document.getElementById("h-finds"); n++; if (h) { h.textContent = t; clearInterval(w); } else if (n > 60) clearInterval(w); }, 250);
  }).catch(function () {});
})();
/* Step 125: every section heading can be renamed in MD Studio (Headings). Empty means the original words stay. */
(function () {
  var path = location.pathname.toLowerCase(), pg = /visual-art/.test(path) ? "art" : /photography/.test(path) ? "photography" : /off-the-page/.test(path) ? "offpage" : /poetry/.test(path) ? "poetry" : /about/.test(path) ? "about" : /home/.test(path) ? "home" : "";
  var MAP = {
    home: [["home_desk", "#h-reading"], ["home_poems", "#h-poem"], ["home_latest", ".latest-strip .lt-label"]],
    poetry: [["poetry_selected", "#h-selected"], ["poetry_forthcoming", "#h-forth"], ["poetry_reading", "#h-readings"]],
    art: [["art_forthcoming", "#h-forth"]],
    photography: [["photography_forthcoming", "#h-forth"]],
    offpage: [["offpage_soundtrack", "#h-listen"]]
  }[pg];
  if (!MAP) return;
  fetch("/js/data/headings.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d) return;
    MAP.forEach(function (m) {
      var t = String(d[m[0]] || "").trim(); if (!t) return;
      var n = 0, w = setInterval(function () { var el = document.querySelector(m[1]); n++; if (el) { el.textContent = t; clearInterval(w); } else if (n > 60) clearInterval(w); }, 250);
    });
  }).catch(function () {});
})();
/* Step 126: the About portraits and the Visual Art, Photography and Off the Page galleries loop endlessly in one direction. A copy of the last picture sits before the first and a copy of the first after the last. Landing on a copy quietly swaps to the real one, so nothing visibly jumps. */
(function () {
  var IDS = ["portrait-carousel", "art-gallery", "photo-gallery", "off-gallery"], loops = [];
  var st = document.createElement("style");
  st.textContent = ".md-loop-skip .an-hanger,.md-loop-skip .an-tag .g,.md-loop-skip .an-tag .b,.md-loop-skip .an-slot .an-paper{animation-delay:-30s !important}";
  document.head.appendChild(st);
  IDS.forEach(function (id) {
    var box = document.getElementById(id); if (!box) return;
    var tries = 0, wait = setInterval(function () {
      tries++; var t = box.querySelector(".track"), fr = box.querySelectorAll(".slide-frame"), many = fr.length > 1, ready = false;
      if (t && many) {
        if (id === "portrait-carousel") ready = Array.prototype.every.call(fr, function (f) { return f.querySelector(".hook") && f.querySelector(".pen"); });
        else ready = !box.querySelector(".car-nav") || !!box.querySelector(".md-strip");
      }
      if ((ready && tries > 12) || tries > 60) { clearInterval(wait); if (t && many) setup(box, t); }
    }, 200);
  });
  function setup(box, t) {
    var real = Array.prototype.slice.call(t.querySelectorAll(".slide")), n = real.length; if (n < 2 || t._loop) return; t._loop = true;
    function copy(s) { var k = s.cloneNode(true); k.setAttribute("aria-hidden", "true"); k.setAttribute("data-loop-copy", "1"); k.classList.remove("an-on"); Array.prototype.forEach.call(k.querySelectorAll("button,a"), function (b) { b.tabIndex = -1; }); return k; }
    var head = copy(real[n - 1]), tail = copy(real[0]);
    t.insertBefore(head, real[0]); t.appendChild(tail);
    var orig = t.scrollTo.bind(t);
    var strip = box.querySelector(".md-strip"), sbtns = strip ? Array.prototype.slice.call(strip.querySelectorAll("button")) : [], count = box.querySelector(".car-count");
    function w() { return Math.max(1, t.clientWidth); }
    function idx() { return Math.round(t.scrollLeft / w()); }
    function jump(i) { var pb = t.style.scrollBehavior, ps = t.style.scrollSnapType; t.style.scrollBehavior = "auto"; t.style.scrollSnapType = "none"; t.scrollLeft = i * w(); void t.offsetWidth; t.style.scrollSnapType = ps; t.style.scrollBehavior = pb; }
    function realIdx() { var i = idx(); return ((i - 1) % n + n) % n; }
    var skipEl = null;
    function mark() {
      var r = realIdx();
      if (skipEl && skipEl !== real[r]) { skipEl.classList.remove("md-loop-skip"); skipEl = null; }
      if (count) { count.textContent = (r + 1) + " / " + n; count.style.setProperty("--p", ((r + 1) / n * 100) + "%"); }
      sbtns.forEach(function (b, i) { b.classList.toggle("on", i === r); if (i === r) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      var b = sbtns[r]; if (strip && b && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
    }
    function swapNow() {
      var i = idx(), target = i === 0 ? n : i === n + 1 ? 1 : 0; if (!target) return false;
      if (skipEl) skipEl.classList.remove("md-loop-skip");
      skipEl = real[target - 1]; skipEl.classList.add("md-loop-skip");
      jump(target); mark(); return true;
    }
    jump(1); mark();
    /* the copies play the same entrance as the real slides */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var f = e.target; if (e.isIntersecting) { f.classList.remove("an-on"); void f.offsetWidth; f.classList.add("an-on"); } else f.classList.remove("an-on"); }); }, { root: t, threshold: 0.6 });
      io.observe(head); io.observe(tail);
    }
    var timer = null, token = 0;
    function settle() {
      mark(); var i = idx(); if (i !== 0 && i !== n + 1) return;
      var my = ++token, cp = i === 0 ? head : tail;
      setTimeout(function () {
        if (my !== token) return;
        var an = cp.getAnimations ? cp.getAnimations({ subtree: true }) : [];
        if (!an.length) { swapNow(); return; }
        var done = false; function go() { if (done || my !== token) return; done = true; swapNow(); }
        setTimeout(go, 4500);
        Promise.all(an.map(function (a) { return a.finished.catch(function () {}); })).then(go);
      }, 260);
    }
    t.addEventListener("scroll", function () { requestAnimationFrame(mark); clearTimeout(timer); timer = setTimeout(settle, 90); }, { passive: true });
    if ("onscrollend" in window) t.addEventListener("scrollend", function () { clearTimeout(timer); settle(); });
    ["touchstart", "pointerdown", "wheel"].forEach(function (ev) { t.addEventListener(ev, function () { token++; swapNow(); }, { passive: true }); });
    window.addEventListener("resize", function () { var i = Math.min(n, Math.max(1, idx())); setTimeout(function () { jump(i); mark(); }, 0); });
    /* scrolls requested by the old auto-flip: keep the direction, whichever copy we sit on */
    t.scrollTo = function (a, b) {
      if (a && typeof a === "object" && typeof a.left === "number") { var i = idx(), d = Math.round(a.left / w()) - i; if (i === 0 || i === n + 1) { token++; swapNow(); } if (Math.abs(d) <= 1) return orig({ left: (idx() + d) * w(), behavior: a.behavior || "auto" }); }
      return orig(a, b);
    };
    function step(d) { token++; swapNow(); orig({ left: (idx() + d) * w(), behavior: "smooth" }); }
    box.addEventListener("click", function (e) {
      var p = e.target.closest && e.target.closest(".car-prev, .car-next");
      if (p) { e.stopImmediatePropagation(); e.preventDefault(); step(p.classList.contains("car-next") ? 1 : -1); return; }
      var sb = e.target.closest && e.target.closest(".md-strip button");
      if (sb) { var k = sbtns.indexOf(sb); if (k > -1) { e.stopImmediatePropagation(); e.preventDefault(); token++; swapNow(); orig({ left: (k + 1) * w(), behavior: "smooth" }); } }
    }, true);
    loops.push({ t: t, step: step });
  }
  window.addEventListener("keydown", function (e) {
    if (!loops.length || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    var tg = e.target; if (tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))) return;
    if (document.body.classList.contains("lightbox-open")) return;
    var d = e.key === "ArrowRight" ? 1 : -1, own = loops.filter(function (l) { return tg && l.t.contains(tg); });
    e.stopImmediatePropagation(); e.preventDefault(); (own.length ? own : loops).forEach(function (l) { l.step(d); });
  }, true);
})();
