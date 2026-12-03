import test from 'node:test';
import assert from 'node:assert/strict';
import {
  phdSalary,
  doctorateCommitments,
  occupationWages,
  outcomeSources,
  careerPaths,
  outcomesCsv,
} from '../../src/catalog/math-outcomes.js';

test('outcome evidence keeps doctorate salaries and occupation wages in separate sourced cohorts', () => {
  assert.deepEqual(phdSalary.map(({ sector, math, computing }) => [sector, math, computing]), [
    ['Industry or Business', 150000, 180000],
    ['Academia · Non-Postdoc', 68000, 100000],
    ['Postdoctoral Study', 70000, 70000],
  ]);
  assert.deepEqual(doctorateCommitments.map((row) => row.percent), [71.6, 75.7]);
  assert.equal(occupationWages.find((row) => row.source === 'software').median, 135980);
  for (const row of [...phdSalary, ...occupationWages]) {
    assert.ok(outcomeSources[row.source]?.scope);
    assert.match(outcomeSources[row.source].url, /^https:\/\/(ncses\.nsf|www\.bls)\.gov\//);
  }
  assert.ok(phdSalary.every((row) => row.math <= 200000 && row.computing <= 200000));
  assert.ok(occupationWages.every((row) => row.median <= 150000));
});

test('chart export is portable evidence with units and source URLs, without private manuscript access', () => {
  const csv = outcomesCsv();
  assert.equal(csv.split('\r\n').filter(Boolean).length, 14);
  assert.match(csv, /2024.*150000.*USD per year, median expected basic salary/);
  assert.match(csv, /2025.*135980.*May median wage/);
  assert.match(csv, /Respondents to postgraduation-status question/);
  assert.doesNotMatch(csv, /overleaf|user_id|access_token|profile|password/i);
  for (const path of careerPaths) {
    assert.ok(path.degree && path.preparation && path.next);
    for (const key of path.sources) assert.ok(outcomeSources[key]?.url);
  }
});
