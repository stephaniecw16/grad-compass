import { admissionsCheckedOn, admissionsLinks } from '../catalog/admissions-data.js';
import { admissionsFor } from '../catalog/admissions.js';
import { departmentInfo } from '../catalog/department-info.js';
import { fieldEvidence } from '../catalog/evidence.js';
import { html, sourceLink } from './markup.js';

const labels = {
  deadline: 'Deadline',
  grePolicy: 'GRE',
  greGeneral: 'GRE General',
  greMath: 'GRE Math Subject',
  materials: 'Materials',
};
const tests = ['grePolicy', 'greGeneral', 'greMath'];

export function admissionValue(key, value) {
  const undated = key === 'deadline' && !/\b20\d\d\b/.test(value) && /\d/.test(value);
  const previous =
    key === 'deadline' && /(?:Fall|Autumn) 2026\b/i.test(value) && !value.includes('2027');
  const timing = previous ? 'Previous cycle' : undated ? 'Year not specified' : '';
  return html(value) + (timing ? ' <span class="date-context">' + timing + '</span>' : '');
}

function row(key, value) {
  return '<div><strong>' + labels[key] + '</strong> ' + admissionValue(key, value) + '</div>';
}

function published(record) {
  return `<section class="admission-record">
    <div class="admission-scope">${html(record.scope)}</div>
    ${Object.keys(labels)
      .filter((key) => record[key])
      .map((key) => row(key, record[key]))
      .join('')}
    <div class="admission-source">${sourceLink(record.source, 'University Instructions')} · Checked ${admissionsCheckedOn}</div>
  </section>`;
}

// Retain previous research when a newer page answers only part of the question.
function earlierEvidence(program, degree, key) {
  if (
    degree &&
    (!program.degrees.includes(degree) || (program.curatedPhD && degree !== 'Doctoral'))
  )
    return null;
  const field = fieldEvidence(program, key);
  if (!field.source || field.records) return null;
  if (degree && field.dates && Object.keys(field.dates).length && !field.dates[degree]) return null;
  if (degree && field.degree && degree !== field.degree) return null;
  return field;
}

export function admissionsPage(program, degree = '') {
  const id = program.ams.amsId;
  const records = admissionsFor(id, degree);
  const record = records.find((r) => r.dates?.[degree]) || records.find((r) => r.deadline);
  const info = departmentInfo(program);
  return (
    record?.source ||
    earlierEvidence(program, degree, 'deadline')?.source ||
    admissionsLinks[id] ||
    info.admissionsWebsite ||
    info.departmentWebsite ||
    records[0]?.source ||
    (!degree || !admissionsFor(id).length ? program.officialUrl : null)
  );
}

// A reported test name in AMS is not evidence that the test is mandatory.
export function matchesAdmissions(program, degree, filter) {
  if (!filter) return true;
  const records = admissionsFor(program.ams.amsId, degree);
  if (filter === 'calendar')
    return degree
      ? !!program.deadlinesByDegree[degree]
      : Object.keys(program.deadlinesByDegree).length > 0;
  const keys = filter === 'gre' ? tests : ['deadline'];
  return keys.some(
    (key) =>
      records.some((r) => r[key]) || earlierEvidence(program, degree, key)?.status === 'university',
  );
}

// Some listings have a previously researched deadline or test policy but
// no published writing prompts. Keep that information searchable as well.
export function previousAdmissionsText(program, degree = '') {
  return ['deadline', ...tests].flatMap((key) => {
    const field = earlierEvidence(program, degree, key);
    return field?.status === 'university' ? [labels[key] + ' ' + field.value] : [];
  });
}

export function admissionsSummary(program, degree = '') {
  const records = admissionsFor(program.ams.amsId, degree);
  const parts = records.map(published);
  const additional = [];
  const citations = new Set();
  const hasDeadline = records.some((r) => r.deadline);
  const date = earlierEvidence(program, degree, 'deadline');
  if (!hasDeadline && date) {
    additional.push(
      row(
        'deadline',
        program.curatedPhD ? 'PhD · ' + (program.deadline || program.reported) : date.value,
      ),
    );
    citations.add(date.source);
  }

  let hasTests = records.some((r) => tests.some((key) => r[key]));
  if (!hasTests) {
    const policies = tests
      .map((key) => [key, earlierEvidence(program, degree, key)])
      .filter(([, f]) => f);
    hasTests = policies.length > 0;
    if (program.curatedPhD && policies.length) {
      const policy = policies[0][1];
      additional.push(
        row('grePolicy', 'PhD · ' + policy.value.replace(/^(Required|Suggested|None)\. /, '')),
      );
      citations.add(policy.source);
    } else if (policies.length) {
      for (const [key, field] of policies) {
        additional.push(row(key, field.value));
        citations.add(field.source);
      }
    } else {
      const report = fieldEvidence(program, 'amsGre');
      const tracks = program.ams.tracks.filter(
        (track) => (!degree || degree === track.type) && track.greReported,
      );
      if (tracks.length) {
        const text = tracks.map((t) => t.type + ' · ' + t.greReported).join(' / ');
        const year = report.updated?.match(/\b20\d\d\b/)?.[0];
        additional.push(
          `<div><strong>GRE</strong> ${html(text)} <span class="admission-source">${sourceLink(report.source, 'AMS listing' + (year ? ' ' + year : ''))}</span></div>`,
        );
      }
    }
  }
  // A sparse field (for instance the Math Subject test alone) may have a
  // separately cited General test rule in the earlier university research.
  if (!program.curatedPhD && records.some((r) => r.greMath || r.greGeneral)) {
    for (const key of ['greGeneral', 'greMath']) {
      const test = earlierEvidence(program, degree, key);
      if (test) {
        additional.push(row(key, test.value));
        citations.add(test.source);
      }
    }
  }
  if (citations.size)
    additional.push(
      `<div class="admission-source">${[...citations].map((url) => sourceLink(url, 'University Source')).join(' · ')}</div>`,
    );
  if (additional.length)
    parts.push('<div class="admission-record">' + additional.join('') + '</div>');
  if ((!hasDeadline && !date) || !hasTests) {
    const page = admissionsPage(program, degree);
    const query = [program.name, program.title, degree, 'graduate admissions deadlines GRE']
      .filter(Boolean)
      .join(' ');
    const link = page || 'https://www.google.com/search?q=' + encodeURIComponent(query);
    const label =
      !hasDeadline && !date ? 'Check Deadlines and Requirements' : 'Check GRE Requirements';
    parts.push(
      `<div class="admission-source">${sourceLink(link, page ? label : 'Search for Admissions Requirements')}</div>`,
    );
  }
  return '<div class="admissions-summary">' + parts.join('') + '</div>';
}
