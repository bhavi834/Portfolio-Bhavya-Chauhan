/* The GitHub section when github.com fails or answers oddly. No real requests are made. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { activity, contributions, repositories } from '../app/lib/github.ts';

const answer = (body, status = 200) => async () => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status });

for (const [name, fake] of [['a rate limit', answer({}, 403)], ['a network failure', async () => { throw new Error('offline'); }]]) {
  test(`${name} gives empty results, never invented ones`, async t => {
    t.mock.method(globalThis, 'fetch', fake);
    assert.deepEqual(await contributions(), []);
    assert.deepEqual(await repositories(), { total: null, list: [] });
    assert.deepEqual(await activity(), []);
  });
}

test('only hand-picked repositories are listed or mentioned', async t => {
  t.mock.method(globalThis, 'fetch', async url => answer(String(url).includes('/events/')
    ? [{ type: 'PushEvent', repo: { name: 'bhavi834/GRID-APPS-LLC-PROJECT' }, created_at: '2026-12-01T00:00:00Z' }, { type: 'PushEvent', repo: { name: 'bhavi834/Co-Create' }, created_at: '2026-12-02T00:00:00Z' }]
    : [{ name: 'GRID-APPS-LLC-PROJECT', html_url: 'x' }, { name: 'Co-Create', html_url: 'y', language: 'HTML', pushed_at: '2026-06-01', stargazers_count: 0, forks_count: 0 }])());
  assert.deepEqual((await repositories()).list.map(repo => repo.title), ['Co-Create']);
  assert.deepEqual((await activity()).map(item => item.title), ['Co-Create']);
});
