/* ==========================================================================
   VISUAL ART
   The list now lives in js/data/artwork.json and is edited in Pages CMS
   (app.pagescms.org). This file reads it before the page is drawn.
   If it can't be read, the list below is used instead.
   ========================================================================== */
(function () {
  try {
    var src = (document.currentScript && document.currentScript.src) || "";
    var x = new XMLHttpRequest();
    x.open("GET", new URL("artwork.json", src || location.href).href + "?t=" + Date.now(), false);
    x.send();
    if (x.status >= 200 && x.status < 300) {
      var list = JSON.parse(x.responseText);
      if (Array.isArray(list)) {
        window.ARTWORK = list.filter(Boolean).map(function (o) {
          var f = String(o.file || "");
          try { f = decodeURIComponent(f.split("/").pop()); } catch (e) { f = f.split("/").pop(); }
          return Object.assign({}, o, { file: f });
        });
        return;
      }
    }
  } catch (e) {}
  /* ---- fallback: the old list ---- */
/* ==========================================================================
   VISUAL ART
   1. Put the image in the folder  images/art/
   2. Add an entry below with the same file name.
   There is no limit: add as many as you like.
   The newest work should go at the top. Images are never cropped.

   file         The image's file name, e.g. "harmattan-study.jpg"
   title        Optional
   year         Optional
   medium       Optional, e.g. "Digital collage"
   description  Optional. A short note shown in a box under the work
                (and in the large view). Leave it "" for the title alone.
   alt          A short description of what the image shows, for visitors
                who can't see it (screen readers, slow connections)
   ========================================================================== */

window.ARTWORK = [
   { file: "fallen.jpeg", title: "Fallen", year: "", medium: "", description: "", alt: "Fallen, artwork by Martins Deep" },
   { file: "guitarboi.jpeg", title: "Guitar Boi", year: "", medium: "", description: "", alt: "Guitar Boi, artwork by Martins Deep" },
   { file: "longneck-artwork.jpeg", title: "Longneck", year: "", medium: "", description: "", alt: "" },
{ file: "dazzled-art.jpeg", title: "Dazzled", year: "", medium: "", description: "", alt: "" },
  { file: "birdwatcher.jpg", title: "Bird Watcher", year: "2023", medium: "", description: "", alt: "Bird Watcher, artwork by Martins Deep" },
  { file: "mask.jpg", title: "Mask", year: "2023", medium: "", description: "", alt: "Mask, artwork by Martins Deep" },
  { file: "nomad.jpg", title: "Nomad", year: "2022", medium: "", description: "", alt: "Nomad, artwork by Martins Deep" },
];

})();
