import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { products } from '../assets/js/data/catalog.js';
import { images } from '../assets/js/data/images.js';

const gallery = JSON.parse(readFileSync(new URL('../assets/data/gallery.json', import.meta.url)));
const files = new Set(readdirSync(new URL('../assets/images/', import.meta.url), { recursive: true })
    .map(name => './assets/images/' + name.replaceAll('\\', '/')));

const used = new Set([
    './assets/images/logo.webp', './assets/images/pozadina.webp',
    ...products.map(item => item.img).filter(Boolean),
    ...gallery.map(entry => entry.src),
].map(decodeURIComponent));

test('catalog, gallery and generated photo paths match case even on Windows', () => {
    for (const path of used) assert.ok(files.has(path), path);
    for (const [src, info] of Object.entries(images)) {
        assert.ok(files.has(decodeURIComponent(src)), src);
        for (const [width, path] of Object.entries(info.variants)) {
            assert.ok(files.has(decodeURIComponent(path)), path);
            assert.ok(Number(width) <= Math.min(info.width, 1200), path);
        }
    }
});

test('each menu photo has a thumbnail, preview and zoom candidate without upscaling', () => {
    for (const { img } of products) {
        if (!img) continue;
        const info = images[img];
        assert.ok(info, img);
        for (const width of [160, 600, 1200]) {
            assert.ok(info.variants[Math.min(width, info.width)], img);
        }
    }
});

test('the responsive folder and generated manifest describe the same WebP files', () => {
    const responsive = path => path.startsWith('./assets/images/responsive/') && /\.webp$/i.test(path);
    const referenced = Object.values(images).flatMap(info => Object.values(info.variants))
        .map(decodeURIComponent).filter(responsive);
    assert.deepEqual(new Set(referenced), new Set([...files].filter(responsive)));
});

test('IMAGE-AUDIT.md lists the unused originals and byte-identical groups', () => {
    const report = readFileSync(new URL('../IMAGE-AUDIT.md', import.meta.url), 'utf8');
    const originals = [...files].filter(path =>
        !path.startsWith('./assets/images/responsive/') && /\.(webp|jpe?g|png)$/i.test(path));
    const unused = originals.filter(path => !used.has(path));
    const listed = [...report.matchAll(/^- (\.\/assets\/images\/.+)$/gm)].map(match => match[1]);
    assert.deepEqual(listed.sort(), unused.sort());

    const root = fileURLToPath(new URL('../', import.meta.url));
    const groups = new Map();
    for (const path of originals) {
        const bytes = readFileSync(resolve(root, path));
        const hash = createHash('sha256').update(bytes).digest('hex');
        if (!groups.has(hash)) groups.set(hash, []);
        groups.get(hash).push(path);
    }
    const duplicates = [...groups].filter(([, paths]) => paths.length > 1)
        .map(([hash, paths]) => hash + ' — ' + paths.sort().join(' = '));
    const recorded = [...report.matchAll(/^- ([a-f0-9]{64} — .+)$/gm)].map(match => match[1]);
    assert.deepEqual(recorded.sort(), duplicates.sort());
});
