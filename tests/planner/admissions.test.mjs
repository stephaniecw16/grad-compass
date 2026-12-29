import { test } from 'node:test';
import assert from 'node:assert/strict';
import { programs } from '../../src/catalog/catalog.js';
import { directorySchools } from '../../src/catalog/directory.js';
import { admissionsLinks, admissionsResearch } from '../../src/catalog/admissions-data.js';
import { admissionsFor } from '../../src/catalog/admissions.js';
import { fieldEvidence } from '../../src/catalog/evidence.js';
import {
  admissionsSummary,
  admissionsPage,
  matchesAdmissions,
} from '../../src/planner/admissions-view.js';
import { effectiveDeadline } from '../../src/planner/plan-model.js';
import { compareCell } from '../../src/planner/catalog-view.js';

const listings = new Map(programs.map((p) => [p.ams.amsId, p]));

test('admissions evidence is institution-linked, degree-specific and cited', () => {
  const campus = new Map();
  for (const school of directorySchools) {
    for (const { program, duplicates } of school.programs) {
      for (const p of [program, ...duplicates]) campus.set(p.ams.amsId, school.key);
    }
  }
  for (const record of admissionsResearch) {
    assert.ok(record.scope && record.degrees.length && record.amsIds.length);
    assert.equal(new Set(record.amsIds.map((id) => campus.get(id))).size, 1);
    assert.match(record.source, /^https:\/\/[\w.-]+\.(edu|ca)\//);
    assert.ok(
      record.deadline ||
        record.greGeneral ||
        record.greMath ||
        record.grePolicy ||
        record.materials,
    );
    for (const id of record.amsIds) {
      const p = listings.get(id);
      assert.ok(p && campus.has(id), id);
      assert.ok(
        record.degrees.every((d) => p.degrees.includes(d)),
        id,
      );
      assert.ok(admissionsFor(id).includes(record));
      for (const [degree, value] of Object.entries(record.dates || {})) {
        assert.ok(record.degrees.includes(degree));
        assert.match(value, /^\d{4}-\d{2}-\d{2}$/);
        assert.ok(record.deadline.includes(value.slice(0, 4)));
        assert.equal(effectiveDeadline(p, { degree }), value);
        assert.equal(admissionsPage(p, degree), record.source);
      }
    }
  }
  for (const [id, url] of Object.entries(admissionsLinks)) {
    assert.ok(listings.has(id));
    assert.match(url, /^https:\/\/[\w.-]+\.(edu|ca)\//);
  }
});

test('dated doctoral, master’s and personal dates remain independent', () => {
  const p = listings.get('8820');
  assert.equal(effectiveDeadline(p, { degree: 'Doctoral' }), '2026-12-01');
  assert.equal(effectiveDeadline(p, { degree: 'Masters' }), '2026-12-15');
  assert.equal(effectiveDeadline(p, { degree: 'Masters', deadline: '2026-11-20' }), '2026-11-20');
  assert.notEqual(admissionsPage(p, 'Masters'), admissionsPage(p, 'Doctoral'));
  for (const { source } of admissionsFor('8820'))
    assert.ok(compareCell(p, 'deadline').includes(source));
  assert.equal(effectiveDeadline(listings.get('8476'), { degree: 'Doctoral' }), '2027-12-15');
  assert.equal(effectiveDeadline(listings.get('8655'), { degree: 'Masters' }), '');
});

test('previous cycles, annual dates and funding dates are visible without generating reminders', () => {
  for (const [id, label] of [
    ['2550', 'Previous cycle'],
    ['1099', 'Year not specified'],
    ['883', 'financial support'],
  ]) {
    const p = listings.get(id);
    assert.ok(admissionsSummary(p).includes(label));
    assert.equal(effectiveDeadline(p, { degree: 'Doctoral' }), '');
    assert.equal(matchesAdmissions(p, 'Doctoral', 'calendar'), false);
  }
  assert.equal(admissionsFor('1022', 'Doctoral').length, 2);
  assert.equal(admissionsFor('270').length, 0);
});

test('GRE test names and generic statements do not become test-specific requirements', () => {
  const unspecified = listings.get('105');
  assert.match(fieldEvidence(unspecified, 'grePolicy').value, /Optional/);
  assert.equal(fieldEvidence(unspecified, 'greMath').status, 'unverified');
  assert.equal(fieldEvidence(unspecified, 'greGeneral').status, 'unverified');
  const ams = listings.get('6201');
  assert.equal(matchesAdmissions(ams, '', 'gre'), false);
  assert.match(admissionsSummary(ams), /AMS listing/);
  assert.match(admissionsSummary(listings.get('28')), /FAQ says required/);
  assert.match(admissionsSummary(listings.get('653')), /GRE Math Subject<\/strong> Required/);
});
