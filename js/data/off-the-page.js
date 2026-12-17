/* ==========================================================================
   OFF THE PAGE
   The list now lives in js/data/off-the-page.json and is edited in Pages CMS
   (app.pagescms.org). This file reads it before the page is drawn.
   If it can't be read, the list below is used instead.
   ========================================================================== */
(function () {
  try {
    var src = (document.currentScript && document.currentScript.src) || "";
    var x = new XMLHttpRequest();
    x.open("GET", new URL("off-the-page.json", src || location.href).href + "?t=" + Date.now(), false);
    x.send();
    if (x.status >= 200 && x.status < 300) {
      var list = JSON.parse(x.responseText);
      if (Array.isArray(list)) {
        window.OFF_THE_PAGE = list.filter(Boolean).map(function (o) {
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
   OFF THE PAGE
   Everyday moments: classes, readings, friends, places.
   1. Put the photo in the folder  images/off-the-page/
   2. Add a line below with exactly the same file name.
   There is no limit: add as many as you like. Newest at the top.

   file         The photo's file name
   title        Optional. A short caption, e.g. "Last day of class"
   date         Optional, e.g. "December 2026"
   description  Optional. A line or two, shown in a box under the photo
   alt          A short description of what the photo shows
   ========================================================================== */

window.OFF_THE_PAGE = [
   { file: "waterwatcher.jpeg", title: "Water Watcher", date: "", description: "", alt: "A person rests one hand against a tree as he looks toward a lake." },
   { file: "lonetree.jpeg", title: "Lonetree", date: "", description: "", alt: "A lone tree standing in the middle of a body of water." },
  { file: "kickball.jpg", title: "", date: "", description: "", alt: "Martins Deep leaning on a chain-link fence in the sun, smiling down at a red kickball in his hands" },
  { file: "sunglasses.jpg", title: "", date: "", description: "", alt: "Black-and-white selfie of Martins Deep in sunglasses and a denim jacket under a cloudy sky" },

  { file: "reading-at-novel.jpg", title: "", date: "", description: "", alt: "Martins Deep reading into a microphone in front of the novel. bookstore sign, with shelves and plants behind him" },
  
];

})();
