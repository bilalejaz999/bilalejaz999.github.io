# Bilal Ejaz portfolio

Static one-page portfolio. No build step: `index.html` plus images in `img/`.

- Live on GitHub Pages from the `main` branch (repo `bilalejaz999.github.io`).
- Netlify deploys the same branch; `netlify.toml` publishes the repo root. The contact form uses Netlify Forms, so submissions only arrive on the Netlify-hosted copy. Elsewhere it shows an email/WhatsApp fallback.

## Updating
- Racecourse cities: add a render to `img/` (JPEG, about 1600px wide) and a row to the `R` array in the script at the bottom of `index.html`.
- Environment projects: add a row to the `E` array (title, year, engine, ArtStation link, image URL, one line). Images can be local (`img/...`) or the image URL from the ArtStation post. If an image fails to load, the card shows a "View on ArtStation" link instead.
- Code projects and experience are plain HTML in `index.html`.
