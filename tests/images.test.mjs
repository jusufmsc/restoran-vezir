import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { products } from '../assets/js/data/catalog.js';
import { images } from '../assets/js/data/images.js';

const gallery = JSON.parse(readFileSync(new URL('../assets/data/gallery.json', import.meta.url)));
const files = new Set(readdirSync(new URL('../assets/images/', import.meta.url), { recursive: true })
    .map(name => './assets/images/' + name.replaceAll('\\', '/')));

test('catalog, gallery and generated photo paths match case even on Windows', () => {
    const paths = [
        './assets/images/logo.webp', './assets/images/pozadina.webp',
        ...products.map(item => item.img).filter(Boolean),
        ...gallery.map(entry => entry.src),
    ];
    for (const path of paths) assert.ok(files.has(decodeURIComponent(path)), path);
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
