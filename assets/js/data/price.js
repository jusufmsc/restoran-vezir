// The configured display rate is 1 EUR = 1.93 BAM. All inputs stay in feninga.
const FENINGA_PER_EURO = 193;
const preference = 'vezir.currency';
const formatters = new Map();

function decimal(value, lang) {
    if (!formatters.has(lang)) {
        // Some Chrome builds fall back to English separators for bs, even for bs-BA.
        const locale = lang === 'bs' && new Intl.NumberFormat(lang).format(1.5) !== '1,5'
            ? 'hr-BA' : lang;
        formatters.set(lang, new Intl.NumberFormat(locale, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }));
    }
    return formatters.get(lang).format(value);
}

export function formatPrice(priceFeninga, lang, labels, currency = 'KM') {
    if (priceFeninga === 0) return labels.free;
    // Convert the entire amount once. A total never sums rounded EUR lines.
    if (currency === 'EUR') return decimal(priceFeninga / FENINGA_PER_EURO, lang) + '\u00a0€';
    return decimal(priceFeninga / 100, lang) + '\u00a0KM';
}

export function formatExchangeRate(lang) {
    return '1 € = ' + decimal(FENINGA_PER_EURO / 100, lang) + ' KM';
}

export function preferredCurrency() {
    try {
        return localStorage.getItem(preference) === 'EUR' ? 'EUR' : 'KM';
    } catch {
        return 'KM';
    }
}

export function rememberCurrency(currency) {
    try {
        localStorage.setItem(preference, currency);
    } catch {
        // The current page can still switch currencies without storage.
    }
}
