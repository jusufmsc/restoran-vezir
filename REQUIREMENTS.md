# Requirements

Restoran Vezir is a zero-dependency static web project. There are no packages to install, no npm or Python package requirements, and no build tools or backend services to run.

## Browser

Use a modern browser with JavaScript enabled and support for native ES modules, dynamic imports, CSS custom properties and the Intl date and time API with the Europe/Sarajevo time zone. Browser storage is optional. If storage is blocked, the menu still works but the language preference may be lost on reload.

The page requests Google Fonts and Google Analytics over HTTPS. These external requests provide typography and analytics. The menu data and application code are served locally by the site.

## Optional local development

Use VS Code with the Live Server extension or Python 3 with its built-in HTTP server. Either option serves ES modules over HTTP. Python is only a development convenience. See the [local instructions](./README.md#run-locally).

## Hosting

GitHub Pages or another static HTTP server with case-sensitive path support can serve the project. Serve JavaScript modules with a JavaScript MIME type such as `text/javascript`. Publish `index.html` and the complete `assets/` directory together, preserving filename case, relative paths and the public URL used by the printed QR codes.

## Optional image maintenance

With Node.js and Sharp available locally, run `node scripts/optimize-images.mjs` from the repository root after changing catalog photos or running `node scripts/update-gallery.mjs`. Commit the generated `assets/images/responsive/` files and `assets/js/data/images.js` together. No build is needed for hosting.
