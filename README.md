# Argus-Lib.github.io

The Argus-Lib organization website — a static, dependency-free homepage served by
GitHub Pages at **https://argus-lib.github.io/**.

## Layout

```
index.html          single-page site (hero, features, project catalogue, CAPTCHA spotlight, philosophy, get started)
assets/style.css    dark glass-morphic design system (responsive)
assets/app.js       nav, reveal-on-scroll, project filter, stat counters
assets/logo.jpg     organization logo (1024×1024 master)
assets/logo-180.png favicon / apple-touch-icon (derived from logo.jpg)
LICENSE             Apache-2.0
.nojekyll           serve files verbatim (no Jekyll processing)
```

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

GitHub Pages serves this repository's default branch root. Push to `main`, then
in **Settings → Pages** choose **Source: Deploy from a branch → `main` / `/ (root)`**
(if it isn't picked up automatically for a `<org>.github.io` repo).

Custom domain: add it under Settings → Pages → Custom domain (creates `CNAME`),
then configure a CNAME DNS record pointing at `argus-lib.github.io`.

```bash
git push -u origin main      # first push creates github.com/Argus-Lib/Argus-Lib.github.io
```

## Editing the catalogue

Project cards in the `#projects` section of `index.html` carry `data-tags`
(`stable`, `core`, `traffic`, `identity`, `ops`, `scaffold`) that drive the
filter chips. Update the card tags and the chip counts together when adding a
project.
