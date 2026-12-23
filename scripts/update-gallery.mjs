import { readdir, readFile, writeFile } from 'node:fs/promises';

const folder = new URL('../assets/images/gallery/', import.meta.url);
const manifest = new URL('../assets/data/gallery.json', import.meta.url);
const prefix = './assets/images/gallery/';
const existing = JSON.parse(await readFile(manifest, 'utf8'));
const byPath = new Map(existing.map(entry => [entry.src, entry]));

// Keep curated menu photos and replace only the scanned folder's entries.
const curated = [...byPath.values()].filter(entry => !entry.src.startsWith(prefix));
const custom = (await readdir(folder, { withFileTypes: true }))
    .filter(file => file.isFile() && /\.(webp|jpe?g|png)$/i.test(file.name))
    .map(file => file.name)
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .map(name => {
        const src = prefix + encodeURIComponent(name);
        return byPath.get(src) || { src, name: name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ') };
    });

await writeFile(manifest, JSON.stringify([...curated, ...custom], null, 2) + '\n');
console.log('Gallery updated:', curated.length, 'menu photos and', custom.length, 'custom photos.');
