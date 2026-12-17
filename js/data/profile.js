/* ==========================================================================
   PROFILE — everything about you, in one place
   Used by the home page, the About page and the footer of every page.
   ========================================================================== */

window.PROFILE = {

  // Shown under the big headline on the home page
  intro: "My artistic practice is an act of inquiry into the human condition, experience and the world.",

  // Your portraits on the About page, flipped through like the galleries.
  // The files live in images/portrait/. No limit: add as many as you like,
  // in the order you want them shown.
  portraits: [
     { file: "headshot2.jpeg", alt: "Portrait of Martins Deep" },
{ file: "headshot1.jpeg", alt: "Portrait of Martins Deep" },
{ file: "headshot3.jpeg", alt: "Portrait of Martins Deep" },
{ file: "headshot4.jpeg", alt: "Portrait of Martins Deep" },
    { file: "Portrait.JPG", alt: "Portrait of Martins Deep" },
    { file: "portrait-2.jpg", alt: "Martins Deep in a denim jacket and glasses, looking to the side in warm light" },
  ],

  // Full biography for the About page. Each item in quotes is one paragraph.
  biography: [
    "Martins Deep, winner of the 2025 Furious Flower Poetry Prize, is a multidisciplinary artist working across poetry, photography, and digital media. His work appears or is forthcoming in *Callaloo*, *AGNI*, *Magma*, *Washington Square Review*, *New Delta Review*, *Nimrod*, *Transition*, *New Ohio Review*, *Michigan Quarterly Review*, and *SmokeLong Quarterly*, among others. He is currently pursuing an MFA in Creative Writing at the University of Memphis."
  ],

  // Contact. Shown on the About page and in the footer of every page.
  email: "themartinsdeep@gmail.com",
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/themartinsdeep" },
    { name: "X", url: "https://x.com/martinsdeep1" },
     { name: "Facebook", url: "https://www.facebook.com/share/1PVcWu55pb/" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/martins-deep" }
  ],

  // Kept for later. These are not shown on the site at the moment.
  awards: [
    { title: "Furious Flower Poetry Prize", detail: "Winner", year: "2025" }
  ],
  education: [
    { title: "MFA in Creative Writing", detail: "University of Memphis", year: "" }
  ],
  cv: ""
};
/* Portraits now live in js/data/portraits.json, edited in Pages CMS. */
(function(){if(!window.PROFILE||!/\/about(\/|$)/.test(location.pathname))return;try{var x=new XMLHttpRequest();x.open("GET",new URL("portraits.json",document.currentScript.src).href+"?t="+Date.now(),false);x.send();if(x.status>=200&&x.status<300){var l=JSON.parse(x.responseText);if(Array.isArray(l)&&l.length)PROFILE.portraits=l.filter(Boolean).map(function(o){var f=String(o.file||"").split("/").pop();try{f=decodeURIComponent(f)}catch(e){}return Object.assign({},o,{file:f})});}}catch(e){}})();
