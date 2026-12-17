/* ==========================================================================
   PHOTOGRAPHY
   The list now lives in js/data/photography.json and is edited in Pages CMS
   (app.pagescms.org). This file reads it before the page is drawn.
   If it can't be read, the list below is used instead.
   ========================================================================== */
(function () {
  try {
    var src = (document.currentScript && document.currentScript.src) || "";
    var x = new XMLHttpRequest();
    x.open("GET", new URL("photography.json", src || location.href).href + "?t=" + Date.now(), false);
    x.send();
    if (x.status >= 200 && x.status < 300) {
      var list = JSON.parse(x.responseText);
      if (Array.isArray(list)) {
        window.PHOTOGRAPHY = list.filter(Boolean).map(function (o) {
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
   PHOTOGRAPHY
   1. Put the photograph in the folder  images/photography/
   2. Add a line below with exactly the same file name (capitals included).
   There is no limit: add as many as you like.
   The newest work should go at the top. Photographs are never cropped.

   file         The image's file name, e.g. "lagos-dusk.jpg"
   title        Optional
   year         Optional
   place        Optional, e.g. "Memphis"
   description  Optional. A short note shown in a box under the photograph
                (and in the large view). Leave it "" for the title alone.
   alt          A short description of what the photograph shows
   ========================================================================== */

window.PHOTOGRAPHY = [
   { file: "tule the great.jpeg", title: "Tule the Great", year: "", place: "", description: "", alt: "Tule the Great, photograph by Martins Deep" },
    { file: "draped-1.jpg", title: "", year: "", place: "", description: "", alt: "Sepia photograph of a man in profile, head tipped back toward the light, a dark cloth draped over his shoulder" },
    { file: "draped-2.jpg", title: "", year: "", place: "", description: "", alt: "Warm sepia photograph of a man leaning back against a wall, face lifted into soft light, cloth falling over one shoulder" },
    { file: "looking-up.jpg", title: "", year: "", place: "", description: "", alt: "A man in a black beret and shearling-collared corduroy jacket leans his head back against a textured wall, eyes closed" },
   { file: "arms-folded.jpg", title: "", year: "", place: "", description: "", alt: "Close, sepia-toned photograph of a man's face half-hidden beneath his folded arms, one eye catching the light" },
   { file: "doorboy.jpeg", title: "Doorboy", year: "", place: "", description: "", alt: "" },
{ file: "whispers-of-hope.jpeg", title: "Whisper of Hope", year: "", place: "", description: "", alt: "" },
 
 
 
  
  { file: "carried.jpg", title: "", year: "", place: "", description: "", alt: "Black-and-white photograph of a smiling boy carrying a younger boy on his back in tall grass, a telecom mast and cloudy sky behind them" },
  { file: "the-wire.jpg", title: "", year: "", place: "", description: "", alt: "Black-and-white photograph of a boy holding a bent wire fence, looking upward through it" },
];

})();
