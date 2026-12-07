# Lorena's Gallery

A simple, free website showing Lorena's religious artwork, in English and Spanish.
Plain HTML/CSS/JavaScript: no build step and nothing to install.

## Files

| File | What it is |
|---|---|
| `artworks.js` | **The list of artworks.** Edit this to add, change or remove pieces. |
| `images/` | Artwork photos. |
| `config.js` | Zelle info, contact email, Formspree form ID. |
| `i18n.js` | All page text in English and Spanish (bio, "how to buy", etc.). |
| `index.html`, `styles.css`, `app.js` | The page itself. Rarely needs changes. |

## Add a new artwork

1. Resize the photo so the long side is about 1600px and the file is under ~500 KB
   (on a Mac: open in Preview → Tools → Adjust Size). Use a simple filename with no spaces, e.g. `santa-rosa.jpg`.
2. Put it in the `images/` folder (on github.com: open the folder → **Add file → Upload files**).
3. Open `artworks.js` (on github.com: click the pencil ✏️ to edit) and add an entry. Copy an existing one and change it.
   Watch the commas: every entry except the last is followed by `,`.

```json
{
  "id": "santa-rosa",
  "image": "images/santa-rosa.jpg",
  "title": { "en": "Saint Rose of Lima", "es": "Santa Rosa de Lima" },
  "description": { "en": "English description…", "es": "Descripción en español…" },
  "medium": { "en": "Oil on canvas", "es": "Óleo sobre lienzo" },
  "size": "18 x 24 in",
  "price": 400,
  "status": "available"
}
```

`status` is one of `available`, `sold` (shows a "Sold" badge, hides the inquiry button) or `commission`.
Pieces appear in the same order as in the file. Delete the three sample entries and `images/sample-*.svg` once real art is in.

4. Commit the change. The live site updates within a minute or two.

## Preview on your computer

Double-click `index.html` to open it in your browser. If an artwork you added doesn't show up,
there is probably a typo in `artworks.js` (often a missing comma or quote).

## Put it online for free (GitHub Pages)

1. On github.com create a new **public** repository named `lorenasgallery` (no README, no license).
2. In this folder:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/lorenasgallery.git
   git push -u origin main
   ```
3. On GitHub: repository **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. After a minute the site is at `https://YOUR-USERNAME.github.io/lorenasgallery/`.

## Contact form (free)

1. Sign up at https://formspree.io with Lorena's email (free plan: 50 messages/month).
2. Create a form; copy its ID (the part after `/f/` in the endpoint, e.g. `xyzabcde`).
3. Put it in `config.js` as `formspreeId: "xyzabcde"`.

Until then, the form opens the visitor's email app addressed to `contactEmail`.

## Custom domain (optional, ~$10–11/year)

There is no reliable free `.com`. The cheapest option is **Cloudflare Registrar** (sells at cost, free privacy protection); Porkbun and Namecheap are similar — check the *renewal* price, not just the first year.

1. Buy `lorenasgallery.com`.
2. Add a file named `CNAME` to this repo containing just: `lorenasgallery.com`
3. At your domain's DNS settings add:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `YOUR-USERNAME.github.io`
   - (If using Cloudflare DNS, set these to "DNS only" / grey cloud.)
4. GitHub **Settings → Pages → Custom domain** → `lorenasgallery.com`, then tick **Enforce HTTPS** once available.
