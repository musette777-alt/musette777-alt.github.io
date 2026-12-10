# The Martins Deep

The personal website of Martins Deep: poetry, other side quests in writing, visual art and photography.

It is built from plain HTML, CSS and JavaScript. There is nothing to install, no database, and no monthly cost. GitHub Pages can publish the folder exactly as it is.

---

## What's in the folder

```
the-martins-deep/
├── index.html                     Welcome page: the first thing visitors see
├── home/index.html                Home: the four sections   → yoursite/home/
├── poetry/index.html              Poetry                    → yoursite/poetry/
├── other-side-quests/index.html   Other Side Quests         → yoursite/other-side-quests/
├── visual-art/index.html          Visual art gallery        → yoursite/visual-art/
├── photography/index.html         Photography               → yoursite/photography/
├── about/index.html               About                     → yoursite/about/
├── 404.html                       Shown when an address doesn't exist
│
├── css/style.css                  The whole look: colours, fonts, layouts
├── js/site.js                     Behaviour: menu, galleries, lightbox, lists
├── js/data/                       ← YOUR CONTENT LIVES HERE
│   ├── profile.js                 Intro, biography, awards, education, CV, contact
│   ├── poetry.js                  Published poems
│   ├── side-quests.js             Essays, reflections, other writing
│   ├── artwork.js                 Digital artwork
│   └── photography.js             Photographs
│
├── images/
│   ├── portrait/                  Your portrait (portrait.jpg)
│   ├── art/                       Artwork images
│   ├── photography/               Photographs
│   └── share.png                  The picture shown when the site is shared
├── files/                         Your CV (PDF)
├── favicon.svg                    The small icon in the browser tab
└── apple-touch-icon.png           The icon when saved to a phone's home screen
```

**How the three languages work together.**
HTML is the *content and structure* of each page. CSS is *how it looks*. JavaScript is *what it does*: it opens the menu on phones, runs the large image view, and reads your lists in `js/data/` to build the poetry archive, galleries and About page.

You will almost only ever edit the files in `js/data/` and add images.

---

## Editing rules (read once)

The data files are JavaScript lists. Each entry sits between `{` and `}` and is followed by a comma.

- Keep the quotation marks around text: `title: "My Poem",`
- Keep the comma at the end of each line inside an entry, **except the last one**.
- Keep a comma between entries: `},` then the next `{`.
- If you need a quotation mark inside text, use a curly one (“ ”) or an apostrophe.

If a page suddenly shows nothing, a comma or quotation mark is usually missing in the file you just edited.

Anything in **[square brackets]** is a placeholder and shows in grey italics on the site until you replace it.

---

## Edit the welcome page

The welcome page is `index.html` at the top of the folder. It has no scripts and no images, so it opens almost instantly. To change the welcome, open it and edit the sentence under `<!-- EDIT: your welcome -->`. Keep it short.

## Edit the home page

Open `js/data/profile.js` and change `intro`: the two or three sentences beside your portrait.

Your portrait: save it as `images/portrait/portrait.jpg` (or change `portrait` in `profile.js` to your file's name). A portrait in a 4:5 shape (e.g. 1200 × 1500 pixels) fits best.

The home page shows poems and side quests marked `featured: true`, the first three artworks, and the first four photographs, in this order: Poetry, Visual Art, Photography, Other Side Quests.

---

## Add a poem

Open `js/data/poetry.js`, copy an entry, paste it at the top of the list, and change it:

```js
{
  title: "The Name of the Poem",
  publication: "The Journal",
  date: "2026-09",
  description: "",
  url: "https://thejournal.com/the-poem",
  featured: false
},
```

- `date` is year and month (`"2026-09"`), or just a year (`"2026"`). The page sorts newest first and groups by year automatically.
- `featured: true` also puts it on the home page and in Selected publications on the About page.
- Delete the three example entries (the ones with `example: true`) when you add your own.

## Add an Other Side Quest

Same as poems, in `js/data/side-quests.js`, with one extra line, `type` (Essay, Reflection, or anything you like):

```js
{
  title: "The Essay",
  publication: "The Magazine",
  date: "2026-04",
  type: "Essay",
  description: "",
  url: "https://themagazine.com/the-essay",
  featured: true
},
```

## Add artwork

1. Save the image (JPG, about 2000 pixels on the longest side and under 500 KB) in `images/art/`. Use simple file names: lowercase, hyphens, no spaces, e.g. `harmattan-study.jpg`.
2. Add an entry at the top of `js/data/artwork.js`:

```js
{ file: "harmattan-study.jpg", title: "Harmattan Study", year: "2026", medium: "Digital collage", description: "", alt: "Describe what the image shows" },
```

Images keep their own proportions and are never cropped. Visitors click an image to see it large, then use the arrows, arrow keys or a swipe to move between works.

Delete the example entries and the `example-*.svg` files in `images/art/` when you add your own.

## Add photographs

The same as artwork, using `images/photography/` and `js/data/photography.js`. Use `place` instead of `medium`.

## Update your biography

All in `js/data/profile.js`:

- `biography`: each item in quotes is one paragraph
- `awards` and `education`: one line each, newest first
- `cv`: put your PDF in `files/` and write its name, e.g. `cv: "martins-deep-cv.pdf",`
- `email` and `socials`: these appear on the About page and in every footer

An empty list (`awards: []`) hides that section completely.

## Change the look

Everything visual is in `css/style.css`. The colours and fonts are at the very top, under "1. Colours, fonts, sizes":

- `--ink` is the blue pen colour used for all text.
- `--paper` is the white background.
- `--hand` is the handwritten font (Caveat) used for headings, titles and the menu; `--serif` (EB Garamond) is used for reading text.

---

## Preview on your computer

Double-clicking `index.html` shows the welcome page, but links between pages work best through a small local server. In a terminal, inside the folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. The welcome page opens first; "Come in" leads to the home page. (Stop it with Ctrl + C.)

---

## Publish with GitHub Pages

1. Create a free account at github.com.
2. Create a new **public** repository named exactly **`yourusername.github.io`** (with your own username). This name makes the site live at `https://yourusername.github.io` and keeps the 404 page working.
3. Upload everything in this folder (not the folder itself) to the repository, and commit.
4. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, folder: / (root) → Save**.
5. After a minute or two, your site is live.

## Update the site later

Edit a file (on github.com, click the file, then the pencil icon), make your change, and click **Commit changes**. The live site updates within a minute or two. Add images with **Add file → Upload files** inside the right folder.

## Use your own domain (optional)

Buy a domain (e.g. from Namecheap, Porkbun or Cloudflare). In the repository: **Settings → Pages → Custom domain**, enter it and save. Then add the DNS records GitHub shows you at your domain provider, and tick **Enforce HTTPS** once it's available.

After the domain works, open each page's `<head>` and change `og:image` to the full address, e.g. `https://themartinsdeep.com/images/share.png`, so the sharing picture shows on every platform.
