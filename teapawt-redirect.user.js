// ==UserScript==
// @name         X/Twitter to Teapawt Redirect
// @namespace    https://github.com/kittypunches/teapawt-redirect
// @version      1.0.0
// @description  Automatically redirect X and Twitter pages to Teapawt
// @match        *://x.com/*
// @match        *://*.x.com/*
// @match        *://twitter.com/*
// @match        *://*.twitter.com/*
// @run-at       document-start
// @grant        none
// @noframes
// @license      MIT
// ==/UserScript==

(function () {
    'use strict';

    const INSTANCE = 'https://teapawt.org';

    const destination =
        INSTANCE +
        window.location.pathname +
        window.location.search +
        window.location.hash;

    window.location.replace(destination);
})();
