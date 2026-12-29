import { admissionsResearch, admissionsCheckedOn } from './admissions-data.js';

// Index by listing, never just by institution. Departments on the same campus
// can have very different deadlines, tests and supporting documents.
const byListing = new Map();
for (const record of admissionsResearch) {
  for (const id of record.amsIds) {
    if (!byListing.has(id)) byListing.set(id, []);
    byListing.get(id).push(record);
  }
}

export function admissionsFor(id, degree = '') {
  const records = byListing.get(id) || [];
  return degree ? records.filter((record) => record.degrees.includes(degree)) : records;
}

export function admissionsEvidence(id, key) {
  const records = admissionsFor(id).filter((record) => record[key]);
  if (!records.length) return null;
  return {
    value: records.map((r) => r.scope + ' · ' + r[key]).join('\n'),
    status: 'university',
    source: records[0].source,
    checkedOn: admissionsCheckedOn,
    scope: records.map((r) => r.scope).join(' / '),
    records,
  };
}

// Do not infer the year of a recurring date or apply one degree's date to another.
export function calendarDates(id, tracks) {
  const dates = {};
  for (const { dates: published } of admissionsFor(id)) {
    for (const { type } of tracks) {
      if (published?.[type]) dates[type] = published[type];
    }
  }
  return dates;
}
