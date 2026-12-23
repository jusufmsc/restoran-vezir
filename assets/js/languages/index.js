import * as bs from './bs.js';

const loaders = new Map([
    ['en', () => import('./en.js')],
    ['tr', () => import('./tr.js')],
    ['ar', () => import('./ar.js')],
]);

export async function loadLanguage(code) {
    const load = loaders.get(code);
    if (load) {
        try {
            const { menu, labels } = await load();
            if (menu?.items && menu.categories && menu.sideDetails && labels) {
                return { code, menu, labels: { ...bs.labels, ...labels } };
            }
        } catch (error) {
            console.warn('Language unavailable', code, error);
        }
    }
    return { code: 'bs', ...bs };
}

const preference = 'vezir.language';

export function preferredLanguage() {
    try {
        return localStorage.getItem(preference) || 'bs';
    } catch {
        return 'bs';
    }
}

export function rememberLanguage(code) {
    try {
        localStorage.setItem(preference, code);
    } catch {
        // Some QR scanners disable storage. The current page still keeps its language.
    }
}
