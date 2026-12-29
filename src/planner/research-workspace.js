import { admissionsFor } from '../catalog/admissions.js';
import { admissionsSummary, previousAdmissionsText } from './admissions-view.js';
import { directorySchools, duplicateProgramIds } from '../catalog/directory.js';
import { departmentInfo } from '../catalog/department-info.js';
import {
  fellowships,
  filterFellowships,
  fundingCheckedOn,
  deadlineState,
} from '../catalog/fellowships.js';
import {
  writingFor,
  writingResearch,
  writingInvestigations,
} from '../catalog/application-writing.js';
import { html, sourceLink } from './markup.js';

const fundingFilters = { query: '', field: '', stage: '', location: '' };
const writingFilters = { query: '', degree: '', saved: false, page: 1, programId: '' };
const pageSize = 12;
const options = (values, selected) =>
  values.map((v) => `<option ${v === selected ? 'selected' : ''}>${html(v)}</option>`).join('');
const heading = (title, description) =>
  `<div class="view-heading"><div><h2>${title}</h2><p>${description}</p></div></div>`;
const bullets = (items) => `<ul>${items.map((i) => `<li>${html(i)}</li>`).join('')}</ul>`;
const programsWithGuidance = new Set(writingResearch.flatMap((entry) => entry.programIds));
// Use the directory's campus and program grouping. Legacy saved IDs still
// open the current entry, without showing repeated AMS rows in the results.
const researchedPrograms = directorySchools.flatMap((school) =>
  school.programs.filter(
    ({ program }) =>
      programsWithGuidance.has(program.id) ||
      admissionsFor(program.ams.amsId).length ||
      previousAdmissionsText(program).length,
  ),
);
const researchedDegrees = ['Bridge/Postbaccalaureate', 'Masters', 'Doctoral', 'Certificate'].filter(
  (degree) =>
    writingResearch.some((entry) => entry.degrees.includes(degree)) ||
    researchedPrograms.some(({ program }) => admissionsFor(program.ams.amsId, degree).length),
);

export function fundingCard(f) {
  return `<article class="panel funding-card" data-fellowship="${f.id}"><p class="eyebrow">${html(f.sponsor)}</p><h3>${html(f.name)}</h3><div class="tags">${f.fields.map((field) => `<span>${html(field)}</span>`).join('')}</div><p class="quiet">${html(f.location)} · ${html(f.cycle)}</p><div class="research-columns"><section><h4>Who Can Apply</h4>${bullets(f.eligibility)}<p><strong>Support:</strong> ${html(f.award)}</p></section><section><h4>What to Prepare</h4>${bullets(f.requirements)}</section></div><section class="research-dates"><h4>Deadlines and How to Apply</h4>${f.deadlines.map((d) => `<p><span class="evidence-badge ${deadlineState(d.date) === 'Deadline Passed' ? 'unverified' : 'university'}">${deadlineState(d.date)}</span> <strong>${html(d.date)}</strong> · ${html(d.label)}</p>`).join('')}<p>${html(f.timing)}</p></section><div class="actions">${f.sources.map(([label, url]) => sourceLink(url, label)).join('')}</div></article>`;
}
export function drawFunding(view, embedded = false) {
  const description =
    'Funding for mathematics, applied mathematics, data science, statistics, and computer science.';
  const title = embedded
    ? `<h2 id="requirements-funding-title" tabindex="-1">Scholarships and Fellowships</h2><p class="quiet">${description}</p>`
    : heading('Scholarships and Fellowships', description);
  view.innerHTML = `${title}<div class="filters research-filters"><label>Search Funding<input id="funding-query" type="search" value="${html(fundingFilters.query)}" placeholder="NSF, CSGF, research proposal…"></label><label>Subject<select id="funding-field"><option value="">All Five Subjects</option>${options(['Mathematics', 'Applied Mathematics', 'Data Science', 'Statistics', 'Computer Science'], fundingFilters.field)}</select></label><label>Study Stage<select id="funding-stage"><option value="">All Stages</option>${options(['Entering Graduate Study', 'Early Graduate Study', 'Continuing PhD'], fundingFilters.stage)}</select></label><label>Study Location<select id="funding-location"><option value="">All Locations</option>${options([...new Set(fellowships.map((f) => f.location))], fundingFilters.location)}</select></label></div><p id="funding-count" class="quiet" role="status"></p><div id="funding-results" class="research-list"></div>`;
  drawFundingResults(view);
}
function drawFundingResults(view) {
  const list = filterFellowships(fundingFilters);
  const count = `${list.length} of ${fellowships.length} funding opportunities`;
  view.querySelector('#funding-count').textContent =
    `${count} · Sources checked ${fundingCheckedOn}`;
  view.querySelector('#funding-results').innerHTML = list.length
    ? list.map(fundingCard).join('')
    : '<div class="empty"><h3>No Matching Funding</h3><p>Try another subject, stage, or search term.</p></div>';
}
function writingList(title, items) {
  if (!items.length) return '';
  return `<section class="writing-group">
    <h5>${title}</h5>
    <ul class="writing-list">${items
      .map(
        (item) => `<li>
      <div class="writing-item-heading"><strong>${html(item.title)}</strong><span>${html(item.requirement)}</span></div>
      <p>${html(item.summary)}</p>
      ${item.length ? `<p class="writing-length"><strong>Length</strong> · ${html(item.length)}</p>` : ''}
    </li>`,
      )
      .join('')}</ul>
  </section>`;
}
function applicationLinks(program, usedSources) {
  const info = departmentInfo(program);
  const sources = [
    ['Admissions Link from AMS', info.admissionsWebsite],
    ['Program Website', program.officialUrl],
    ['Department Website', info.departmentWebsite],
  ];
  const links = [];
  for (const [label, url] of sources) {
    if (!url || usedSources.has(url)) continue;
    const link = sourceLink(url, label);
    if (link) links.push(link);
    usedSources.add(url);
  }
  if (!links.length && !usedSources.size)
    links.push(sourceLink(info.source, 'AMS Program Listing'));
  return links.length ? `<div class="actions">${links.join('')}</div>` : '';
}

function writingEntry(entry) {
  const cycle = /\b\d{4}\b/.test(entry.cycle) ? ` · ${html(entry.cycle)}` : '';
  return `<section class="writing-entry">
    <h4>${html(entry.degrees.join(' · '))}${cycle}</h4>
    ${entry.materials?.length ? `<section class="writing-group"><h5>Application Checklist</h5>${bullets(entry.materials)}</section>` : ''}
    ${writingList('Statements', entry.statements)}
    ${writingList('Supplemental Questions and Materials', entry.supplementals)}
    <div class="actions">${sourceLink(entry.source, 'Official Application Instructions')}${(entry.additionalSources || []).map(([label, url]) => sourceLink(url, label)).join('')}</div>
  </section>`;
}

export function writingSummary(program, degree = '') {
  return renderWritingSummary(program, writingFor(program, degree));
}

function renderWritingSummary(program, entries) {
  const investigation = writingInvestigations[program.id];
  if (!entries.length)
    return `<section class="writing-summary"><h3>Application Links</h3>${investigation ? `<div class="actions">${sourceLink(investigation.source, 'University Admissions Page')}</div>` : ''}${applicationLinks(program, new Set(investigation ? [investigation.source] : []))}</section>`;
  const reviewedLinks = new Set(
    entries.flatMap((entry) => [
      entry.source,
      ...(entry.additionalSources || []).map(([, url]) => url),
    ]),
  );
  return `<section class="writing-summary">${entries.map(writingEntry).join('')}${applicationLinks(program, reviewedLinks)}</section>`;
}
export function drawWriting(view, saved) {
  if (saved === null) writingFilters.saved = false;
  const shortlistFilter = saved
    ? `<label class="check"><input id="writing-saved" type="checkbox" ${writingFilters.saved ? 'checked' : ''}>Saved Programs Only</label>`
    : '';
  view.innerHTML =
    heading(
      'Application Requirements',
      'Find deadlines, GRE policies, required documents and writing prompts.',
    ) +
    `<div class="actions requirements-actions">
      <button type="button" id="writing-jump-funding">Jump to Scholarships and Fellowships</button>
      <a href="#directory">Browse the Full Program Directory</a>
    </div>
    <div class="filters research-filters">
      <label>Search Application Requirements<input id="writing-query" type="search" value="${html(writingFilters.query)}" placeholder="School, GRE, deadline or prompt topic"></label>
      <label>Degree to Research<select id="writing-degree"><option value="">All Degree Types</option>${options(researchedDegrees, writingFilters.degree)}</select></label>
      ${shortlistFilter}
    </div>
    ${writingFilters.programId ? '<p><button type="button" id="writing-clear">Show All Programs</button></p>' : ''}
    <p id="writing-count" class="quiet" role="status"></p>
    <div id="writing-results" class="research-list"></div>
    <nav id="writing-pagination" class="pagination" aria-label="Application Requirement Pages"></nav>
    <section id="requirements-funding" aria-labelledby="requirements-funding-title"></section>`;
  drawWritingResults(view, saved);
  drawFunding(view.querySelector('#requirements-funding'), true);
}
function drawWritingResults(view, saved) {
  const terms = writingFilters.query.toLowerCase().split(/\s+/).filter(Boolean);
  const list = researchedPrograms
    .filter(({ program }) => !writingFilters.programId || program.id === writingFilters.programId)
    .map(({ program, duplicates }) => ({
      program,
      isSaved: [program, ...duplicates].some((p) => saved && Object.hasOwn(saved, p.id)),
      previous: previousAdmissionsText(program, writingFilters.degree),
      entries: writingFor(program, writingFilters.degree),
      admissions: admissionsFor(program.ams.amsId, writingFilters.degree),
    }))
    .filter(({ program, entries, admissions, previous, isSaved }) => {
      if (writingFilters.saved && !isSaved) return false;
      if (!entries.length && !admissions.length && !previous.length) return false;
      if (!terms.length) return true;
      const description = [
        program.name,
        program.title,
        program.city,
        ...previous,
        ...admissions.flatMap((record) => [
          record.scope,
          record.deadline && 'Deadline ' + record.deadline,
          record.materials,
          record.greGeneral && 'GRE General ' + record.greGeneral,
          record.greMath && 'GRE Math Subject ' + record.greMath,
          record.grePolicy && 'GRE ' + record.grePolicy,
        ]),
        ...entries.flatMap((entry) => [
          ...(entry.materials || []),
          ...[...entry.statements, ...entry.supplementals].flatMap((item) => [
            item.title,
            item.summary,
          ]),
        ]),
      ]
        .join(' ')
        .toLowerCase();
      return terms.every((term) => description.includes(term));
    })
    .sort(
      (a, b) =>
        a.program.name.localeCompare(b.program.name) ||
        a.program.title.localeCompare(b.program.title),
    );
  const pages = Math.max(1, Math.ceil(list.length / pageSize));
  writingFilters.page = Math.min(writingFilters.page, pages);
  const start = (writingFilters.page - 1) * pageSize;
  view.querySelector('#writing-count').textContent =
    `${list.length} matching listings · Showing ${list.length ? start + 1 : 0}–${Math.min(start + pageSize, list.length)}`;
  view.querySelector('#writing-results').innerHTML = list.length
    ? list
        .slice(start, start + pageSize)
        .map(
          ({
            program,
            entries,
            isSaved,
          }) => `<article class="panel" data-writing-program="${program.id}">
          <h3>${html(program.name)}</h3><p class="degree">${html(program.title)} · ${html(program.country)}</p>
          ${admissionsSummary(program, writingFilters.degree)}
          ${entries.length ? renderWritingSummary(program, entries) : ''}
          <div class="actions"><button type="button" data-details="${program.id}">Program Details</button><button type="button" data-save="${program.id}" ${isSaved ? 'disabled' : ''}>${isSaved ? 'Saved ✓' : 'Save Program'}</button></div>
        </article>`,
        )
        .join('')
    : '<div class="empty"><h3>No Matching Programs</h3><p>Try a different search or find the program in the <a href="#directory">Program Directory</a>.</p></div>';
  view.querySelector('#writing-pagination').innerHTML =
    `<button type="button" data-writing-page="${writingFilters.page - 1}" ${writingFilters.page === 1 ? 'disabled' : ''}>Previous Page</button><span>Page ${writingFilters.page} of ${pages}</span><button type="button" data-writing-page="${writingFilters.page + 1}" ${writingFilters.page === pages ? 'disabled' : ''}>Next Page</button>`;
}
export function focusWritingProgram(id, degree = '') {
  Object.assign(writingFilters, {
    programId: duplicateProgramIds[id] || id,
    query: '',
    degree,
    saved: false,
    page: 1,
  });
}
// Event delegation survives pane redraws and retains search input focus while typing.
export function handleResearchEvent(event, view, saved) {
  if (event.type === 'click') {
    const button = event.target.closest('button');
    if (button?.dataset.writingPage) {
      writingFilters.page = Number(button.dataset.writingPage);
      drawWritingResults(view, saved);
      view.querySelector('#writing-count').scrollIntoView({ block: 'start' });
    }
    if (button?.id === 'writing-clear') {
      focusWritingProgram('');
      drawWriting(view, saved);
    }
    if (button?.id === 'writing-jump-funding') {
      const title = view.querySelector('#requirements-funding-title');
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: 'start' });
    }
    return;
  }
  const id = event.target.id;
  if (id.startsWith('funding-')) {
    const key = id.slice(8);
    if (!Object.hasOwn(fundingFilters, key)) return;
    if ((key === 'query') !== (event.type === 'input')) return;
    fundingFilters[key] = event.target.value;
    const embedded = view.querySelector('#requirements-funding');
    drawFundingResults(embedded || view);
  }
  if (id.startsWith('writing-')) {
    const key = id.slice(8);
    if (!Object.hasOwn(writingFilters, key)) return;
    if ((key === 'query') !== (event.type === 'input')) return;
    writingFilters[key] = key === 'saved' ? event.target.checked : event.target.value;
    writingFilters.page = 1;
    writingFilters.programId = '';
    drawWritingResults(view, saved);
  }
}
