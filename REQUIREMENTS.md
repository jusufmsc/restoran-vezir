# Requirements

## Serving the menu

Restoran Vezir is a zero-dependency static HTML, CSS and JavaScript site. GitHub Pages can serve the checked-in files directly. No package installation, build, server application or database is required.

Publish `index.html` and the complete `assets/` folder together at [the printed QR destination](https://jusufmsc.github.io/restoran-vezir/). Serve JavaScript modules with a JavaScript MIME type such as `text/javascript`. Preserve filename case and explicit relative paths so module imports and images resolve under `/restoran-vezir/`. The canonical and Open Graph URLs are absolute. The sharing image is `assets/images/pozadina.webp`.

## Browser

Use a modern browser with JavaScript, native ES modules and dynamic imports, native `<dialog>`, CSS custom properties, WebP, the History API and `Intl`. Sarajevo time zone support enables opening status. If time formatting fails, the page shows a localized unavailable label. With JavaScript disabled, the page provides contact information and instructions for opening the menu.

The site requests Google Fonts and Google Analytics over HTTPS. The menu can run without either service. Icons are inline SVGs. Search analytics events contain result counts and a results flag, with no raw query text.

Browser storage is optional. Language and currency preferences use `localStorage`. The estimate list and intro flag use per-tab `sessionStorage`. Blocked storage leaves the menu usable in memory. Invalid saved quantities and unknown product IDs are discarded.

## Optional developer tools

Serve the repository over HTTP for local testing. VS Code Live Server or Python 3 works. See [Run locally](./README.md#run-locally).

Run these commands from the repository root. Only the last one requires Sharp.

| Task | Command | Tool |
| --- | --- | --- |
| Run all automated tests | `node --test tests/*.test.mjs` | Node.js 24 tested |
| Refresh custom gallery entries | `node scripts/update-gallery.mjs` | Node.js |
| Regenerate responsive images and their JS manifest | `node scripts/optimize-images.mjs` | Node.js with the `sharp` package available to the script |

The generated WebP variants and manifest are already included. See [Editing the menu and photos](./README.md#editing-the-menu-and-photos) for the maintenance workflow.
