# Tornyx website

The landing page for [Tornyx Weather Dashboard](https://github.com/metman2013/Tornyx):
what it is, screenshots, supported stations, the ways to run it, and download
buttons for the newest release.

It's a plain static page: `index.html`, `style.css`, `site.js` and `img/`.
No build step. To preview it, run `python3 -m http.server` in this folder and
open http://localhost:8000.

## How it stays current

The download buttons and version number are filled in by `site.js` from
GitHub's API (`releases/latest` of metman2013/Tornyx), so a new Tornyx release
shows up here without touching this repo. If GitHub can't be reached, the
buttons open the release page instead.

## Publishing

`.github/workflows/pages.yml` publishes the site to GitHub Pages on every push
to `main`.

1. **Settings → Pages → Build and deployment → Source: GitHub Actions** (one time).
2. **Custom domain:** add a `CNAME` file containing the domain (for example
   `tornyx.org`), point the domain's DNS at GitHub Pages, then enter the same
   domain under Settings → Pages and tick *Enforce HTTPS*.
3. Once the domain is set, change `og:image` in `index.html` to the full
   address (`https://<domain>/img/og.jpg`) so link previews show the picture.

## Screenshots

The pictures in `img/` were taken from Tornyx's built-in demo data
(`DATA_SOURCE=demo`). `og.jpg` is the 1200×630 link-preview image.
