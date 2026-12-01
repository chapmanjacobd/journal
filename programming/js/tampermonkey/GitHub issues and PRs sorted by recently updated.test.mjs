import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { withDefaultSort } = require('./GitHub issues and PRs sorted by recently updated.user.js');

// Expected queries come from the values GitHub renders in each list's
// search box (is:issue state:open / is:pr state:open), plus the requested
// sort qualifier.
const scenarios = [
    {
        name: 'repository issue list gains the updated sort',
        input: 'https://github.com/cli/cli/issues',
        expected: 'https://github.com/cli/cli/issues?q=is%3Aissue+state%3Aopen+sort%3Aupdated-desc',
    },
    {
        name: 'repository pull request list gains the updated sort',
        input: 'https://github.com/cli/cli/pulls',
        expected: 'https://github.com/cli/cli/pulls?q=is%3Apr+state%3Aopen+sort%3Aupdated-desc',
    },
    {
        name: 'trailing slash is kept',
        input: 'https://github.com/cli/cli/pulls/',
        expected: 'https://github.com/cli/cli/pulls/?q=is%3Apr+state%3Aopen+sort%3Aupdated-desc',
    },
    {
        name: 'existing filters are kept and the sort is appended',
        input: 'https://github.com/cli/cli/issues?q=is%3Aissue+state%3Aopen+label%3Abug',
        expected: 'https://github.com/cli/cli/issues?q=is%3Aissue+state%3Aopen+label%3Abug+sort%3Aupdated-desc',
    },
    {
        name: 'an empty query falls back to the default filters',
        input: 'https://github.com/cli/cli/issues?q=',
        expected: 'https://github.com/cli/cli/issues?q=is%3Aissue+state%3Aopen+sort%3Aupdated-desc',
    },
    {
        name: 'an explicit sort is respected',
        input: 'https://github.com/cli/cli/issues?q=is%3Aissue+state%3Aopen+sort%3Acreated-desc',
        expected: null,
    },
    {
        name: 'the legacy sort parameter is respected',
        input: 'https://github.com/cli/cli/issues?sort=updated-desc',
        expected: null,
    },
    {
        name: 'an issue detail page is left alone',
        input: 'https://github.com/cli/cli/issues/123',
        expected: null,
    },
    {
        name: 'the new issue form is left alone',
        input: 'https://github.com/cli/cli/issues/new',
        expected: null,
    },
    {
        name: 'a pull request files page is left alone',
        input: 'https://github.com/cli/cli/pulls/123/files',
        expected: null,
    },
    {
        name: 'a repository home page is left alone',
        input: 'https://github.com/cli/cli',
        expected: null,
    },
    {
        name: 'the global issues dashboard gains the updated sort',
        input: 'https://github.com/issues',
        expected: 'https://github.com/issues?q=is%3Aissue+state%3Aopen+sort%3Aupdated-desc',
    },
    {
        name: 'a global pull request dashboard tab gains the updated sort',
        input: 'https://github.com/pulls/review-requested',
        expected: 'https://github.com/pulls/review-requested?q=is%3Apr+state%3Aopen+sort%3Aupdated-desc',
    },
    {
        name: 'another site is left alone',
        input: 'https://example.com/cli/cli/issues',
        expected: null,
    },
];

for (const { name, input, expected } of scenarios) {
    test(name, () => {
        assert.equal(withDefaultSort(input), expected);
    });
}

test('unrelated query parameters and fragments are preserved', () => {
    const result = new URL(withDefaultSort('https://github.com/cli/cli/issues?page=2&state=open#top'));

    assert.equal(result.searchParams.get('page'), '2');
    assert.equal(result.searchParams.get('state'), 'open');
    assert.equal(result.hash, '#top');
    assert.equal(result.searchParams.get('q'), 'is:issue state:open sort:updated-desc');
});

test('the resulting URL is stable, so the script does not reload forever', () => {
    const once = withDefaultSort('https://github.com/cli/cli/pulls');

    assert.equal(withDefaultSort(once), null);
});
