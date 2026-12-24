/* ==========================================================================
   ART NOTES: the hanging "About this piece" tag (laptop) and the paper
   that slides down under each piece (phone), on the Visual Art,
   Photography and Off the Page pages.
   Year, medium (or place) and your writing come from the "Captions" Google Sheet.
   If the sheet can't be reached, the details in js/data/artwork.js are used.
   ========================================================================== */
(function () {
  var SHEET = "";
  var PAGES = [["art-gallery", "ARTWORK"], ["photo-gallery", "PHOTOGRAPHY"], ["off-gallery", "OFF_THE_PAGE"]];
  var gal = null, data = null;
  PAGES.forEach(function (p) { var el = document.getElementById(p[0]); if (el && !gal && window[p[1]]) { gal = el; data = window[p[1]]; } });
  if (!gal || !gal.querySelector(".slide")) return;

  var st = document.createElement("style");
  st.id = "art-notes-css";
  st.textContent = ".gallery .piece-open img{position:relative;z-index:2} .gallery .slide.an-tagmode{position:relative;padding-bottom:150px} .gallery .slide.an-tagmode figcaption{display:none} .gallery .slide.an-sheetmode figcaption{display:none} .an-hanger,.an-card,.an-slot{display:none} .an-tagmode .an-hanger,.an-tagmode .an-card{display:block} .an-sheetmode .an-slot{display:block} .an-hanger{position:absolute;z-index:1;width:2px;transform-origin:1px 0;pointer-events:none} .an-cord{position:absolute;left:0;top:0;width:1.6px;height:74px;background:repeating-linear-gradient(170deg,#5a4a3a 0 2px,#3b2f25 2px 4px);border-radius:1px;box-shadow:1px 1px 1px rgba(0,0,0,.15)} .an-tag{position:absolute;left:-40px;top:70px;width:82px;height:120px;pointer-events:auto;cursor:pointer;border:0;padding:0;background:none;font-family:var(--serif);color:#2a211a;filter:drop-shadow(0 2px 1.5px rgba(50,55,45,.25)) drop-shadow(0 10px 10px rgba(50,55,45,.18))} .an-tag .b{position:absolute;inset:0;background:#E8E0D1;background-image:radial-gradient(circle at 30% 20%,rgba(255,255,255,.35),transparent 60%),repeating-linear-gradient(90deg,rgba(120,90,60,.035) 0 1px,transparent 1px 3px);clip-path:polygon(22% 0,78% 0,100% 14%,100% 100%,0 100%,0 14%)} .an-tag .e{position:absolute;left:50%;top:9px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:radial-gradient(circle,#EAE1D5 0 3.2px,#B89A6C 3.6px 5.4px,#8E7350 6px 8px,transparent 8.4px)} .an-tag .x{position:absolute;left:0;right:0;top:46px;text-align:center;font-style:italic;font-size:17px;line-height:1.08} .an-tag .g{position:absolute;inset:-14px;border-radius:12px;opacity:0;background:radial-gradient(closest-side,rgba(177,199,156,.75),rgba(177,199,156,0));pointer-events:none} .an-tag:hover .b{filter:brightness(1.05)} .an-tag:focus-visible{outline:2px solid #899D76;outline-offset:4px} .an-on .an-hanger{animation:an-drop .55s cubic-bezier(.3,1.25,.55,1) both,an-swing 2.2s .45s cubic-bezier(.36,0,.3,1) both} .an-on .an-tag .g{animation:an-blink 1.4s 2.4s ease-in-out both} .an-on .an-tag .b{animation:an-bright 1.4s 2.4s ease-in-out both} @keyframes an-drop{from{transform:translateY(-110px)}to{transform:translateY(0)}} @keyframes an-swing{0%{rotate:0deg}12%{rotate:-7deg}30%{rotate:5deg}48%{rotate:-3deg}64%{rotate:1.6deg}80%{rotate:-.7deg}100%{rotate:0deg}} @keyframes an-blink{0%,50%,100%{opacity:0}22%,72%{opacity:1}} @keyframes an-bright{0%,50%,100%{filter:none}22%,72%{filter:brightness(1.12)}} .an-paper{position:relative;text-align:left;font-family:var(--serif);color:#111;background:#F0EAE1;background-image:repeating-linear-gradient(0deg,rgba(120,90,60,.03) 0 1px,transparent 1px 3px);clip-path:polygon(0 0,100% 0,100.00% calc(100% - 0.3px),98.89% calc(100% - 0.0px),97.78% calc(100% - 0.0px),96.67% calc(100% - 1.3px),95.56% calc(100% - 0.6px),94.44% calc(100% - 0.4px),93.33% calc(100% - 1.9px),92.22% calc(100% - 2.9px),91.11% calc(100% - 2.2px),90.00% calc(100% - 3.4px),88.89% calc(100% - 4.7px),87.78% calc(100% - 5.2px),86.67% calc(100% - 4.4px),85.56% calc(100% - 5.8px),84.44% calc(100% - 6.1px),83.33% calc(100% - 6.0px),82.22% calc(100% - 6.9px),81.11% calc(100% - 6.0px),80.00% calc(100% - 5.6px),78.89% calc(100% - 5.0px),77.78% calc(100% - 5.2px),76.67% calc(100% - 6.6px),75.56% calc(100% - 6.4px),74.44% calc(100% - 5.7px),73.33% calc(100% - 3.8px),72.22% calc(100% - 3.7px),71.11% calc(100% - 3.2px),70.00% calc(100% - 3.6px),68.89% calc(100% - 4.0px),67.78% calc(100% - 2.0px),66.67% calc(100% - 2.7px),65.56% calc(100% - 2.8px),64.44% calc(100% - 1.7px),63.33% calc(100% - 1.2px),62.22% calc(100% - 0.3px),61.11% calc(100% - 1.5px),60.00% calc(100% - 2.2px),58.89% calc(100% - 3.1px),57.78% calc(100% - 3.2px),56.67% calc(100% - 3.2px),55.56% calc(100% - 3.0px),54.44% calc(100% - 2.2px),53.33% calc(100% - 2.7px),52.22% calc(100% - 2.0px),51.11% calc(100% - 0.8px),50.00% calc(100% - 1.5px),48.89% calc(100% - 1.7px),47.78% calc(100% - 1.0px),46.67% calc(100% - 1.0px),45.56% calc(100% - 0.0px),44.44% calc(100% - 0.0px),43.33% calc(100% - 0.0px),42.22% calc(100% - 0.0px),41.11% calc(100% - 0.5px),40.00% calc(100% - 0.4px),38.89% calc(100% - 0.0px),37.78% calc(100% - 0.0px),36.67% calc(100% - 0.0px),35.56% calc(100% - 1.1px),34.44% calc(100% - 0.1px),33.33% calc(100% - 0.9px),32.22% calc(100% - 0.5px),31.11% calc(100% - 1.0px),30.00% calc(100% - 1.9px),28.89% calc(100% - 0.9px),27.78% calc(100% - 1.1px),26.67% calc(100% - 0.7px),25.56% calc(100% - 2.7px),24.44% calc(100% - 3.1px),23.33% calc(100% - 2.0px),22.22% calc(100% - 3.5px),21.11% calc(100% - 2.7px),20.00% calc(100% - 2.3px),18.89% calc(100% - 1.8px),17.78% calc(100% - 0.7px),16.67% calc(100% - 0.0px),15.56% calc(100% - 0.1px),14.44% calc(100% - 1.5px),13.33% calc(100% - 0.5px),12.22% calc(100% - 0.1px),11.11% calc(100% - 0.1px),10.00% calc(100% - 0.0px),8.89% calc(100% - 0.0px),7.78% calc(100% - 1.3px),6.67% calc(100% - 1.1px),5.56% calc(100% - 0.4px),4.44% calc(100% - 0.9px),3.33% calc(100% - 0.6px),2.22% calc(100% - 2.6px),1.11% calc(100% - 2.1px),0.00% calc(100% - 3.2px))} .an-paper::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:14px;pointer-events:none;background:linear-gradient(#fff,#E1D3C1);clip-path:polygon(0.00% calc(100% - 5.3px),1.11% calc(100% - 5.1px),2.22% calc(100% - 6.1px),3.33% calc(100% - 3.1px),4.44% calc(100% - 4.3px),5.56% calc(100% - 4.0px),6.67% calc(100% - 4.6px),7.78% calc(100% - 3.6px),8.89% calc(100% - 2.0px),10.00% calc(100% - 2.1px),11.11% calc(100% - 2.1px),12.22% calc(100% - 2.1px),13.33% calc(100% - 3.3px),14.44% calc(100% - 4.9px),15.56% calc(100% - 3.4px),16.67% calc(100% - 2.6px),17.78% calc(100% - 3.6px),18.89% calc(100% - 5.0px),20.00% calc(100% - 4.1px),21.11% calc(100% - 5.6px),22.22% calc(100% - 6.9px),23.33% calc(100% - 5.2px),24.44% calc(100% - 6.2px),25.56% calc(100% - 5.2px),26.67% calc(100% - 2.7px),27.78% calc(100% - 4.3px),28.89% calc(100% - 3.2px),30.00% calc(100% - 5.1px),31.11% calc(100% - 4.5px),32.22% calc(100% - 2.9px),33.33% calc(100% - 3.3px),34.44% calc(100% - 3.6px),35.56% calc(100% - 4.1px),36.67% calc(100% - 1.9px),37.78% calc(100% - 1.9px),38.89% calc(100% - 1.9px),40.00% calc(100% - 3.8px),41.11% calc(100% - 3.7px),42.22% calc(100% - 1.9px),43.33% calc(100% - 3.3px),44.44% calc(100% - 3.6px),45.56% calc(100% - 2.9px),46.67% calc(100% - 3.3px),47.78% calc(100% - 3.7px),48.89% calc(100% - 3.6px),50.00% calc(100% - 3.1px),51.11% calc(100% - 4.4px),52.22% calc(100% - 4.9px),53.33% calc(100% - 5.4px),54.44% calc(100% - 5.6px),55.56% calc(100% - 5.5px),56.67% calc(100% - 6.6px),57.78% calc(100% - 6.5px),58.89% calc(100% - 5.1px),60.00% calc(100% - 4.3px),61.11% calc(100% - 3.7px),62.22% calc(100% - 2.4px),63.33% calc(100% - 3.9px),64.44% calc(100% - 3.8px),65.56% calc(100% - 5.3px),66.67% calc(100% - 4.6px),67.78% calc(100% - 5.4px),68.89% calc(100% - 6.3px),70.00% calc(100% - 6.1px),71.11% calc(100% - 5.9px),72.22% calc(100% - 7.1px),73.33% calc(100% - 6.2px),74.44% calc(100% - 9.2px),75.56% calc(100% - 9.0px),76.67% calc(100% - 9.3px),77.78% calc(100% - 7.8px),78.89% calc(100% - 6.7px),80.00% calc(100% - 8.1px),81.11% calc(100% - 7.9px),82.22% calc(100% - 8.5px),83.33% calc(100% - 9.2px),84.44% calc(100% - 8.0px),85.56% calc(100% - 8.4px),86.67% calc(100% - 7.4px),87.78% calc(100% - 8.0px),88.89% calc(100% - 6.9px),90.00% calc(100% - 6.1px),91.11% calc(100% - 4.9px),92.22% calc(100% - 6.1px),93.33% calc(100% - 3.7px),94.44% calc(100% - 3.1px),95.56% calc(100% - 2.7px),96.67% calc(100% - 3.4px),97.78% calc(100% - 3.1px),98.89% calc(100% - 2.6px),100.00% calc(100% - 3.0px),100.00% calc(100% - 0.3px),98.89% calc(100% - 0.0px),97.78% calc(100% - 0.0px),96.67% calc(100% - 1.3px),95.56% calc(100% - 0.6px),94.44% calc(100% - 0.4px),93.33% calc(100% - 1.9px),92.22% calc(100% - 2.9px),91.11% calc(100% - 2.2px),90.00% calc(100% - 3.4px),88.89% calc(100% - 4.7px),87.78% calc(100% - 5.2px),86.67% calc(100% - 4.4px),85.56% calc(100% - 5.8px),84.44% calc(100% - 6.1px),83.33% calc(100% - 6.0px),82.22% calc(100% - 6.9px),81.11% calc(100% - 6.0px),80.00% calc(100% - 5.6px),78.89% calc(100% - 5.0px),77.78% calc(100% - 5.2px),76.67% calc(100% - 6.6px),75.56% calc(100% - 6.4px),74.44% calc(100% - 5.7px),73.33% calc(100% - 3.8px),72.22% calc(100% - 3.7px),71.11% calc(100% - 3.2px),70.00% calc(100% - 3.6px),68.89% calc(100% - 4.0px),67.78% calc(100% - 2.0px),66.67% calc(100% - 2.7px),65.56% calc(100% - 2.8px),64.44% calc(100% - 1.7px),63.33% calc(100% - 1.2px),62.22% calc(100% - 0.3px),61.11% calc(100% - 1.5px),60.00% calc(100% - 2.2px),58.89% calc(100% - 3.1px),57.78% calc(100% - 3.2px),56.67% calc(100% - 3.2px),55.56% calc(100% - 3.0px),54.44% calc(100% - 2.2px),53.33% calc(100% - 2.7px),52.22% calc(100% - 2.0px),51.11% calc(100% - 0.8px),50.00% calc(100% - 1.5px),48.89% calc(100% - 1.7px),47.78% calc(100% - 1.0px),46.67% calc(100% - 1.0px),45.56% calc(100% - 0.0px),44.44% calc(100% - 0.0px),43.33% calc(100% - 0.0px),42.22% calc(100% - 0.0px),41.11% calc(100% - 0.5px),40.00% calc(100% - 0.4px),38.89% calc(100% - 0.0px),37.78% calc(100% - 0.0px),36.67% calc(100% - 0.0px),35.56% calc(100% - 1.1px),34.44% calc(100% - 0.1px),33.33% calc(100% - 0.9px),32.22% calc(100% - 0.5px),31.11% calc(100% - 1.0px),30.00% calc(100% - 1.9px),28.89% calc(100% - 0.9px),27.78% calc(100% - 1.1px),26.67% calc(100% - 0.7px),25.56% calc(100% - 2.7px),24.44% calc(100% - 3.1px),23.33% calc(100% - 2.0px),22.22% calc(100% - 3.5px),21.11% calc(100% - 2.7px),20.00% calc(100% - 2.3px),18.89% calc(100% - 1.8px),17.78% calc(100% - 0.7px),16.67% calc(100% - 0.0px),15.56% calc(100% - 0.1px),14.44% calc(100% - 1.5px),13.33% calc(100% - 0.5px),12.22% calc(100% - 0.1px),11.11% calc(100% - 0.1px),10.00% calc(100% - 0.0px),8.89% calc(100% - 0.0px),7.78% calc(100% - 1.3px),6.67% calc(100% - 1.1px),5.56% calc(100% - 0.4px),4.44% calc(100% - 0.9px),3.33% calc(100% - 0.6px),2.22% calc(100% - 2.6px),1.11% calc(100% - 2.1px),0.00% calc(100% - 3.2px))} .an-paper .t{font-style:italic;line-height:1;margin:0 0 6px} .an-paper .m{letter-spacing:.04em;font-variant:small-caps;color:#6b5f52} .an-paper .f{position:relative;height:16px;background:linear-gradient(to bottom,rgba(50,55,45,0) 0,rgba(50,55,45,.05) 40%,rgba(50,55,45,.17) 49%,rgba(255,255,255,.95) 52%,rgba(255,255,255,0) 72%)} .an-paper .f::after{content:\"\";position:absolute;left:0;right:0;top:9px;height:70px;background:linear-gradient(rgba(50,55,45,.045),rgba(50,55,45,0));pointer-events:none} .an-paper p{margin:0;color:#2a211a;line-height:1.55;white-space:pre-line} .an-paper .s{position:absolute;right:20px;bottom:22px;width:36px;height:36px;border-radius:50%;border:1.5px solid rgba(122,143,103,.75);display:grid;place-items:center;font-size:14px;letter-spacing:.04em;color:rgba(122,143,103,.85);transform:rotate(-12deg)} .an-card{position:absolute;z-index:1;width:210px;opacity:0;visibility:hidden;transform:translateX(-180px);transition:transform .9s cubic-bezier(.2,.9,.25,1),opacity .3s,visibility 0s .9s;filter:drop-shadow(0 1px 1px rgba(50,55,45,.2)) drop-shadow(0 10px 12px rgba(50,55,45,.18))} .an-open .an-card{opacity:1;visibility:visible;transform:translateX(0);transition:transform .9s cubic-bezier(.2,.9,.25,1),opacity .25s} .an-card .an-paper{padding:24px 20px 46px} .an-card .t{font-size:22px}.an-card .m{font-size:13px}.an-card .f{margin:10px -20px 8px;height:12px}.an-card p{font-size:14.5px;line-height:1.5}.an-card .s{width:24px;height:24px;font-size:9.5px;right:14px;bottom:16px;border-width:1.2px} .an-pin{position:absolute;left:50%;top:8px;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#E2D8C5,#839870 55%,#4B5243);box-shadow:1px 2px 2px rgba(0,0,0,.3);z-index:2} .an-close{position:absolute;right:4px;top:2px;z-index:2;border:0;background:none;font-size:18px;line-height:1;padding:6px;color:#8a7c6c;cursor:pointer} .an-slot{position:relative;z-index:1;overflow:hidden;padding:0 8px 22px;margin-left:auto;margin-right:auto;filter:drop-shadow(0 1px 1px rgba(50,55,45,.22)) drop-shadow(0 8px 9px rgba(50,55,45,.16))} .an-slot .an-paper{padding:28px 24px 56px;transform:translateY(-102%);transform-origin:50% 0} .an-slot .an-paper.short{padding-bottom:30px} .an-on .an-slot .an-paper{animation:an-feed 1.6s .45s cubic-bezier(.22,.8,.3,1) both} @keyframes an-feed{0%{transform:translateY(-102%) rotate(0)}70%{transform:translateY(2%) rotate(.6deg)}85%{transform:translateY(-1%) rotate(-.3deg)}100%{transform:translateY(0) rotate(.15deg)}} .an-slot .t{font-size:27px}.an-slot .m{font-size:14.5px}.an-slot .f{margin:14px -24px 12px}.an-slot p{font-size:16.5px}.an-slot .s{width:32px;height:32px;font-size:12px;right:16px;bottom:20px} .an-paper[style*=\"--tb\"]::after{clip-path:var(--tb)} @media (prefers-reduced-motion:reduce){.an-on .an-hanger,.an-on .an-tag .g,.an-on .an-tag .b,.an-on .an-slot .an-paper{animation:none}.an-slot .an-paper{transform:none}.an-card{transition:none}}";
  document.head.appendChild(st);

  var list = data.filter(function (a) { return a && a.file && !a.example; });
  var info = list.map(function (a) { return { title: a.title || "", year: a.year || a.date || "", medium: a.medium || a.place || "", text: a.description || "" }; });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function key(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
  function has(n) { return !!(n.year || n.medium || n.text); }
  function inner(n) {
    var meta = [n.year, n.medium].filter(Boolean).join(" \u00b7 ");
    return (n.title ? '<div class="t">' + esc(n.title) + '</div>' : '') +
      (meta ? '<div class="m">' + esc(meta) + '</div>' : '') +
      (n.text ? '<div class="f"></div><p>' + esc(n.text) + '</p>' : '') +
      '<div class="s" aria-hidden="true">MD</div>';
  }

  var slides = [].slice.call(gal.querySelectorAll(".slide"));
  var parts = slides.map(function (fig, i) {
    var h = document.createElement("div");
    h.className = "an-hanger";
    h.innerHTML = '<div class="an-cord"></div><button class="an-tag" type="button" aria-expanded="false"><span class="g"></span><span class="b"></span><span class="e"></span><span class="x">' + (/\/(photography|off-the-page)\//.test(location.pathname) ? 'About<br>this<br>photograph' : 'About<br>this piece') + '</span></button>';
    var c = document.createElement("div");
    c.className = "an-card";
    c.setAttribute("role", "region");
    var s = document.createElement("div");
    s.className = "an-slot";
    var frame = fig.querySelector(".slide-frame");
    fig.appendChild(h); fig.appendChild(c);
    frame.parentNode.insertBefore(s, frame.nextSibling);
    var tag = h.querySelector(".an-tag");
    function setOpen(o) { fig.classList.toggle("an-open", o); tag.setAttribute("aria-expanded", o ? "true" : "false"); }
    tag.addEventListener("click", function (e) { e.stopPropagation(); setOpen(!fig.classList.contains("an-open")); });
    c.addEventListener("click", function (e) { if (e.target.closest(".an-close")) setOpen(false); });
    return { fig: fig, img: fig.querySelector(".piece-open img"), frame: frame, hanger: h, card: c, slot: s, setOpen: setOpen };
  });

  function tear(el, seed) {
    var h = 2166136261, i; for (i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    function rnd() { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    var N = 90, ph1 = rnd() * 6.28, ph2 = rnd() * 6.28, f1 = 1.5 + rnd() * 2.5, f2 = 4 + rnd() * 4, a1 = 2 + rnd() * 2, a2 = 0.8 + rnd() * 1.2, y = 3, ys = [], k;
    for (k = 0; k <= N; k++) {
      var x = k / N;
      y += (rnd() - 0.5) * 2.2;
      var v = 3.2 + a1 * Math.sin(x * f1 * 6.28 + ph1) + a2 * Math.sin(x * f2 * 6.28 + ph2) + (y - 3) * 0.45;
      if (rnd() < 0.05) v += 1.5 + rnd() * 1.5;
      ys.push(Math.max(0, Math.min(8, v)));
    }
    var low = [], up = [];
    for (k = 0; k <= N; k++) {
      var px = (k / N * 100).toFixed(2) + "%";
      low.push(px + " calc(100% - " + ys[k].toFixed(1) + "px)");
      up.push(px + " calc(100% - " + (ys[k] + 2 + rnd() * 1.6).toFixed(1) + "px)");
    }
    el.style.clipPath = "polygon(0 0,100% 0," + low.slice().reverse().join(",") + ")";
    el.style.setProperty("--tb", "polygon(" + up.join(",") + "," + low.slice().reverse().join(",") + ")");
  }

  function fill() {
    parts.forEach(function (p, i) {
      var n = info[i] || { title: "" };
      p.card.setAttribute("aria-label", "About " + (n.title || (/\/(photography|off-the-page)\//.test(location.pathname) ? "this photograph" : "this piece")));
      p.card.innerHTML = '<span class="an-pin"></span><button class="an-close" type="button" aria-label="Close">&times;</button><div class="an-paper">' + inner(n) + '</div>';
      p.slot.innerHTML = '<div class="an-paper' + (n.text ? '' : ' short') + '">' + inner(n) + '</div>';
      var pc = p.card.querySelector(".an-paper"), ps = p.slot.querySelector(".an-paper"), sd = (n.title || "") + "|" + i;
      if (pc) tear(pc, sd + "c"); if (ps) tear(ps, sd + "s");
      p.has = has(n); p.title = n.title;
    });
    layout();
  }

  function layout() {
    parts.forEach(function (p) {
      var f = p.fig.getBoundingClientRect(), r = p.img.getBoundingClientRect();
      if (!r.width) return;
      var cw = Math.min(210, f.right - r.right - 24);
      var tagMode = window.innerWidth > 700 && cw >= 180;
      p.fig.classList.toggle("an-tagmode", tagMode && p.has);
      p.fig.classList.toggle("an-sheetmode", !tagMode && !!(p.has || p.title));
      if (!tagMode) p.setOpen(false);
      if (tagMode) {
        p.hanger.style.left = (r.right - f.left - 54) + "px";
        p.hanger.style.top = (r.bottom - f.top - 26) + "px";
        p.card.style.left = (r.right - f.left - 10) + "px";
        p.card.style.width = cw + "px";
        var ch = p.card.offsetHeight || 260;
        p.card.style.top = Math.max(r.top - f.top + 10, r.bottom - f.top - ch + 6) + "px";
      } else {
        var fr = p.frame.getBoundingClientRect();
        p.slot.style.width = Math.max(220, r.width - 8) + "px";
        p.slot.style.marginTop = (-(fr.bottom - r.bottom) - 24) + "px";
      }
    });
  }

  var track = gal.querySelector(".track");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var fig = e.target;
        if (e.isIntersecting) { fig.classList.remove("an-on"); void fig.offsetWidth; fig.classList.add("an-on"); }
        else { fig.classList.remove("an-on"); var p = parts[slides.indexOf(fig)]; if (p) p.setOpen(false); }
      });
    }, { root: track, threshold: 0.6 });
    slides.forEach(function (s) { io.observe(s); });
  } else { slides.forEach(function (s) { s.classList.add("an-on"); }); }

  parts.forEach(function (p) { if (p.img && !p.img.complete) p.img.addEventListener("load", layout); });
  var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(layout, 120); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") parts.forEach(function (p) { p.setOpen(false); }); });
  fill();

  /* ---------- Google Sheet: Page, File, Title, Year, Medium / Place, Writing ---------- */
  function csv(text) {
    var rows = [], row = [], cur = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(cur); cur = ""; }
      else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
      else if (c !== "\r") cur += c;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  if (SHEET.indexOf("http") === 0 && window.fetch) {
    fetch(SHEET, { cache: "no-store" }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (text) {
      var rows = csv(text); if (rows.length < 2) return;
      var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
      var col = function (n) { return head.indexOf(n); };
      var cF = col("file"), cT = col("title"), cY = col("year"), cW = col("writing"), cM = -1;
      head.forEach(function (h, i) { if (cM < 0 && (h.indexOf("medium") === 0 || h.indexOf("place") === 0)) cM = i; });
      rows.slice(1).forEach(function (row) {
        var get = function (c) { return c < 0 ? "" : (row[c] || "").trim(); };
        var f = key(get(cF)), ti = key(get(cT));
        list.forEach(function (a, i) {
          if ((f && key(a.file) === f) || (!f && ti && key(a.title) === ti)) {
            info[i] = { title: get(cT) || info[i].title, year: get(cY), medium: get(cM), text: get(cW) };
            if (get(cT)) {
              a.title = get(cT);
              var fc = slides[i] && slides[i].querySelector("figcaption");
              if (!fc && slides[i]) { fc = document.createElement("figcaption"); slides[i].querySelector(".slide-frame").insertAdjacentElement("afterend", fc); }
              if (fc) { var t = fc.querySelector(".t"); if (!t) { t = document.createElement("span"); t.className = "t"; fc.insertBefore(t, fc.firstChild); } t.textContent = a.title; }
            }
          }
        });
      });
      fill();
    }).catch(function () {});
  }
})();
