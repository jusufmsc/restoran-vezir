const formatters = new Map();

export function formatPrice(priceFeninga, lang, labels) {
    if (priceFeninga === 0) return labels.free;
    if (!formatters.has(lang)) {
        formatters.set(lang, new Intl.NumberFormat(lang, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }));
    }
    return formatters.get(lang).format(priceFeninga / 100) + '\u00a0KM';
}
