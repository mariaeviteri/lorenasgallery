# Lorena's Gallery

A static website for Lorena's religious artwork, in English and Spanish.
It is plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout |
| `styles.css` | Styling |
| `app.js` | Renders the gallery, the detail view, the language toggle and the contact form |
| `artworks.js` | The list of artworks |
| `i18n.js` | English and Spanish text used on the page |
| `config.js` | Contact email, Zelle info, Formspree form ID |
| `images/` | Artwork photos |
| `print/` | QR code linking to the site, plus a printable sheet of labels |

## Run locally

Open `index.html` in a browser.

## Adding an artwork

Put the photo in `images/` and add an entry to `artworks.js`:

```js
{
  "id": "santa-rosa",
  "image": "images/santa-rosa.jpg",
  "title": { "en": "Saint Rose of Lima", "es": "Santa Rosa de Lima" },
  "description": { "en": "…", "es": "…" },
  "medium": { "en": "Oil on canvas", "es": "Óleo sobre lienzo" },
  "size": "18 x 24 in",
  "price": 400,
  "status": "available"
}
```

`status` can be `available`, `sold` or `commission`.
