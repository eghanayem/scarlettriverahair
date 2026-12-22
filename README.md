# scarlettriverahair.com

The website for Scarlett Rivera Hair, hosted on Cloudflare Pages.

**Cloudflare settings:** build command `npm run build`, build output directory `site`, production branch `main`.
Every change to `main` rebuilds and updates the live site.

- **Text and prices:** `ui_kits/website/` (`About.jsx`, `Services.jsx`, `Bridal.jsx`, `Gallery.jsx`, `Footer.jsx`)
- **Colors and fonts:** `tokens.css`
- **Add a gallery photo:** put it in `assets/gallery/`, then add a line to the list at the top of `ui_kits/website/Gallery.jsx`.
  The page mixes big and small photos on its own and never crops them. The first photo in the list is big.
- **View it on a computer:** `npm install`, `npm run preview`, then open `site/index.html`.

This repo is public: keep client documents and private photos out of it.
