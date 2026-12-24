import { images } from './data/images.js';

// Unprocessed custom gallery photos can still use their original URL.
export function setPhoto(image, src, sizes, maxWidth = 1200) {
    image.decoding = 'async';
    const info = images[src];
    if (!info) {
        image.removeAttribute('srcset');
        image.src = src;
        return;
    }
    const candidates = Object.entries(info.variants).filter(([width]) => Number(width) <= maxWidth);
    image.sizes = sizes;
    image.srcset = candidates.map(([width, url]) => url + ' ' + width + 'w').join(', ');
    image.src = candidates.at(-1)?.[1] ?? src;
}
