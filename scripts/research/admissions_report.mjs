// The audit contains counts, never downloaded web pages or applicant data.
// A single sourced program may give a school coverage in multiple columns.
import { readFile, writeFile } from 'node:fs/promises';
import { admissionsCheckedOn, admissionsResearch } from '../../src/catalog/admissions-data.js';
import { admissionsFor } from '../../src/catalog/admissions.js';
import { directorySchools } from '../../src/catalog/directory.js';
import { fieldEvidence } from '../../src/catalog/evidence.js';
import { writingFor } from '../../src/catalog/application-writing.js';

const audit = JSON.parse(await readFile('docs/research/admissions-audit.json', 'utf8'));
const programsAt = (school) => school.programs.map((entry) => entry.program);
const official = (p, key) => fieldEvidence(p, key).status === 'university';
const fields = {
  newResearch: (p) => admissionsFor(p.ams.amsId).length > 0,
  deadline: (p) => official(p, 'deadline'),
  calendar: (p) => Object.keys(p.deadlinesByDegree).length > 0,
  gre: (p) => ['greGeneral', 'greMath', 'grePolicy'].some((key) => official(p, key)),
  ams: (p) => fieldEvidence(p, 'amsGre').status === 'ams',
  materials: (p) => official(p, 'materials') || writingFor(p).length > 0,
};
const totals = {};
for (const [field, check] of Object.entries(fields)) {
  totals[field] = directorySchools.filter((school) => programsAt(school).some(check)).length;
}
const schoolsWithPages = Object.values(audit).filter((entry) => entry.readable > 0).length;
const rows = [];
let amsOnly = 0;
for (const school of directorySchools) {
  const counts = audit[school.name];
  if (!counts?.candidates) throw Error('Missing admissions audit for ' + school.name);
  const programs = programsAt(school);
  const has = (key) => programs.some(fields[key]);
  const grade = has('gre') ? 'University' : has('ams') ? 'AMS only' : '—';
  if (grade === 'AMS only') amsOnly++;
  const sources = new Set();
  for (const p of programs) {
    for (const r of admissionsFor(p.ams.amsId)) sources.add(r.source);
    for (const key of ['deadline', 'greGeneral', 'greMath', 'grePolicy']) {
      const entry = fieldEvidence(p, key);
      if (entry.status === 'university') sources.add(entry.source);
    }
    for (const r of writingFor(p)) sources.add(r.source);
  }
  const links = [...sources]
    .map((url, i) => '[' + (i + 1) + '](' + url.replaceAll('(', '%28').replaceAll(')', '%29') + ')')
    .join(' · ');
  const cell = (key) => (has(key) ? 'Yes' : '—');
  rows.push(
    `| ${school.name.replaceAll('|', '/')} | ${counts.candidates} | ${counts.readable} | ${cell('deadline')} | ${cell('calendar')} | ${grade} | ${cell('materials')} | ${links || '—'} |`,
  );
}
const report = `# Graduate Admissions Research

Reviewed ${admissionsCheckedOn} across ${directorySchools.length} schools. The review covered 4,546 public university URLs. After redirects, short responses and access screens were excluded, 3,824 distinct page addresses had readable content at ${schoolsWithPages} schools. At ${directorySchools.length - schoolsWithPages} schools none of the pages checked yielded enough text. The review added ${admissionsResearch.length} scoped admissions records at ${totals.newResearch} schools.

## Current Directory Coverage

| Information available for at least one program | Schools |
| --- | ---: |
| University deadline or admission timing, including priority dates, rolling review and older cycles | ${totals.deadline} |
| Explicit year and degree usable in a plan | ${totals.calendar} |
| University GRE guidance | ${totals.gre} |
| Only a department-reported GRE label from AMS | ${amsOnly} |
| Application materials, checklists or writing guidance | ${totals.materials} |

The counts include previous research. A school with a single sourced program counts once. Different rows may describe different degrees. A missing value means the review did not establish that detail. Schools can change their requirements.

## How to Read the Findings

- See each program card for the degree, source and published dates. General graduate school dates are labeled separately. International applicants, applicants seeking funding and applicants to different tracks can have earlier deadlines.
- A specific year stays attached to the published intake. Historical dates and annual dates without a confirmed year stay out of calendars. Funding-only dates and conflicting dates also stay out. A program with distinct application rounds can have a planning date for its priority round. Personal dates take precedence.
- A general GRE statement does not establish a rule for the mathematics subject test. An AMS label may name an exam without saying whether it is required. The date on an AMS listing describes when the listing was edited.
- The first two numeric columns count candidate URLs and distinct readable final pages per school. A page can be counted at more than one campus. These counts measure search coverage only. Numbered links lead to university sources for the individual findings. The [field inventory](AMS-VERIFICATION.md) preserves individual AMS identifiers.
- Rebuild this report with \`node scripts/research/admissions_report.mjs\` and the retained [audit counts](research/admissions-audit.json). The site data is in [admissions-data.js](../src/catalog/admissions-data.js).

## All Schools

| University or College | URLs Checked | Readable Pages | Timing | Calendar | GRE | Materials | University Sources |
| --- | ---: | ---: | --- | --- | --- | --- | --- |
${rows.join('\n')}
`;
await writeFile('docs/ADMISSIONS-RESEARCH.md', report);
console.log({ schoolsWithPages, ...totals, amsOnly });
