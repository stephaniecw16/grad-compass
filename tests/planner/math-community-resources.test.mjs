import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mathResources,
  filterMathResources,
  mathResourceStatus,
} from '../../src/catalog/math-community-resources.js';

test('math resources have distinct identities, sourced participation rules and practical access information', () => {
  assert.equal(new Set(mathResources.map((r) => r.id)).size, 9);
  for (const r of mathResources) {
    for (const field of ['eligibility', 'prepare', 'support', 'timing', 'stage'])
      assert.ok(r[field], `${r.id}: ${field}`);
    assert.ok(r.sources.length);
    for (const [, url] of r.sources) assert.match(url, /^https:\/\//);
  }
  const edge = mathResources.find((r) => r.id === 'edge');
  assert.equal(edge.deadline, '2027-02-12');
  assert.match(edge.status, /Funding Pending/);
  const ncuwm = mathResources.find((r) => r.id === 'ncuwm');
  assert.match(ncuwm.eligibility, /all genders, age 19/);
  assert.equal(mathResourceStatus(ncuwm, '2026-12-03'), 'Registration Closed');
  assert.match(mathResourceStatus(edge, '2027-02-13'), /Deadline Passed/);
  assert.match(mathResourceStatus(edge, '2027-07-11'), /Past Edition/);
});

test('focus and type filters compose without turning audience tags into eligibility rules', () => {
  assert.equal(
    filterMathResources({ audience: 'Women and Gender Minorities', type: 'Conferences' }).length,
    3,
  );
  assert.equal(filterMathResources({ query: 'EDGE' })[0].id, 'edge');
  assert.ok(
    filterMathResources({ audience: 'First-Generation and Access' }).some(
      (r) => r.id === 'math-alliance',
    ),
  );
  assert.equal(filterMathResources({ query: '<script>' }).length, 0);
  assert.match(
    mathResourceStatus(
      mathResources.find((r) => r.id === 'grow'),
      '2026-12-03',
    ),
    /Past Edition/,
  );
});
