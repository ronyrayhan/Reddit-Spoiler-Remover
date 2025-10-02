// ==UserScript==
// @name         Reddit Spoiler Nuclear Option
// @namespace    http://tampermonkey.net/
// @version      3.0
// @description  Nuclear option for Reddit spoilers
// @author       Rayhan Amin
// @match        https://www.reddit.com/*
// @match        https://old.reddit.com/*
// @match        https://reddit.com/*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

// Inject CSS at the very start
GM_addStyle(`
    shreddit-blurred-container {
        display: contents !important;
        filter: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
    }

    shreddit-blurred-container > * {
        display: block !important;
        opacity: 1 !important;
        visibility: visible !important;
        filter: none !important;
    }

    .absolute.inset-0,
    [class*="blur"],
    [class*="spoiler"]:not([class*="revealed"]) {
        display: none !important;
    }

    * {
        filter: none !important !important;
        backdrop-filter: none !important !important;
        -webkit-backdrop-filter: none !important !important;
        -webkit-filter: none !important !important;
    }

    img, video, iframe {
        filter: none !important;
        -webkit-filter: none !important;
        opacity: 1 !important;
        visibility: visible !important;
    }
`);

// Then run the main script
(function() {
    'use strict';

    function nuclearOption() {
        // Remove all blur containers completely and show their content
        const blurContainers = document.querySelectorAll('shreddit-blurred-container');
        blurContainers.forEach(container => {
            const revealed = container.querySelector('[slot="revealed"]');
            if (revealed && container.parentNode) {
                // Replace the blur container with its revealed content
                container.parentNode.replaceChild(revealed.cloneNode(true), container);
            } else {
                // Just remove it if we can't extract content
                container.remove();
            }
        });

        // Remove any remaining overlays
        document.querySelectorAll('.absolute.inset-0, [class*="overlay"]').forEach(el => {
            if (el.innerHTML.includes('spoiler') || el.textContent.includes('SPOILER')) {
                el.remove();
            }
        });
    }

    // Run immediately and frequently
    nuclearOption();
    setInterval(nuclearOption, 500);

    // Also run on mutations
    new MutationObserver(nuclearOption).observe(document.body, {
        childList: true,
        subtree: true
    });
})();
