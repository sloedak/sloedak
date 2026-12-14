/*
 * Sloedak site scripts
 *
 *   1. Dark / light theme toggle  (local code, choice saved in localStorage)
 *   2. Scroll-reveal animations   (ScrollReveal 4.0.9, loaded from a CDN in index.html)
 *
 * Load order (see <head> in index.html):
 *   - This file loads first, WITHOUT defer, so the saved theme is applied
 *     before the page is painted (no flash of the wrong colors).
 *   - The ScrollReveal library loads with defer. Deferred scripts finish
 *     before DOMContentLoaded, so the library is ready when init() runs below.
 *
 * How the two features stay out of each other's way
 *   - The theme toggle only changes one attribute on <html> (data-theme).
 *     The CSS does the rest with variables. It never touches inline styles.
 *   - ScrollReveal only touches inline opacity/transform/transition on the
 *     [data-reveal] elements. It never touches colors or data-theme.
 *   - Each feature starts inside its own try/catch, so if one fails the
 *     other still works and the page stays readable.
 */
(function () {
    'use strict';

    var root = document.documentElement;

    // ---------- Settings ----------

    var STORAGE_KEY = 'sloedak-theme';
    var DEFAULT_THEME = 'dark';          // the design is dark-first
    var FOLLOW_SYSTEM = false;           // true = start from the visitor's OS setting
    var THEME_COLORS = {                 // used for the browser toolbar color on phones
        dark: '#000000',
        light: '#ffffff'
    };
    var REVEAL_GUARD_MS = 5000;          // show content anyway if the library is slow to load

    // ---------- Helpers ----------

    function prefersReducedMotion() {
        return !!(window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function getSavedTheme() {
        try {
            var saved = window.localStorage.getItem(STORAGE_KEY);
            return saved === 'light' || saved === 'dark' ? saved : null;
        } catch (e) {
            return null;                 // storage blocked (private mode, etc.)
        }
    }

    function saveTheme(theme) {
        try {
            window.localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {
            /* the choice just won't persist */
        }
    }

    function getSystemTheme() {
        return window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);

        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute('content', THEME_COLORS[theme]);
        }
    }

    // ---------- Runs immediately (before first paint) ----------

    applyTheme(getSavedTheme() || (FOLLOW_SYSTEM ? getSystemTheme() : DEFAULT_THEME));

    // Tells the CSS to hold [data-reveal] elements back until ScrollReveal
    // takes over. The class is removed again if the library can't run.
    root.classList.add('js-reveal');
    var revealGuard = window.setTimeout(function () {
        root.classList.remove('js-reveal');
    }, REVEAL_GUARD_MS);

    // ---------- 1. Theme toggle ----------

    function initThemeToggle() {
        var button = document.querySelector('[data-theme-toggle]');
        if (!button) {
            return;
        }

        // Keep the switch's state in sync with the current theme.
        function reflect() {
            var isDark = root.getAttribute('data-theme') === 'dark';
            button.setAttribute('aria-checked', isDark ? 'true' : 'false');
        }

        button.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

            function swap() {
                applyTheme(next);
                reflect();
            }

            saveTheme(next);

            // Cross-fade the whole page where the browser supports it,
            // unless the visitor has asked for less motion.
            if (document.startViewTransition && !prefersReducedMotion()) {
                document.startViewTransition(swap);
            } else {
                swap();
            }
        });

        reflect();
        button.hidden = false;           // without JS the button stays hidden
    }

    // ---------- 2. Scroll reveal (ScrollReveal library) ----------

    function initScrollReveal() {
        window.clearTimeout(revealGuard);

        var unavailable =
            prefersReducedMotion() ||
            typeof window.ScrollReveal !== 'function' ||
            !window.ScrollReveal.isSupported();

        if (unavailable) {
            // Everything stays visible: reduced motion, offline, or blocked CDN.
            root.classList.remove('js-reveal');
            return;
        }

        var sr = window.ScrollReveal({
            origin: 'bottom',
            distance: '32px',
            duration: 700,
            easing: 'cubic-bezier(0.7, 0, 0.2, 1)',   // same curve as the CSS wipes
            opacity: 0,
            viewFactor: 0.15,
            reset: false                              // animate once, then leave alone
        });

        // The header has its own CSS wipe on load, so on page load these
        // wait for it (useDelay: 'onload'). Further down the page they
        // reveal as soon as they scroll into view.

        // The three columns, staggered left to right when they appear together
        sr.reveal('[data-reveal="column"]', {
            delay: 800,
            useDelay: 'onload',
            interval: 150
        });

        // Each project slides in from the side after its column
        sr.reveal('[data-reveal="project"]', {
            origin: 'left',
            distance: '40px',
            delay: 1000,
            useDelay: 'onload',
            interval: 200
        });

        // Footer just fades in
        sr.reveal('[data-reveal="footer"]', {
            distance: '0px',
            duration: 900
        });
    }

    // ---------- Start ----------

    document.addEventListener('DOMContentLoaded', function () {
        try {
            initThemeToggle();
        } catch (error) {
            if (window.console) { console.error('Theme toggle failed:', error); }
        }

        try {
            initScrollReveal();
        } catch (error) {
            root.classList.remove('js-reveal');
            if (window.console) { console.error('Scroll reveal failed:', error); }
        }
    });
}());