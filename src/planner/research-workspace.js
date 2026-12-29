import { programs } from '../catalog/catalog.js';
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
  writingCheckedOn,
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
const researchedPrograms = programs.filter((program) => programsWithGuidance.has(program.id));
const researchedDegrees = ['Bridge/Postbaccalaureate', 'Masters', 'Doctoral', 'Certificate'].filter(
  (degree) => writingResearch.some((entry) => entry.degrees.includes(degree)),
);

export function fundingCard(f) {
  return `<article class="panel funding-card" data-fellowship="${f.id}"><p class="eyebrow">${html(f.sponsor)}</p><h3>${html(f.name)}</h3><div class="tags">${f.fields.map((field) => `<span>${html(field)}</span>`).join('')}</div><p class="quiet">${html(f.location)} · ${html(f.cycle)}</p><div class="research-columns"><section><h4>Who Can Apply</h4>${bullets(f.eligibility)}<p><strong>Support:</strong> ${html(f.award)}</p></section><section><h4>What to Prepare</h4>${bullets(f.requirements)}</section></div><section class="research-dates"><h4>Dates and Application Route</h4>${f.deadlines.map((d) => `<p><span class="evidence-badge ${deadlineState(d.date) === 'Deadline Passed' ? 'unverified' : 'university'}">${deadlineState(d.date)}</span> <strong>${html(d.date)}</strong> · ${html(d.label)}</p>`).join('')}<p>${html(f.timing)}</p></section><p class="quiet">Official sources checked ${fundingCheckedOn}. Summaries are not an eligibility determination.</p><div class="actions">${f.sources.map(([label, url]) => sourceLink(url, label)).join('')}</div></article>`;
}
export function drawFunding(view) {
  view.innerHTML =
    heading(
      'Scholarships and Fellowships',
      'Funding for mathematics, applied mathematics, data science, statistics, and computer science.',
    ) +
    `<p class="notice">Browse without an account. Check citizenship, study stage, research fit and nomination rules with each sponsor. Closed deadlines stay labeled; dates are never carried into another cycle. Applications are completed on the sponsor’s website.</p><div class="filters research-filters"><label>Search Funding<input id="funding-query" type="search" value="${html(fundingFilters.query)}" placeholder="NSF, CSGF, research proposal…"></label><label>Subject<select id="funding-field"><option value="">All Five Subjects</option>${options(['Mathematics', 'Applied Mathematics', 'Data Science', 'Statistics', 'Computer Science'], fundingFilters.field)}</select></label><label>Study Stage<select id="funding-stage"><option value="">All Stages</option>${options(['Entering Graduate Study', 'Early Graduate Study', 'Continuing PhD'], fundingFilters.stage)}</select></label><label>Study Location<select id="funding-location"><option value="">All Locations</option>${options([...new Set(fellowships.map((f) => f.location))], fundingFilters.location)}</select></label></div><p id="funding-count" class="quiet" role="status"></p><div id="funding-results" class="research-list"></div>`;
  drawFundingResults(view);
}
function drawFundingResults(view) {
  const list = filterFellowships(fundingFilters);
  view.querySelector('#funding-count').textContent =
    `${list.length} of ${fellowships.length} researched opportunities · Official sources checked ${fundingCheckedOn}. Topic filters do not determine personal eligibility.`;
  view.querySelector('#funding-results').innerHTML = list.length
    ? list.map(fundingCard).join('')
    : '<div class="empty"><h3>No Matching Funding</h3><p>Try another subject, stage, or search term.</p></div>';
}
function statement(item) {
  return `<section class="writing-item"><h4>${html(item.title)}</h4><p class="quiet">${html(item.requirement)}</p><p>${html(item.summary)}</p><p><strong>Length:</strong> ${html(item.length || 'Not Published / Not Verified — check the current portal.')}</p></section>`;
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

export function writingSummary(program, degree = '') {
  const entries = writingFor(program, degree);
  const investigation = writingInvestigations[program.id];
  if (!entries.length)
    return `<section class="writing-summary"><h3>Application Materials and Questions</h3><span class="evidence-badge unverified">Not Verified${degree ? ' for ' + html(degree) : ''}</span><p>${html(investigation?.note || 'Check the program’s current application for required materials, prompts and length limits.')}</p>${investigation ? `<p class="quiet">Checked ${html(investigation.checkedOn)}. ${sourceLink(investigation.source, 'Public Page Checked')}</p>` : ''}${applicationLinks(program, new Set(investigation ? [investigation.source] : []))}</section>`;
  const reviewedLinks = new Set(
    entries.flatMap((entry) => [
      entry.source,
      ...(entry.additionalSources || []).map(([, url]) => url),
    ]),
  );
  return `<section class="writing-summary"><h3>Application Materials and Questions</h3>${entries.map((entry) => `<article class="writing-entry"><span class="evidence-badge university">Published Guidance · ${html(entry.degrees.join(' / '))}</span><p class="quiet">${html(entry.scope)} · ${html(entry.cycle)} · Checked ${html(entry.checkedOn)}</p>${entry.statements.map(statement).join('')}${entry.materials?.length ? `<h4>Other Published Materials</h4>${bullets(entry.materials)}` : ''}${entry.supplementals.length ? `<h4>Additional Questions and Materials</h4>${entry.supplementals.map(statement).join('')}` : ''}<p class="notice">${html(entry.supplementalStatus)}</p><div class="actions">${sourceLink(entry.source, 'Official Application Guidance')}${(entry.additionalSources || []).map(([label, url]) => sourceLink(url, label)).join('')}</div></article>`).join('')}${applicationLinks(program, reviewedLinks)}</section>`;
}
export function drawWriting(view, saved) {
  if (saved === null) writingFilters.saved = false;
  const shortlistFilter = saved
    ? `<label class="check"><input id="writing-saved" type="checkbox" ${writingFilters.saved ? 'checked' : ''}>Saved Programs Only</label>`
    : '';
  view.innerHTML =
    heading(
      'Application Requirements',
      'Find required materials, statement guidance and published supplemental questions.',
    ) +
    `<p class="notice">${researchedPrograms.length} of ${programs.length} AMS listings have verified public guidance for at least one degree. Confirm your degree and entry year in the university’s application. <a href="#directory">Browse the full Program Directory</a>.</p><div class="filters research-filters"><label>Search Application Requirements<input id="writing-query" type="search" value="${html(writingFilters.query)}" placeholder="School, department, or prompt topic"></label><label>Degree to Research<select id="writing-degree"><option value="">All Degree Types</option>${options(researchedDegrees, writingFilters.degree)}</select></label>${shortlistFilter}</div>${writingFilters.programId ? '<p><button type="button" id="writing-clear">Show All Programs</button></p>' : ''}<p id="writing-count" class="quiet" role="status"></p><div id="writing-results" class="research-list"></div><nav id="writing-pagination" class="pagination" aria-label="Application Requirement Pages"></nav><p class="quiet">Most recent source check ${writingCheckedOn}.</p>`;
  drawWritingResults(view, saved);
}
function drawWritingResults(view, saved) {
  const term = writingFilters.query.trim().toLowerCase();
  const list = researchedPrograms
    .filter(
      (program) =>
        (!writingFilters.programId || program.id === writingFilters.programId) &&
        (!saved || !writingFilters.saved || Object.hasOwn(saved, program.id)),
    )
    .map((program) => ({ program, entries: writingFor(program, writingFilters.degree) }))
    .filter(
      ({ program, entries }) =>
        entries.length &&
        (!term ||
          [
            program.name,
            program.title,
            program.city,
            ...entries.flatMap((entry) => [
              ...(entry.materials || []),
              ...[...entry.statements, ...entry.supplementals].flatMap((item) => [
                item.title,
                item.summary,
              ]),
            ]),
          ]
            .join(' ')
            .toLowerCase()
            .includes(term)),
    )
    .sort(
      (a, b) =>
        a.program.name.localeCompare(b.program.name) ||
        a.program.title.localeCompare(b.program.title),
    );
  const pages = Math.max(1, Math.ceil(list.length / pageSize));
  writingFilters.page = Math.min(writingFilters.page, pages);
  const start = (writingFilters.page - 1) * pageSize;
  view.querySelector('#writing-count').textContent =
    `${list.length} matching listings with verified guidance · Showing ${list.length ? start + 1 : 0}–${Math.min(start + pageSize, list.length)}.`;
  view.querySelector('#writing-results').innerHTML = list.length
    ? list
        .slice(start, start + pageSize)
        .map(({ program, entries }) => {
          const degrees =
            writingFilters.degree ||
            [...new Set(entries.flatMap((entry) => entry.degrees))].join(' / ');
          return `<article class="panel" data-writing-program="${program.id}"><p class="eyebrow">AMS #${program.ams.amsId} · ${html(program.country)}</p><h3>${html(program.name)}</h3><p class="degree">${html(program.title)}</p><p class="quiet">Degrees with public guidance: ${html(degrees)}</p>${writingSummary(program, writingFilters.degree)}<div class="actions"><button type="button" data-details="${program.id}">Program Details</button><button type="button" data-save="${program.id}" ${saved?.[program.id] ? 'disabled' : ''}>${saved?.[program.id] ? 'Saved ✓' : 'Save Program'}</button></div></article>`;
        })
        .join('')
    : '<div class="empty"><h3>No Matching Programs</h3><p>Try a different search or find the program in the <a href="#directory">Program Directory</a>.</p></div>';
  view.querySelector('#writing-pagination').innerHTML =
    `<button type="button" data-writing-page="${writingFilters.page - 1}" ${writingFilters.page === 1 ? 'disabled' : ''}>Previous Page</button><span>Page ${writingFilters.page} of ${pages}</span><button type="button" data-writing-page="${writingFilters.page + 1}" ${writingFilters.page === pages ? 'disabled' : ''}>Next Page</button>`;
}
export function focusWritingProgram(id, degree = '') {
  Object.assign(writingFilters, {
    programId: id,
    query: '',
    degree,
    saved: false,
    page: 1,
  });
}
// Event delegation survives pane redraws and retains search input focus while typing.
export function handleResearchEvent(event, view, saved) {
  const id = event.target.id;
  if (id.startsWith('funding-')) {
    const key = id.slice(8);
    if (!Object.hasOwn(fundingFilters, key)) return;
    if ((key === 'query') !== (event.type === 'input')) return;
    fundingFilters[key] = event.target.value;
    drawFundingResults(view);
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
}
