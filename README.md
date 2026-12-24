# Restoran Vezir

I built this online restaurant menu independently as a solo project to practice web development and learn how to deploy and maintain a real website. The menu is in active use at Restoran Vezir. Customers scan printed QR codes to open it on their phones.

**Live demo** — https://jusufmsc.github.io/restoran-vezir/

## Using the menu

- Browse 81 entries in Bosnian, English, Turkish or Arabic. Arabic uses right-to-left layout. The same search stays active when you change languages.
- Search dish names, descriptions, categories, subcategories and selected synonyms across the available translations.
- Open details, view recommended sides and enlarge photos. If a dish has no usable photo, its detail view shows the restaurant logo without a zoom button.
- Add items to **My list**, adjust quantities and see an estimated total in KM or euros. The list stays in the browser and does not submit an order. Undo is available for eight seconds after removing a row or clearing the list. Hovering or focusing the toast pauses the timer.
- Check opening status in Sarajevo time and browse the gallery. The displayed Google rating is a snapshot. Follow the Maps link for the current rating.

## How it works

GitHub Pages serves the static HTML, CSS and vanilla JavaScript directly. There are no required runtime packages, frameworks, backend services or build steps. The repository includes the generated images and their manifest.

| File or folder | Responsibility |
| --- | --- |
| `index.html` | Page structure, metadata, inline SVG icons, hero startup, no-JavaScript contact details and module error recovery |
| `assets/css/theme.css`, `style.css` | Design variables, responsive layout, focus indicators and reduced motion |
| `assets/js/main.js` | First render, language changes, search events and optional enhancements |
| `assets/js/data/` | `catalog.js` defines ordered categories, stable IDs, integer prices in feninga, images and side IDs. `menu-builder.js` joins translations, `price.js` converts and formats display amounts and `images.js` lists generated sizes. |
| `assets/js/languages/` and `localize.js` | Bosnian (`bs`), English (`en`), Turkish (`tr`) and Arabic (`ar`) item text, UI labels, preferences and text direction |
| `assets/js/menu.js`, `categories.js`, `search.js` | Menu rows, accordion state, sticky navigation and the normalized multilingual search index |
| `assets/js/details.js`, `gallery.js` | Dish navigation, browser history, native `<dialog>` windows, focus restoration, scroll locking and gallery playback |
| `assets/js/estimate.js` and `assets/js/estimate/` | List controls and totals, quantity and snapshot logic in `state.js`, optional persistence in `storage.js`, animations in `fly.js` and the Undo timer in `undo.js` |
| `assets/js/currency.js` | Keeps the menu, recommendations and list in the same display currency. The list adds up feninga first, then converts the total at the configured rate in `data/price.js` (193 feninga per euro). |
| `assets/js/announce.js` | Live announcements for search and list changes, including inside the list dialog |
| `assets/js/status.js` | Daily schedule, weekday overrides and closing-soon threshold for `Europe/Sarajevo` |
| `assets/js/photo.js`, `assets/images/responsive/` | Responsive WebP selection for thumbnails, gallery, details and zoom |
| `assets/data/gallery.json` | Curated and custom gallery entries |

The browser renders Bosnian first while the intro runs independently. Other translations load in the background. Missing text falls back to Bosnian. If a language module fails, the current language stays active and the guest can retry. The menu also works when analytics, gallery data or opening status are unavailable.

## Browser storage and motion

Storage is optional. `localStorage` remembers the selected language (`vezir.language`) and display currency (`vezir.currency`, default KM). The tab uses `sessionStorage` for the list (`vezir.estimate`, product IDs and quantities) and the intro flag (`vezir.heroSeen`). When storage is blocked, the menu and list still work in memory. Changes may be lost on reload and the intro may replay.

Use [the replay link](https://jusufmsc.github.io/restoran-vezir/?replay=1) or append `?replay=1` to the local page URL to preview the intro again at the top of the page. Reduced motion and direct section links skip it. Guests can pause the moving gallery independently.

## Editing the menu and photos

1. Edit product data in `assets/js/data/catalog.js`. Keep existing IDs stable so saved quantities, recommendations and navigation still resolve. A price of zero displays the localized free label.
2. Update text under the same IDs in all four language files. Adjust opening hours separately in `assets/js/status.js`.
3. To add custom gallery photos, put WebP, JPG, JPEG or PNG files in `assets/images/gallery/`. Run `node scripts/update-gallery.mjs` from the repository root. It retains curated entries and refreshes the custom entries in filename order.
4. After changing menu or gallery photos, optionally run `node scripts/optimize-images.mjs` with Sharp available locally. It creates 160, 600 and 1200 pixel wide WebP variants where appropriate and reuses smaller originals without upscaling. Keep `assets/js/data/images.js`, the responsive files, sources and gallery manifest together.

[IMAGE-AUDIT.md](./IMAGE-AUDIT.md) records duplicate originals and files without direct app references. Retain the originals for future use. Review the report when source photos change.

## Tests

From the repository root, run the built-in Node.js test runner with a recent Node.js release (tested with Node 24).

```sh
node --test tests/*.test.mjs
```

The suite checks search, list state and storage, accessibility strings and contrast, image paths and the photo inventory. It requires no Sharp installation or browser. Also test navigation, focus, reduced motion and mobile layouts in a browser before release.

## Run locally

Browsers can block ES module imports when you open `index.html` directly through `file://`. Serve the project over HTTP so the browser can load modules from the same origin.

In VS Code, open the project folder and choose **Open with Live Server** on `index.html` if the Live Server extension is installed.

Alternatively, run this command from the project root in PowerShell with Python 3 installed.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

On Windows, use `py -3` in place of `python` if you use the Python launcher. Open [the local menu](http://127.0.0.1:8000/) and press Ctrl+C in PowerShell when finished.

See [REQUIREMENTS.md](./REQUIREMENTS.md) for browser and hosting requirements.

## GitHub Pages and printed QR codes

The printed codes point to a fixed public URL. Keep the published domain and project path stable, and keep `index.html` at the publishing root alongside `assets/`.

- Use relative local paths without a leading `/`. For example, the HTML loads `./assets/css/theme.css` before `./assets/css/style.css`, and the stylesheet resolves `../images/pozadina.webp` from its own folder.
- Match filename case exactly, including extensions. A mismatch can work on Windows and fail on the published site.
- After deployment, scan an existing printed code and check the menu, language switching and photos on a phone.
