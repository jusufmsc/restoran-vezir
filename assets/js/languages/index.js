import * as bs from './bs.js';
import { buildMenu } from '../data/menu-builder.js';

export const defaultLanguage = { code: 'bs', menu: buildMenu(bs), labels: bs.labels };
const modules = new Map([
    ['en', './en.js'],
    ['tr', './tr.js'],
    ['ar', './ar.js'],
]);

function mergeLabels(defaults, translations) {
    const result = { ...defaults };
    for (const [key, value] of Object.entries(defaults)) {
        const translated = translations?.[key];
        if (typeof value === 'object') result[key] = mergeLabels(value, translated);
        else if (typeof translated === 'string' && translated.trim()) result[key] = translated;
    }
    return result;
}

const loading = new Map();

export function loadLanguage(code) {
    if (!modules.has(code)) return Promise.resolve(defaultLanguage);
    if (!loading.has(code)) loading.set(code, importLanguage(code));
    return loading.get(code);
}

async function importLanguage(code) {
    const path = modules.get(code);
    try {
        const translations = await import(path);
        if (!translations.items || !translations.labels) {
            throw new Error('Invalid language module');
        }
        return {
            code,
            menu: buildMenu(translations),
            labels: mergeLabels(bs.labels, translations.labels),
        };
    } catch (error) {
        // Use a fresh module URL on retry, even if the browser cached a failed import.
        loading.delete(code);
        modules.set(code, path.split('?')[0] + '?retry=' + Date.now());
        console.warn('Language unavailable', code, error);
        return null;
    }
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
