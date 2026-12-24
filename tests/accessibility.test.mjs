import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const theme = readFileSync(new URL('../assets/css/theme.css', import.meta.url), 'utf8');
const colors = Object.fromEntries([...theme.matchAll(/--([\w-]+):\s*#([\da-f]+);/gi)]
    .map(([, name, hex]) => [name, hex]));

function luminance(hex) {
    const rgb = hex.length === 3 ? hex.replace(/./g, '$&$&') : hex;
    const [r, g, b] = rgb.match(/../g).map(pair => {
        const value = parseInt(pair, 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function checkContrast(foreground, background, minimum) {
    const fg = luminance(colors[foreground]);
    const bg = luminance(colors[background]);
    const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
    assert.ok(ratio >= minimum, foreground + ' on ' + background + ' has contrast ' + ratio);
}

test('menu captions, details, hints and rating meet AA for normal text', () => {
    for (const name of ['details-link', 'category-caption', 'muted-text']) {
        checkContrast(name, 'white', 4.5);
        checkContrast(name, 'accordion-background', 4.5);
        checkContrast(name, 'side-hover', 4.5);
    }
});

test('two-tone focus indicator has a contrasting edge on light and dark controls', () => {
    for (const background of ['white', 'page', 'gold', 'accordion-background']) {
        checkContrast('burgundy', background, 3);
    }
    for (const background of ['burgundy', 'footer-background']) {
        checkContrast('white', background, 3);
    }
});

test('accessibility strings and substitution tokens exist without language fallback', async () => {
    const tokens = {
        galleryPause: [], galleryPlay: [], galleryClose: [], logoAlt: [], zoomTitle: ['name'],
        itemAdded: ['name'], quantityDecreased: ['name'], itemRemoved: ['name'],
        listCount: ['count'], listRestored: [], searchCount: ['count', 'query'], empty: [],
    };
    for (const code of ['bs', 'en', 'tr', 'ar']) {
        const { labels } = await import('../assets/js/languages/' + code + '.js');
        for (const [key, expected] of Object.entries(tokens)) {
            assert.ok(labels[key]?.trim(), code + '.' + key);
            const actual = [...labels[key].matchAll(/{(\w+)}/g)].map(match => match[1]);
            assert.deepEqual(actual.sort(), expected, code + '.' + key);
        }
    }
});
