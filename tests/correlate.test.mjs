/* The Engineering Lab's small TF-IDF and DBSCAN. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { correlate, cosine, dbscan, dedupe, generate, tfidf } from '../app/lib/correlate.ts';

const alert = (at, service, text, severity = 2) => ({ at, service, check: 'c', severity, text });
const settings = { repeat: 5, penalty: 0.1, eps: 0.7, minPoints: 2 };

test('repeats inside the window collapse, later ones do not', () => {
  const kept = dedupe([alert(0, 'a', 'x'), alert(3, 'a', 'x'), alert(20, 'a', 'x')], 5);
  assert.deepEqual(kept.map(item => item.repeats), [2, 1]);
});

test('identical texts are the same direction, unrelated texts are not', () => {
  const [a, b, c] = tfidf(['disk full', 'disk full', 'mail queue slow']);
  assert.ok(Math.abs(cosine(a, b) - 1) < 1e-9);
  assert.equal(cosine(a, c), 0);
});

test('a rare word weighs more than a common one', () => {
  const [first] = tfidf(['error database', 'error api', 'error web']);
  assert.ok(first.get('database') > first.get('error'));
});

test('dbscan joins a chain of neighbours and leaves the outlier as noise', () => {
  const points = [0, 1, 2, 10];
  const { labels } = dbscan(points.length, (i, j) => Math.abs(points[i] - points[j]), 1, 2);
  assert.deepEqual(labels, [0, 0, 0, -1]);
});

test('alerts far apart in time stay in separate incidents', () => {
  const alerts = [alert(0, 'a', 'database latency high'), alert(1, 'b', 'database latency high'), alert(90, 'c', 'database latency high')];
  assert.equal(correlate(alerts, settings).incidents.length, 2);
});

test('the same seed gives the same alerts, and every alert lands in exactly one incident', () => {
  assert.deepEqual(generate(7), generate(7));
  for (let seed = 1; seed <= 30; seed += 1) {
    const alerts = generate(seed);
    const { incidents, signals } = correlate(alerts, settings);
    assert.equal(incidents.reduce((sum, item) => sum + item.members.length, 0), signals.length);
    assert.equal(incidents.reduce((sum, item) => sum + item.fired, 0), alerts.length);
    assert.ok(incidents.length < alerts.length);
  }
});
