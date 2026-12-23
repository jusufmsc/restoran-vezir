# Restoran Vezir

I built this online restaurant menu independently as a solo project to practice web development and learn how to deploy and maintain a real website. The menu is in active use at Restoran Vezir. Customers scan printed QR codes to open it on their phones.

**Live demo** — https://jusufmsc.github.io/restoran-vezir/

## What customers can do

- Browse 81 menu entries in each of four languages, Bosnian, English, Turkish and Arabic. Arabic automatically switches the page to right-to-left layout. Switching back restores left-to-right layout.
- Search names and descriptions across all 10 categories, or expand an accordion to browse a group of items.
- Open dish details, explore recommended sides for selected dishes and tap a photo to enlarge it. The restaurant logo appears when a photo is unavailable.
- Check whether the restaurant is open based on Sarajevo time.

Bosnian is the default and the fallback if another language fails to load. The menu remembers language preferences when possible. Guarded `localStorage` reads and writes keep language switching usable in mobile QR scanner browsers that block storage.

## Technology and architecture

I used HTML, CSS and vanilla JavaScript with native ES modules. GitHub Pages can serve these files directly, so publishing requires no build step. The browser loads Bosnian with the application and fetches other languages on demand. Each language has its own menu and interface labels, so a translation edit stays separate from the rendering code.

## Project structure

```text
.
├── index.html
├── README.md
├── REQUIREMENTS.md
└── assets/
    ├── css/
    │   ├── theme.css       # Fonts and color variables
    │   └── style.css       # Layout and components
    ├── images/             # 50 image files
    └── js/
        ├── main.js         # Startup, state and events
        ├── menu.js         # Categories, accordions and search
        ├── details.js      # Dish details, recommendations and zoom
        ├── localize.js     # Interface labels, language and direction
        ├── status.js       # Opening hours
        └── languages/
            ├── index.js    # Language loading, fallback and preferences
            ├── bs.js
            ├── en.js
            ├── tr.js
            └── ar.js
```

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

- Use relative local paths without a leading `/`. For example, the HTML loads `./assets/css/theme.css` before `./assets/css/style.css`, and the stylesheet resolves `../images/pozadina.jpg` from its own folder.
- Match filename case exactly, including extensions. A mismatch can work on Windows and fail on the published site.
- After deployment, scan an existing printed code and check the menu, language switching and photos on a phone.

## Screenshots

_Add mobile menu and dish detail screenshots here._
