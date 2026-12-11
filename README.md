# Martins Deep — personal archive

Poetry, visual art, photography and life off the page.
A plain static website: no build step, no frameworks. Upload the files and it works.

## Putting it on GitHub (replacing the old site)

1. Open your website's repository on GitHub.
2. **Keep the file called `CNAME`** if your repository has one. It holds your domain name.
   Delete everything else from the old site.
3. Click **Add file → Upload files**, and drag in *everything inside* this folder
   (not the folder itself). `index.html` must sit at the top level, next to `CNAME`.
   Hidden file: also upload `.nojekyll` (on a Mac, press Cmd + Shift + . to see it).
4. Click **Commit changes**. The new site is live at your domain within a minute or two.

If you have no `CNAME` file: go to **Settings → Pages**, type your domain under
*Custom domain*, save, and tick **Enforce HTTPS** once it's available.

## Adding new work

Everything you'll change lives in `js/data/`. Each file explains itself at the top.
There's no limit on how many items any list can hold.

| To add…                        | Put the image in…        | Then edit…                 |
|--------------------------------|--------------------------|----------------------------|
| A published poem               | —                        | `js/data/poetry.js`        |
| A forthcoming publication      | —                        | `js/data/forthcoming.js`   |
| An artwork                     | `images/art/`            | `js/data/artwork.js`       |
| A photograph                   | `images/photography/`    | `js/data/photography.js`   |
| An Off the Page photo          | `images/off-the-page/`   | `js/data/off-the-page.js`  |
| A book you're reading          | `images/books/` (cover)  | `js/data/reading.js`       |
| A favourite poem               | —                        | `js/data/reading.js`       |
| A portrait (About page)        | `images/portrait/`       | `js/data/profile.js`       |
| Bio, email, social links       | —                        | `js/data/profile.js`       |
| Spotify playlist               | —                        | `js/data/listening.js`     |

Tips:
- File names must match exactly, capitals included (`Photo.JPG` is not `photo.jpg`).
- Keep images under about 2000 pixels on the long side so pages load fast.
- Newest work goes at the top of each list.
- Every photo or artwork can have a `title`, a `description` (shown in a box under it)
  and an `alt` (a short description for visitors who can't see the image).

## What's where

```
index.html           Welcome page (Sankofa bird, Enter)
home/                Home: sections, books, favourite poems
poetry/              Published poems + Forthcoming
visual-art/          Swipeable artwork gallery
photography/         Swipeable photography gallery
off-the-page/        Swipeable everyday photos + Spotify playlist
about/               Bio, swipeable portraits, contact
404.html             Shown for any address that doesn't exist
css/style.css        All the styling (dark teal accent: --accent)
js/site.js           Builds the pages from the lists in js/data/
js/data/             Your content
images/              All pictures
```

© Martins Deep. All rights reserved.
