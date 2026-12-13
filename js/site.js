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
          (b.cover ? '<img src="' + base + 'images/books/' + encodeURIComponent(b.cover) + '" alt="" loading="lazy" onerror="this.remove()">' : '') + '</span>' +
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
      (p.url ? '<a class="more" href="' + esc(p.url) + '" target="_blank" rel="noopener">Read the poem</a>' : '') +
    '</article>'; }).join("");
  }

  function listening(el) {
    var l = LISTENING;
    if (!l.url) { var sec = $("listening-section"); if (sec) sec.remove(); return; }
    el.innerHTML = '<a class="listen-card" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
      '<span class="listen-disc" aria-hidden="true"><span></span></span>' +
      '<span class="listen-text">' +
        '<span class="listen-kicker">Top 10 | refreshed monthly</span>' +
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
  if ((el = $("intro")) && PROFILE.intro) { (function (box, txt) { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { box.textContent = txt; return; } box.textContent = txt; box.style.minHeight = box.offsetHeight + "px"; box.setAttribute("aria-label", txt); var i = 0; box.textContent = ""; (function tick() { box.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(tick, 45); })(); })(el, PROFILE.intro); }
   document.querySelectorAll(".portfolio-note a").forEach(function (a) { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return; var txt = a.textContent.replace(/\s+/g, " ").trim(); a.setAttribute("aria-label", txt); a.style.display = "inline-block"; a.style.minWidth = a.offsetWidth + "px"; a.style.minHeight = a.offsetHeight + "px"; a.textContent = ""; var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io.disconnect(); var i = 0; (function tick() { a.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(tick, 90); })(); }, { threshold: 0.5 }); io.observe(a.closest(".portfolio-note") || a); });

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
setTimeout(function () { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; ["reading-books", "reading-poem"].forEach(function (id) { var box = document.getElementById(id); if (!box) return; var items = Array.prototype.filter.call(box.children, function (c) { return !c.classList.contains("empty-note"); }); if (items.length < 2) return; var tall = 0; items.forEach(function (c) { tall = Math.max(tall, c.offsetHeight); }); box.style.minHeight = tall + "px"; box.style.position = "relative"; box.style.paddingLeft = "22px"; var col = document.createElement("div"); col.style.cssText = "position:absolute;left:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:4px"; var i = 0, paused = false, dots = items.map(function (c, k) { var d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", "Show item " + (k + 1)); d.style.cssText = "width:15px;height:15px;padding:4px;border:0;border-radius:50%;background:#E8E1D6;background-clip:content-box;cursor:pointer;transition:background-color .3s"; d.addEventListener("click", function () { go(k, k > i ? 1 : -1); hold(); }); col.appendChild(d); return d; }); box.appendChild(col); function go(n, dir) { i = (n + items.length) % items.length; items.forEach(function (c, k) { c.style.display = k === i ? "" : "none"; }); dots.forEach(function (d, k) { d.style.backgroundColor = k === i ? "#E07A2E" : "#E8E1D6"; }); if (items[i].animate) items[i].animate([{ opacity: 0, transform: "translateX(" + (dir < 0 ? -24 : 24) + "px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "ease-out" }); } function hold() { paused = true; clearTimeout(box._r); box._r = setTimeout(function () { paused = false; }, 8000); } go(0, 1); box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { paused = true; clearTimeout(box._r); } }); box.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") paused = false; }); var sx = null; box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; paused = true; clearTimeout(box._r); }, { passive: true }); box.addEventListener("touchend", function (e) { if (sx !== null) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); } sx = null; hold(); }, { passive: true }); setInterval(function () { if (paused || document.hidden) return; go(i + 1, 1); }, 6500); }); }, 0);setTimeout(function () { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; var all = document.querySelectorAll("#reading-books > li:not(.empty-note), #reading-poem .fav-poem"), tall = 0; all.forEach(function (c) { var d = c.style.display; c.style.display = ""; tall = Math.max(tall, c.offsetHeight); c.style.display = d; }); all.forEach(function (c) { c.style.boxSizing = "border-box"; c.style.minHeight = tall + "px"; }); }, 0);
setTimeout(function () { document.querySelectorAll("[data-forthcoming], .pub-split > section").forEach(function (sec) { var list = sec.querySelector(".list"); if (!list || sec.hidden || !list.children.length) return; var vp = document.createElement("div"); vp.style.cssText = "height:360px;overflow:hidden;background:var(--tint);padding:0 28px;-webkit-mask-image:linear-gradient(transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(transparent,#000 10%,#000 90%,transparent)"; list.parentNode.insertBefore(vp, list); vp.appendChild(list); if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !list.animate) { vp.style.overflowY = "auto"; return; } var one = list.innerHTML, n = list.children.length, h = list.scrollHeight, c = 0; if (!h) return; while (list.scrollHeight < h + vp.clientHeight + 10 && c < 20) { list.insertAdjacentHTML("beforeend", one); c++; } for (var k = n; k < list.children.length; k++) { list.children[k].setAttribute("aria-hidden", "true"); list.children[k].querySelectorAll("a").forEach(function (a) { a.tabIndex = -1; }); } var down = sec.hasAttribute("data-forthcoming") && !!sec.closest(".pub-split"); var anim = list.animate(down ? [{ transform: "translateY(-" + h + "px)" }, { transform: "translateY(0)" }] : [{ transform: "translateY(0)" }, { transform: "translateY(-" + h + "px)" }], { duration: Math.max(n, 3) * 4000, iterations: Infinity }); vp.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") anim.pause(); }); vp.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") anim.play(); }); vp.addEventListener("touchstart", function () { anim.pause(); clearTimeout(vp._r); }, { passive: true }); vp.addEventListener("touchend", function () { clearTimeout(vp._r); vp._r = setTimeout(function () { anim.play(); }, 4000); }, { passive: true }); }); }, 0);
document.querySelectorAll(".mark").forEach(function (m) { if (m.children.length) return; m.innerHTML = m.textContent.replace(/\./g, '<span class="md-dot">.</span>'); });
(function () {
  var foot = document.querySelector(".site-footer .wrap");
  if (!foot || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var NS = "http://www.w3.org/2000/svg";
  function mk(tag, attrs, parent) { var el = document.createElementNS(NS, tag); for (var k in attrs) el.setAttribute(k, attrs[k]); if (parent) parent.appendChild(el); return el; }
  function tw(ms, fn, ease) { var s = performance.now(); (function step(now) { var t = Math.min(1, (now - s) / ms); fn(ease ? ease(t) : t); if (t < 1) requestAnimationFrame(step); })(s); }
  var easeIn = function (t) { return t * t; }, easeOut = function (t) { return 1 - (1 - t) * (1 - t); };
  var backOut = function (t) { var u = t - 1; return 1 + 2.7 * u * u * u + 1.7 * u * u; };
  function left(sag, len) { return "M0 40 C" + len * 0.5 + " 40 " + len * 0.8 + " " + (40 + sag) + " " + len + " " + (40 + sag); }
  function right(sag, len) { var x = 160 - len; return "M" + x + " " + (40 + sag) + " C" + (160 - len * 0.8) + " " + (40 + sag) + " " + (160 - len * 0.5) + " 40 160 40"; }
  var io = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    var ink = getComputedStyle(foot).borderTopColor || "#111111", paper = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim() || "#FBF8F1";
    if (getComputedStyle(foot).position === "static") foot.style.position = "relative";
    var svg = mk("svg", { viewBox: "0 0 160 120", width: "160", height: "120", "aria-hidden": "true" });
    svg.style.cssText = "position:absolute;left:50%;top:-40.5px;margin-left:-80px;overflow:visible;pointer-events:none;z-index:5";
    mk("rect", { x: 0, y: 38.5, width: 160, height: 3, fill: paper }, svg);
    var L = mk("path", { d: left(0, 80), fill: "none", stroke: ink, "stroke-width": 1, "stroke-linecap": "round" }, svg);
    var R = mk("path", { d: right(0, 80), fill: "none", stroke: ink, "stroke-width": 1, "stroke-linecap": "round" }, svg);
    var egg = mk("ellipse", { cx: 80, cy: -10, rx: 6, ry: 8, fill: "#C8892B" }, svg);
    foot.appendChild(svg);
    tw(600, function (t) { egg.setAttribute("cy", -10 + 42 * t); }, easeIn);
    setTimeout(function () {
      tw(400, function (t) { var s = 12 * t; L.setAttribute("d", left(s, 80)); R.setAttribute("d", right(s, 80)); egg.setAttribute("cy", 32 + s); }, easeOut);
    }, 600);
    setTimeout(function () {
      tw(450, function (t) { var s = 12 + 14 * t, len = 80 - 6 * t; L.setAttribute("d", left(s, len)); R.setAttribute("d", right(s, len)); }, easeOut);
      tw(400, function (t) { egg.setAttribute("cy", 44 + 56 * t); }, easeIn);
    }, 1000);
    setTimeout(function () {
      egg.remove();
      var g = mk("g", { transform: "translate(80 100)" }, svg);
      var top = mk("path", { d: "M-6 0 A6 8 0 0 1 6 0 L4 -1.5 L2 1 L0 -1.5 L-2 1 L-4 -1.5 Z", fill: "#C8892B" }, g);
      var bot = mk("path", { d: "M-6 0 A6 8 0 0 0 6 0 L4 -1.5 L2 1 L0 -1.5 L-2 1 L-4 -1.5 Z", fill: "#C8892B" }, g);
      tw(800, function (t) { top.setAttribute("transform", "translate(" + (-6 * t) + " " + (-4 * t + 10 * t * t) + ") rotate(" + (-35 * t) + ")"); bot.setAttribute("transform", "translate(" + (4 * t) + " " + (8 * t) + ") rotate(" + (20 * t) + ")"); g.setAttribute("opacity", 1 - t); g.setAttribute("transform", "translate(80 100) scale(" + (1 - 0.5 * t) + ")"); }, easeOut);
      var box = svg.getBoundingClientRect(), sx = box.left + box.width * 0.5, sy = box.top + box.height * (100 / 120);
      var target = document.querySelector(".site-header .mark") || document.querySelector(".mark") || document.body;
      var tr = target.getBoundingClientRect(), tx = tr.left + tr.width / 2, ty = Math.max(tr.top + tr.height / 2, 10);
      var bird = mk("svg", { viewBox: "-6 -5 12 10", width: "22", height: "18", "aria-hidden": "true" });
      bird.style.cssText = "position:fixed;left:0;top:0;margin:-9px 0 0 -11px;pointer-events:none;z-index:9999;overflow:visible";
      var wing = mk("path", { d: "M-5 -2 Q-2.5 -4 0 0 Q2.5 -4 5 -2", fill: "none", stroke: ink, "stroke-width": 1.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, bird);
      document.body.appendChild(bird);
      var up = true, flap = setInterval(function () { up = !up; wing.setAttribute("d", up ? "M-5 -2 Q-2.5 -4 0 0 Q2.5 -4 5 -2" : "M-5 2 Q-2.5 -1 0 0 Q2.5 -1 5 2"); }, 120);
      var ly = box.top + box.height * (40 / 120) - 30, mx = (sx + tx) / 2 + (tx > sx ? -60 : 60), my = (ly + ty) / 2;
      var fly = bird.animate([
        { transform: "translate(" + sx + "px," + sy + "px) scale(.6)", opacity: 0 },
        { transform: "translate(" + sx + "px," + (sy - 6) + "px) scale(.9)", opacity: 1, offset: 0.08 },
        { transform: "translate(" + sx + "px," + ly + "px) scale(1)", opacity: 1, offset: 0.3 },
        { transform: "translate(" + mx + "px," + my + "px) scale(1)", opacity: 1, offset: 0.55 },
        { transform: "translate(" + tx + "px," + ty + "px) scale(.7)", opacity: 0 }
      ], { duration: 2600, easing: "ease-in-out", fill: "forwards" });
      fly.onfinish = function () { clearInterval(flap); bird.remove(); };
    }, 1400);
    setTimeout(function () {
      tw(650, function (t) { var s = 26 * (1 - t), len = 74 + 6 * t; L.setAttribute("d", left(s, len)); R.setAttribute("d", right(s, len)); }, backOut);
    }, 2150);
    setTimeout(function () { svg.remove(); }, 2900);
  }, { threshold: 0.6 });
  io.observe(foot);
})();
