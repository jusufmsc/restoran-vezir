import { createEstimate } from './state.js';

const storageKey = 'vezir.estimate';

export function loadEstimate() {
    try {
        return createEstimate(JSON.parse(sessionStorage.getItem(storageKey)));
    } catch {
        return createEstimate();
    }
}

export function saveEstimate(estimate) {
    try {
        sessionStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(estimate.entries())));
    } catch {
        // The current tab can still use the in-memory list if storage is unavailable.
    }
}
