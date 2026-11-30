// @ts-check
const STORAGE_KEY_TOP = 'tauritavern:safe_area_top';
const STORAGE_KEY_BOTTOM = 'tauritavern:safe_area_bottom';

export function getSafeAreaExtraTop() {
    return Number(localStorage.getItem(STORAGE_KEY_TOP) ?? '0');
}
export function getSafeAreaExtraBottom() {
    return Number(localStorage.getItem(STORAGE_KEY_BOTTOM) ?? '0');
}
/** @param {number} value */
export function setSafeAreaExtraTop(value) {
    localStorage.setItem(STORAGE_KEY_TOP, String(value));
    document.documentElement.style.setProperty('--tt-safe-area-extra-top', `${value}px`);
}
/** @param {number} value */
export function setSafeAreaExtraBottom(value) {
    localStorage.setItem(STORAGE_KEY_BOTTOM, String(value));
    document.documentElement.style.setProperty('--tt-safe-area-extra-bottom', `${value}px`);
}
