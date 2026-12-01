// ==UserScript==
// @name         GitHub: sort issues and PRs by recently updated
// @namespace    https://github.com/chapmanjacobd
// @version      1.0.0
// @description  Adds sort:updated-desc to GitHub issue and pull request lists that do not specify a sort
// @match        https://github.com/*
// @run-at       document-start
// @noframes
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SORT_QUALIFIER = 'sort:updated-desc';

    // The queries GitHub itself puts in the search box for each list.
    const DEFAULT_QUERY = {
        issues: 'is:issue state:open',
        pulls: 'is:pr state:open',
    };

    // Global dashboard subpages: /issues/assigned, /pulls/review-requested, ...
    const DASHBOARD_TABS = new Set([
        'assigned',
        'created',
        'mentioned',
        'recent',
        'review-requested',
    ]);

    // Returns 'issues' or 'pulls' for list pages, null for everything else
    // (detail pages, the new-issue form, files in a pull request, ...).
    function listKind(pathname) {
        const parts = pathname.split('/').filter(Boolean);
        if (parts.length === 0) {
            return null;
        }

        const last = parts[parts.length - 1].toLowerCase();
        if (last === 'issues' || last === 'pulls') {
            return last;
        }

        // A repo detail page like /owner/repo/issues/123 has more segments.
        if (parts.length === 2 && DASHBOARD_TABS.has(last)) {
            const first = parts[0].toLowerCase();
            if (first === 'issues' || first === 'pulls') {
                return first;
            }
        }

        return null;
    }

    function hasSort(query) {
        return /(?:^|\s)sort:/i.test(query);
    }

    // Returns the URL to load instead, or null when the URL is already fine.
    function withDefaultSort(href) {
        let url;
        try {
            url = new URL(href, 'https://github.com/');
        } catch {
            return null;
        }
        if (url.hostname !== 'github.com') {
            return null;
        }

        const kind = listKind(url.pathname);
        if (!kind) {
            return null;
        }

        // Explicit choices from the sort dropdown or a shared link win.
        if (url.searchParams.has('sort')) {
            return null;
        }
        const query = url.searchParams.get('q');
        if (query !== null && hasSort(query)) {
            return null;
        }

        const base = query && query.trim() ? query.trim() : DEFAULT_QUERY[kind];
        const nextQuery = base + ' ' + SORT_QUALIFIER;
        if (nextQuery === query) {
            return null;
        }

        url.searchParams.set('q', nextQuery);
        return url.href;
    }

    function install() {
        const fix = (href) => {
            const next = withDefaultSort(href);
            if (next && next !== location.href) {
                location.replace(next);
            }
        };

        // Catches bookmarks, reloads and links from other sites.
        fix(location.href);

        // GitHub uses Turbo for in-app navigation. Redirect before the
        // unsorted page is fetched, and again after it renders in case the
        // visit did not go through turbo:before-visit.
        document.addEventListener('turbo:before-visit', (event) => {
            const next = withDefaultSort(event.detail.url);
            if (!next) {
                return;
            }
            event.preventDefault();
            location.assign(next);
        });

        for (const eventName of ['turbo:load', 'turbo:render', 'pjax:end']) {
            document.addEventListener(eventName, () => fix(location.href));
        }
    }

    if (typeof window === 'undefined') {
        // Allows the URL logic to be tested outside a browser.
        module.exports = { withDefaultSort, listKind };
    } else {
        install();
    }
})();
