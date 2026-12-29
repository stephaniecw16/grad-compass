import { test } from 'node:test';
import assert from 'node:assert/strict';
import { programs, degreeTrackCount, curatedAmsIds } from '../../src/catalog/catalog.js';
import { directorySchools, duplicateProgramIds } from '../../src/catalog/directory.js';
import {
  acceptanceRateLabel,
  acceptanceRatesByAmsId,
  acceptanceRatesFor,
  compareAcceptanceRates,
  formatAcceptanceRate,
} from '../../src/catalog/acceptance-rates.js';
import { amsListings } from '../../src/catalog/ams-data.js';
import { fieldEvidence, fieldLabels } from '../../src/catalog/evidence.js';
import { effectiveDeadline, normalizePlan } from '../../src/planner/plan-model.js';
import { grePolicy } from '../../src/catalog/gre-policies.js';

test('all 742 AMS IDs and all 1295 degree tracks are preserved, including duplicate departments', () => {
  assert.equal(programs.length, 742);
  assert.equal(degreeTrackCount, 1295);
  assert.equal(new Set(programs.map((p) => p.ams.amsId)).size, 742);
  assert.equal(new Set(programs.map((p) => p.id)).size, 742);
  assert.deepEqual(
    new Set(programs.map((p) => p.ams.amsId)),
    new Set(amsListings.map((p) => p.amsId)),
  );
  for (const id of Object.keys(curatedAmsIds))
    assert.equal(programs.filter((p) => p.id === id).length, 1);
  assert.equal(programs.filter((p) => p.name === 'Brown University').length, 4);
});
test('directory groups universities and hides repeat program records without dropping distinct degrees', () => {
  const directoryPrograms = directorySchools.flatMap((school) => school.programs);
  const allSources = directoryPrograms.flatMap(({ program, duplicates }) => [program, ...duplicates]);
  assert.equal(allSources.length, programs.length);
  assert.equal(new Set(allSources.map((p) => p.id)).size, programs.length);
  assert.equal(directoryPrograms.length + Object.keys(duplicateProgramIds).length, programs.length);
  for (const { program, duplicates } of directoryPrograms) {
    for (const duplicate of duplicates) {
      assert.equal(duplicateProgramIds[duplicate.id], program.id);
      assert.ok(duplicate.degrees.every((degree) => program.degrees.includes(degree)));
    }
  }
  const findSchool = (name) => directorySchools.find((school) => school.name === name);
  assert.deepEqual(findSchool('Stanford University').programs.map(({ program }) => program.id).sort(),
    ['ams-529', 'ams-6270', 'ams-8485']);
  assert.equal(findSchool('CUNY Queens College').programs.length, 1);
  assert.equal(findSchool('Youngstown State University').programs.length, 2);
  assert.equal(findSchool('Johns Hopkins University').programs.length, 4);
  assert.equal(findSchool('Johns Hopkins University, Baltimore'), undefined);
  assert.deepEqual(findSchool('Boise State University').programs.map(({ program }) => program.id).sort(),
    ['ams-8554', 'boise']);
  assert.ok(findSchool('University of Maryland, College Park'));
  assert.ok(findSchool('University of Maryland Eastern Shore'));
});
test('locations show a comma before the country while the AMS source stays intact', () => {
  const example = programs.find((p) => p.id === 'ams-976');
  assert.match(example.ams.location, /British Columbia Canada$/);
  assert.equal(example.city, 'Vancouver, British Columbia, Canada');
  assert.equal(fieldEvidence(example, 'location').value, example.city);
  assert.equal(programs.find((p) => p.id === 'brown-math').city, 'Providence, RI, United States');
  for (const program of programs) {
    if (program.country !== 'Not Listed') assert.ok(program.city.endsWith(', ' + program.country));
  }
});
test('acceptance rates are sourced, degree-scoped, and sorted with unknowns last', () => {
  for (const [amsId, rates] of Object.entries(acceptanceRatesByAmsId)) {
    const program = programs.find((p) => p.ams.amsId === amsId);
    assert.ok(program, amsId);
    for (const rate of rates) {
      assert.ok(rate.degree === 'Combined' || program.degrees.includes(rate.degree), amsId);
      assert.ok(rate.percent >= 0 && rate.percent <= 100);
      assert.match(rate.source, /^https:\/\//);
      assert.ok(rate.cohort);
      assert.match(rate.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
      if (rate.applied) assert.equal(rate.percent, (rate.admitted / rate.applied) * 100);
    }
  }
  const ubc = programs.find((p) => p.id === 'ams-51');
  assert.equal(formatAcceptanceRate(acceptanceRatesFor(ubc, 'Doctoral')[0]), '30.2%');
  assert.equal(formatAcceptanceRate(acceptanceRatesFor(ubc, 'Masters')[0]), '16.3%');
  assert.equal(fieldEvidence(ubc, 'acceptanceRate').checkedOn, '2026-12-13');
  const wisconsinMath = programs.find((p) => p.id === 'ams-8565');
  const [mastersTrack] = acceptanceRatesFor(wisconsinMath, 'Masters');
  assert.equal(acceptanceRateLabel(mastersTrack), 'Foundations of Advanced Studies · Master’s · 2025–26');
  assert.equal(fieldEvidence(wisconsinMath, 'acceptanceRate').checkedOn, '2026-12-14');
  const combined = programs.find((p) => p.id === 'ams-100');
  assert.equal(acceptanceRatesFor(combined, 'Doctoral').some((rate) => rate.degree === 'Combined'), false);
  assert.ok(compareAcceptanceRates(12, 35, false) < 0);
  assert.ok(compareAcceptanceRates(12, 35, true) > 0);
  assert.ok(compareAcceptanceRates(null, 0, true) > 0);
  assert.ok(compareAcceptanceRates(null, 0, false) > 0);
});
test('every comparison field has source-scoped evidence or an explicit unknown', () => {
  for (const p of programs)
    for (const [key] of fieldLabels) {
      const e = fieldEvidence(p, key);
      assert.ok(e.value);
      assert.ok(['ams', 'university', 'unverified'].includes(e.status));
      if (e.status === 'unverified' && !e.source) {
        assert.equal(e.source, null);
        assert.equal(e.checkedOn, null);
      } else {
        assert.match(e.source, /^https?:\/\//);
        assert.match(e.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
        assert.ok(e.scope);
      }
    }
});
test('missing GRE, application fees, average graduation time, and teaching load are never inferred from AMS', () => {
  const p = programs.find((p) => p.id === 'ams-6201');
  assert.equal(grePolicy(p).greGeneral, 'unknown');
  for (const key of [
    'greGeneral',
    'greMath',
    'feeDomestic',
    'feeInternational',
    'waiver',
    'average',
    'timeline',
    'teaching',
  ])
    assert.equal(fieldEvidence(p, key).status, 'unverified');
  assert.equal(fieldEvidence(p, 'faculty').status, 'ams');
});
test('source conflict correction preserves the original AMS location and cites the university', () => {
  const p = programs.find((p) => p.ams.amsId === '7906');
  assert.match(p.ams.location, /Alberta/);
  assert.match(p.city, /Nova Scotia/);
  assert.equal(fieldEvidence(p, 'location').status, 'university');
});
test('doctoral deadlines do not leak into masters plans; original saved IDs retain doctoral defaults', () => {
  const p = programs.find((p) => p.id === 'ams-6270');
  assert.equal(effectiveDeadline(p, { degree: 'Doctoral' }), '2026-12-01');
  assert.equal(effectiveDeadline(p, { degree: 'Masters' }), '');
  assert.equal(effectiveDeadline(p, { degree: 'Masters', deadline: '2027-03-01' }), '2027-03-01');
  const plan = normalizePlan({ saved: { 'brown-math': { notes: 'Existing note' } } }, programs);
  assert.equal(plan.saved['brown-math'].degree, 'Doctoral');
  assert.equal(plan.saved['brown-math'].notes, 'Existing note');
  const mit = programs.find((p) => p.ams.amsId === '2799');
  assert.equal(effectiveDeadline(mit, { degree: 'Doctoral' }), ''); // Annual date lacks an explicit cycle year.
});

test('malformed relative URLs and email-like URL credentials are never exposed as university links', () => {
  for (const p of programs)
    for (const url of [p.ams.website, p.ams.departmentWebsite].filter(Boolean)) {
      const parsed = new URL(url);
      assert.equal(parsed.username, '');
      assert.equal(parsed.password, '');
      assert.ok(!parsed.hostname.endsWith('ams.org'));
    }
});

test('current multi-degree dates and the version-2 plan marker survive normalization', () => {
  const uw = programs.find((p) => p.ams.amsId === '767');
  assert.equal(effectiveDeadline(uw, { degree: 'Masters' }), '2027-03-01');
  assert.equal(effectiveDeadline(uw, { degree: 'Doctoral' }), '2026-12-09');
  const p = normalizePlan(
    { saved: { 'ams-767': { degree: 'Masters', notes: 'Fictional master’s plan' } } },
    programs,
  );
  assert.equal(p.schemaVersion, 2);
  assert.equal(p.saved['ams-767'].degree, 'Masters');
  assert.equal(
    fieldEvidence(
      programs.find((p) => p.ams.amsId === '6277'),
      'deadline',
    ).status,
    'unverified',
  );
});

test('research filters contain subject tags, not AMS free-text deadlines or application instructions', () => {
  for (const p of programs)
    for (const tag of p.areas) {
      assert.ok(tag.length < 85);
      assert.doesNotMatch(
        tag,
        /https?:|deadline|applicant|must|thesis is required|please|year prior|comprehensive examination/i,
      );
    }
});
