// ==UserScript==
// @name         Background TikTok
// @match        https://*.tiktok.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

Object.defineProperty(document, 'hidden', { get: () => false });
Object.defineProperty(document, 'visibilityState', { get: () => 'visible' });
document.addEventListener('visibilitychange', e => e.stopImmediatePropagation(), true);
