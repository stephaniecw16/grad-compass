import {
  admissionsPage,
  admissionsSummary,
  matchesAdmissions,
  previousAdmissionsText,
} from './admissions-view.js';
import { admissionsFor } from '../catalog/admissions.js';
import { drawMathResources, handleMathResourceEvent } from './math-resources-view.js';
import { drawOutcomes, handleOutcomesClick, stopOutcomesMotion } from './outcomes-view.js';
import { departmentInfo } from '../catalog/department-info.js';
import { acceptanceRatesFor, compareAcceptanceRates } from '../catalog/acceptance-rates.js';
import { writingFor } from '../catalog/application-writing.js';
import {
  drawFunding,
  drawWriting,
  handleResearchEvent,
  focusWritingProgram,
} from './research-workspace.js';
import { programs, amsCheckedOn, amsDirectory } from '../catalog/catalog.js';
import { directorySchools } from '../catalog/directory.js';
import {
  html,
  sourceLink,
  universityCard,
  programIsSaved,
  comparisonTable,
  programDetails,
} from './catalog-view.js';
import {
  normalizePlan,
  newSaved,
  checklist,
  stages,
  effectiveDeadline,
  daysAway,
  calendarFile,
} from './plan-model.js';
import { activeAccount } from './auth.js';
import { signOutLocally } from '../workspaces/local-accounts.js';
import { loadPlan, writePlan } from './plan-store.js';

const view = document.querySelector('#view');
const dialog = document.querySelector('#program-dialog');
let account = null,
  plan = normalizePlan({}, programs),
  revision = null,
  ready = false,
  storageError = '',
  dirty = false,
  saving = false;
const compared = new Set(); // Public comparison choices do not expose any student's saved list.
// The homepage and the directory share the same set of program areas.
const researchAreas = [...new Set(programs.flatMap((program) => program.areas))].sort((a, b) =>
  a.localeCompare(b, 'en'),
);
document.querySelector('#research-areas')?.replaceChildren(
  ...researchAreas.map((area) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `?${new URLSearchParams({ area })}#directory`;
    link.textContent = area;
    item.append(link);
    return item;
  }),
);

// Keep older links working when a label changes capitalization.
const initialArea = new URLSearchParams(location.search).get('area')?.toLowerCase();
const filters = {
  query: '',
  area: researchAreas.find((area) => area.toLowerCase() === initialArea) || '',
  region: '',
  degree: '',
  country: '',
  contact: '',
  admissions: '',
  sort: 'name',
  page: 1,
};
const pageSize = 24;
const hasDirectoryFilters = () =>
  Boolean(
    filters.query ||
    filters.area ||
    filters.region ||
    filters.degree ||
    filters.country ||
    filters.contact ||
    filters.admissions ||
    filters.sort !== 'name',
  );
let toastTimer;
function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4500);
}
const localKey = () => 'gradapp.student-planner.v1.' + account.user.id;
function route() {
  const key = location.hash.slice(1);
  return [
    'directory',
    'why-math',
    'math-resources',
    'funding',
    'requirements',
    'compare',
    'saved',
    'deadlines',
    'profile',
  ].includes(key)
    ? key
    : 'directory';
}
function signInNotice() {
  return '<div class="empty"><h2>Sign In to See Your Plan</h2><p>Create a free account to save programs, notes, and deadlines.</p><a class="button primary" href="account.html">Create Free Account</a> <a class="button" href="account.html?mode=signin">Sign In</a></div>';
}
function title(heading, description, actions = '') {
  return `<div class="view-heading"><div><h2>${heading}</h2><p>${description}</p></div>${actions}</div>`;
}
function drawDirectory() {
  const options = (values, selected) =>
    values
      .map((value) => `<option ${selected === value ? 'selected' : ''}>${html(value)}</option>`)
      .join('');
  view.innerHTML =
    title(
      'Program Directory',
      `Graduate programs at ${directorySchools.length} schools in the U.S. and Canada.`,
    ) +
    `<div class="filters directory-filters">
      <div class="directory-filter-row">
        <label>Search Programs<input id="search" type="search" value="${html(filters.query)}" placeholder="School, department, city, or research area"></label>
        <label>Degree Type<select id="degree" aria-label="Degree Type"><option value="">All Degree Types</option>${options(['Bridge/Postbaccalaureate', 'Masters', 'Doctoral', 'Certificate'], filters.degree)}</select></label>
        <label>Country<select id="country" aria-label="Country"><option value="">All Countries</option>${options(['United States', 'Canada'], filters.country)}</select></label>
      </div>
      <details class="directory-extra-filters" ${filters.area || filters.region || filters.contact || filters.admissions || filters.sort !== 'name' ? 'open' : ''}>
        <summary>More Filters</summary>
        <div class="directory-filter-row">
          <label>Research Area<select id="area"><option value="">All Areas</option>${options(researchAreas, filters.area)}</select></label>
          <label>Region<select id="region"><option value="">All Regions</option>${options([...new Set(programs.map((p) => p.region))].sort(), filters.region)}</select></label>
          <label>Contact Information<select id="contact"><option value="">All Programs</option><option value="university" ${filters.contact === 'university' ? 'selected' : ''}>University-Published Contact</option><option value="department" ${filters.contact === 'department' ? 'selected' : ''}>Department or Program Contact</option><option value="any" ${filters.contact === 'any' ? 'selected' : ''}>Any Email or Phone</option><option value="missing" ${filters.contact === 'missing' ? 'selected' : ''}>No Email or Phone</option></select></label>
          <label>Admissions Details<select id="admissions">
            <option value="">All Programs</option>
            <option value="deadline" ${filters.admissions === 'deadline' ? 'selected' : ''}>Published Deadlines</option>
            <option value="gre" ${filters.admissions === 'gre' ? 'selected' : ''}>University GRE Policies</option>
            <option value="calendar" ${filters.admissions === 'calendar' ? 'selected' : ''}>Dated Calendar Entries</option>
          </select></label>
          <label>Sort By<select id="sort" aria-label="Sort By">
            <option value="name">School Name</option>
            <option value="deadline" ${filters.sort === 'deadline' ? 'selected' : ''}>Doctoral Deadline</option>
            <option value="rate-asc" ${filters.sort === 'rate-asc' ? 'selected' : ''}>Acceptance Rate (Low to High)</option>
            <option value="rate-desc" ${filters.sort === 'rate-desc' ? 'selected' : ''}>Acceptance Rate (High to Low)</option>
          </select></label>
        </div>
      </details>
    </div>
    <div class="directory-results-bar">
      <p class="quiet" id="result-count" role="status"></p>
      <button type="button" class="small" id="clear-directory-filters">Clear Filters</button>
      <a class="button small primary" id="compare-selected" href="#compare">Compare Selected</a>
    </div>
    <p class="quiet" id="rate-sort-note" hidden></p>
    <div id="results" class="grid"></div>
    <nav id="pagination" class="pagination" aria-label="Directory Pages"></nav>
    <p class="quiet">Source: ${sourceLink(amsDirectory, 'AMS Graduate Program Directory')} · Checked ${amsCheckedOn}</p>`;
  drawResults();
}
function matchesContactFilter(program, selection) {
  const info = departmentInfo(program);
  if (selection === 'university') return info.contacts.some((c) => c.status === 'university');
  if (selection === 'department')
    return info.contacts.some(
      (c) => c.status === 'university' && ['department', 'program'].includes(c.kind),
    );
  const hasContact = info.contacts.length || info.phones.length;
  return selection === 'any' ? !!hasContact : !hasContact;
}
function drawResults() {
  const query = filters.query.trim().toLowerCase();
  const byDeadline = filters.sort === 'deadline';
  const byRate = filters.sort.startsWith('rate-');
  const descendingRate = filters.sort === 'rate-desc';
  const doctoralDeadline = ({ program }) => program.deadlinesByDegree.Doctoral || '9999';
  const compareEntries = (a, b) => {
    if (byRate) return compareAcceptanceRates(a.sortRate, b.sortRate, descendingRate);
    return byDeadline ? doctoralDeadline(a).localeCompare(doctoralDeadline(b)) : 0;
  };
  const results = directorySchools
    .map((school) => ({
      ...school,
      programs: school.programs
        .filter(({ program, title, degrees, duplicates }) => {
          const records = [program, ...duplicates];
          return (
            (!query ||
              [
                school.name,
                title,
                ...records.flatMap((p) => [
                  p.name,
                  p.ams.institution,
                  p.title,
                  p.city,
                  p.ams.location,
                  p.country,
                  p.ams.department,
                  ...p.areas,
                ]),
              ]
                .join(' ')
                .toLowerCase()
                .includes(query)) &&
            (!filters.area || records.some((p) => p.areas.includes(filters.area))) &&
            (!filters.region || program.region === filters.region) &&
            (!filters.degree || degrees.includes(filters.degree)) &&
            (!filters.country || program.country === filters.country) &&
            matchesAdmissions(program, filters.degree, filters.admissions) &&
            (!filters.contact || matchesContactFilter(program, filters.contact))
          );
        })
        .map((entry) => {
          const rates = acceptanceRatesFor(entry.program, filters.degree);
          if (byRate) {
            rates.sort((a, b) => compareAcceptanceRates(a.percent, b.percent, descendingRate));
          }
          const sortRate = rates[0]?.percent ?? null;
          return { ...entry, rates, sortRate, selectedDegree: filters.degree };
        })
        .sort((a, b) => compareEntries(a, b) || a.title.localeCompare(b.title)),
    }))
    .filter((school) => school.programs.length)
    .sort((a, b) => compareEntries(a.programs[0], b.programs[0]) || a.name.localeCompare(b.name));
  const pages = Math.max(1, Math.ceil(results.length / pageSize));
  filters.page = Math.min(filters.page, pages);
  const start = (filters.page - 1) * pageSize;
  document.querySelector('#result-count').textContent =
    `${results.length} of ${directorySchools.length} schools · Showing ${results.length ? start + 1 : 0}–${Math.min(start + pageSize, results.length)}${compared.size ? ' · ' + compared.size + ' selected' : ''}`;
  document.querySelector('#clear-directory-filters').hidden = !hasDirectoryFilters();
  document.querySelector('#compare-selected').hidden = compared.size < 2;
  const rateSortNote = document.querySelector('#rate-sort-note');
  rateSortNote.hidden = !byRate;
  rateSortNote.textContent = byRate
    ? `Schools are sorted by their ${descendingRate ? 'highest' : 'lowest'} published rate among matching programs. Schools without a rate appear last.`
    : '';
  document.querySelector('#results').innerHTML = results.length
    ? results
        .slice(start, start + pageSize)
        .map((school) => universityCard(school, plan.saved, compared))
        .join('')
    : '<div class="empty directory-empty"><h3>No Matching Programs</h3><p>Try a different search or clear your filters.</p></div>';
  document.querySelector('#pagination').innerHTML =
    `<button type="button" data-page="${filters.page - 1}" ${filters.page === 1 ? 'disabled' : ''}>Previous Page</button><span>Page ${filters.page} of ${pages}</span><button type="button" data-page="${filters.page + 1}" ${filters.page === pages ? 'disabled' : ''}>Next Page</button>`;
}
function updateCompareCount() {
  const count = document.querySelector('#compare-count');
  count.textContent = compared.size;
  count.hidden = compared.size === 0;
}
function drawComparison() {
  const selected = programs.filter((p) => compared.has(p.id));
  view.innerHTML =
    title(
      'Compare Schools',
      selected.length >= 2
        ? 'See fees, deadlines, teaching, and other program details side by side.'
        : 'Choose at least two programs in the directory.',
      '<a class="button" href="#directory">Choose Programs</a>',
    ) + (selected.length >= 2 ? comparisonTable(selected) : '');
}
function savedPrograms() {
  return programs.filter((p) => Object.hasOwn(plan.saved, p.id));
}
function legacyEntries() {
  if (!account) return {};
  const key = account.local
    ? 'gradapp.local.' + account.user.id + '.gradapp.real-programs.v2'
    : 'gradapp.real-programs.v2.' + account.user.id;
  try {
    const data = JSON.parse(localStorage.getItem(key) || '{}');
    return Object.fromEntries(programs.filter((p) => data?.[p.id]).map((p) => [p.id, data[p.id]]));
  } catch {
    return {};
  }
}
function drawSaved() {
  if (!account) {
    view.innerHTML = signInNotice();
    return;
  }
  const list = savedPrograms();
  view.innerHTML =
    title('Your Saved Programs', 'Keep your notes, deadlines, and to-dos for each program.') +
    (Object.keys(legacyEntries()).some((id) => !plan.saved[id])
      ? '<p class="notice">Found an earlier shortlist in this browser. <button type="button" id="import-legacy">Import My Earlier Saved Programs</button></p>'
      : '') +
    (!list.length
      ? '<div class="empty"><h3>No Saved Programs Yet</h3><p>Use Save Program to add a program from the directory.</p><a class="button primary" href="#directory">Find Programs</a></div>'
      : `<form id="saved-form">${list.map((p) => savedCard(p)).join('')}<div class="save-bar"><span id="save-state">All Changes Saved</span><button class="primary" type="submit">Save All Program Changes</button></div></form>`);
}
function savedCard(p) {
  const entry = plan.saved[p.id];
  const writingButton = writingFor(p, entry.degree).length
    ? `<button type="button" class="small" data-writing="${p.id}">View Statements and Questions</button>`
    : admissionsFor(p.ams.amsId, entry.degree).length ||
        previousAdmissionsText(p, entry.degree).length
      ? `<button type="button" class="small" data-writing="${p.id}">View Application Requirements</button>`
      : '';
  return `<article class="panel plan-card" id="plan-${p.id}"><div class="card-top"><div><p class="eyebrow">${html(p.city)}</p><h3>${html(p.name)} · ${html(p.title)}</h3></div><button type="button" class="small" data-remove="${p.id}">Remove Program</button></div><label>Degree or Program Track<select name="${p.id}.degree"><option value="">Choose a Degree for Planning</option>${p.degrees.map((degree) => `<option ${entry.degree === degree ? 'selected' : ''}>${html(degree)}</option>`).join('')}</select></label><div class="form-grid"><label>Planning Stage<select name="${p.id}.stage">${stages.map((stage) => `<option ${entry.stage === stage ? 'selected' : ''}>${html(stage)}</option>`).join('')}</select></label><label>My Planning Deadline<input type="date" name="${p.id}.deadline" value="${html(entry.deadline)}"><span class="quiet">${html(effectiveDeadline(p, { degree: entry.degree }) ? 'School date · ' + effectiveDeadline(p, { degree: entry.degree }) : 'Enter your own date for this plan.')}</span></label></div>${admissionsSummary(p, entry.degree)}<label>Research Notes<textarea name="${p.id}.notes" maxlength="5000" placeholder="Faculty interests, funding questions, what feels like a good fit…">${html(entry.notes)}</textarea></label><h3>My Planning Checklist</h3><div class="tasks">${checklist.map(([id, label]) => `<label class="check"><input type="checkbox" name="${p.id}.task.${id}" ${entry.tasks[id] ? 'checked' : ''}>${label}</label>`).join('')}</div><p class="quiet">${checklist.filter(([id]) => entry.tasks[id]).length} of ${checklist.length} to-dos complete</p><div class="actions"><button type="button" class="small" data-details="${p.id}">View Program Research</button>${writingButton}</div></article>`;
}
function deadlineRows() {
  return savedPrograms()
    .map((program) => ({ program, date: effectiveDeadline(program, plan.saved[program.id]) }))
    .sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
}
function drawDeadlines() {
  if (!account) {
    view.innerHTML = signInNotice();
    return;
  }
  const rows = deadlineRows();
  view.innerHTML =
    title(
      'Deadlines',
      'See school deadlines and dates you’ve added.',
      rows.length ? '<button type="button" id="calendar-export">Download Calendar</button>' : '',
    ) +
    (!rows.length
      ? '<div class="empty"><h3>No Deadlines Yet</h3><p>Save a program or add your own date in Saved Programs.</p><a class="button" href="#directory">Explore Programs</a></div>'
      : `<div class="panel">${rows
          .map(({ program: p, date }) => {
            const days = daysAway(date);
            return `<div class="calendar-row"><div class="calendar-date ${days !== null && days <= 14 ? 'due-soon' : ''}">${html(date || 'Confirm Date')}</div><div><h3>${html(p.name)} · ${html(p.title)}</h3><p class="quiet">${html(plan.saved[p.id].deadline ? 'Your Date' : date ? 'Published Date for ' + (plan.saved[p.id].degree || 'Selected Degree') : 'No Date Listed for This Degree')} ${days === null ? '' : days < 0 ? '· Date Passed' : days === 0 ? '· Today' : `· In ${days} Days`}</p>${sourceLink(admissionsPage(p, plan.saved[p.id].degree) || p.sources[0]?.[1], 'Check Admission Dates')}</div></div>`;
          })
          .join(
            '',
          )}</div><div class="actions"><a class="button" href="#saved">Edit My Planning Deadlines</a></div>`);
}
function drawProfile() {
  if (!account) {
    view.innerHTML = signInNotice();
    return;
  }
  const p = plan.profile;
  view.innerHTML =
    title('Your Profile', 'Add your background and the math you’d like to study.') +
    `<form id="profile-form" class="panel"><label>Your Name<input name="name" value="${html(p.name)}" maxlength="120" autocomplete="name"></label><label>College or University<input name="college" value="${html(p.college)}" maxlength="200" autocomplete="organization"></label><label>Mathematical Interests<textarea name="interests" maxlength="1000" placeholder="Areas you want to explore, questions you want to ask…">${html(p.interests)}</textarea></label><p class="quiet">Signed in as ${html(account.user.email)}</p><div class="save-bar"><span id="save-state">All Changes Saved</span><button class="primary" type="submit">Save My Profile</button></div></form>`;
}
const availableShortlist = () => (account && !storageError ? plan.saved : null);
function render() {
  const key = route();
  document.querySelectorAll('.tabs a').forEach((a) => {
    if (a.hash === '#' + (key === 'math-resources' ? 'why-math' : key))
      a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.querySelectorAll('#profile-links a').forEach((link) => {
    if (link.hash === '#' + key) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('#hero').hidden = key !== 'directory' || !!location.hash;
  updateCompareCount();
  if (!ready) return;
  stopOutcomesMotion();
  if (storageError && ['saved', 'profile', 'deadlines'].includes(key)) {
    view.innerHTML =
      '<div class="empty"><h2>Your Plan Could Not Be Loaded</h2><p>' +
      html(storageError) +
      '</p><button type="button" id="reload-plan">Reload and Try Again</button></div>';
    return;
  }
  ({
    directory: drawDirectory,
    'why-math': () => drawOutcomes(view),
    'math-resources': () => drawMathResources(view),
    funding: () => drawFunding(view),
    requirements: () => drawWriting(view, availableShortlist()),
    compare: drawComparison,
    saved: drawSaved,
    deadlines: drawDeadlines,
    profile: drawProfile,
  })[key]();
}
async function persist(next) {
  if (!account || storageError) throw Error('Sign in and load your plan before saving.');
  if (saving) throw Error('A save is already in progress. Please wait.');
  saving = true;
  const buttons = [...document.querySelectorAll('button')];
  buttons.forEach((b) => (b.disabled = true));
  try {
    const clean = normalizePlan(next, programs);
    if (account.local) localStorage.setItem(localKey(), JSON.stringify(clean));
    else revision = await writePlan(account.client, account.user.id, clean, revision);
    plan = clean;
    dirty = false;
  } finally {
    saving = false;
    buttons.forEach((b) => (b.disabled = false));
  }
}
function confirmDiscard() {
  return !dirty || confirm('You have unsaved changes. Leave this page and discard them?');
}
view.addEventListener('input', (event) => {
  if (handleMathResourceEvent(event, view)) return;
  handleResearchEvent(event, view, availableShortlist());
  const id = event.target.id;
  if (id === 'search') {
    filters.query = event.target.value;
    filters.page = 1;
    drawResults();
    return;
  }
  if (event.target.closest('#saved-form,#profile-form')) {
    dirty = true;
    const state = document.querySelector('#save-state');
    if (state) state.textContent = 'Unsaved Changes';
  }
});
view.addEventListener('change', (event) => {
  handleResearchEvent(event, view, availableShortlist());
  const id = event.target.id;
  if (['area', 'region', 'sort', 'degree', 'country', 'contact', 'admissions'].includes(id)) {
    filters[id] = event.target.value;
    filters.page = 1;
    drawResults();
  }
  if (event.target.matches('[data-compare]')) {
    const programId = event.target.dataset.compare;
    if (event.target.checked) compared.add(programId);
    else compared.delete(programId);
    updateCompareCount();
    drawResults();
    view.querySelector(`[data-compare="${CSS.escape(programId)}"]`)?.focus({ preventScroll: true });
    notify(`${compared.size} Programs Selected for Comparison`);
  }
  if (event.target.closest('#saved-form')) {
    dirty = true;
    document.querySelector('#save-state').textContent = 'Unsaved Changes';
  }
});
view.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (saving) return;
  const data = new FormData(event.target),
    next = structuredClone(plan);
  if (event.target.id === 'profile-form') next.profile = Object.fromEntries(data);
  else if (event.target.id === 'saved-form')
    for (const p of savedPrograms())
      next.saved[p.id] = {
        notes: data.get(p.id + '.notes'),
        degree: data.get(p.id + '.degree'),
        stage: data.get(p.id + '.stage'),
        deadline: data.get(p.id + '.deadline'),
        tasks: Object.fromEntries(checklist.map(([id]) => [id, data.has(p.id + '.task.' + id)])),
      };
  else return;
  const button = event.submitter;
  const previous = button.textContent;
  button.textContent = 'Saving…';
  try {
    await persist(next);
    notify('Changes Saved Successfully');
    render();
  } catch (error) {
    notify(error.message);
    document.querySelector('#save-state').textContent = error.message;
  } finally {
    button.textContent = previous;
  }
});
async function actions(event) {
  const button = event.target.closest('button');
  if (!button || saving) return;
  if (handleMathResourceEvent(event, view)) return;
  if (handleOutcomesClick(event, view)) return;
  handleResearchEvent(event, view, availableShortlist());
  if (button.dataset.writing) {
    if (!confirmDiscard()) return;
    dirty = false;
    focusWritingProgram(button.dataset.writing, plan.saved[button.dataset.writing]?.degree || '');
    if (dialog.open) dialog.close();
    location.hash = 'requirements';
    render();
    return;
  }
  if (button.id === 'clear-directory-filters') {
    Object.assign(filters, {
      query: '',
      area: '',
      region: '',
      degree: '',
      country: '',
      contact: '',
      admissions: '',
      sort: 'name',
      page: 1,
    });
    const url = new URL(location.href);
    url.searchParams.delete('area');
    history.replaceState(null, '', url);
    drawDirectory();
    document.querySelector('#search').focus();
    return;
  }
  const { details, save, remove, uncompare } = button.dataset;
  if (button.dataset.page) {
    filters.page = Number(button.dataset.page);
    drawResults();
    document.querySelector('#result-count').scrollIntoView({ block: 'start' });
    return;
  }
  try {
    if (details) {
      document.querySelector('#program-details').innerHTML = programDetails(
        programs.find((p) => p.id === details),
        programIsSaved(details, plan.saved),
      );
      dialog.showModal();
    }
    if (save) {
      if (!account) {
        sessionStorage.setItem('gradapp.planner.pending', save);
        location.assign('account.html');
        return;
      }
      if (programIsSaved(save, plan.saved)) {
        notify('This Program Is Already Saved');
        return;
      }
      const next = structuredClone(plan);
      next.saved[save] = newSaved(programs.find((p) => p.id === save));
      await persist(next);
      notify('Program Saved to Your Shortlist');
      render();
    }
    if (remove) {
      if (!confirmDiscard()) return;
      const next = structuredClone(plan);
      delete next.saved[remove];
      await persist(next);
      notify('Program Removed');
      render();
    }
    if (uncompare) {
      compared.delete(uncompare);
      render();
    }
    if (button.id === 'reload-plan') location.reload();
    if (button.id === 'calendar-export') {
      const rows = deadlineRows().filter((row) => row.date);
      if (!rows.length) {
        notify('No Dated Deadlines to Export. Add Personal Dates in Saved Programs.');
        return;
      }
      const url = URL.createObjectURL(
        new Blob([calendarFile(rows)], { type: 'text/calendar;charset=utf-8' }),
      );
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Grad-Compass-Planning-Deadlines.ics';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      notify('Calendar Downloaded');
    }
    if (button.id === 'import-legacy') {
      if (!confirmDiscard()) return;
      const next = structuredClone(plan);
      for (const [id, entry] of Object.entries(legacyEntries()))
        if (!next.saved[id]) next.saved[id] = { ...newSaved(), deadline: entry.deadline || '' };
      await persist(next);
      notify('Earlier Shortlist Imported; Original Records Preserved');
      render();
    }
  } catch (error) {
    notify(error.message);
  }
}
document.addEventListener('click', actions);
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
// Guard navigation and browser close when a visible form has not been saved.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || link.target === '_blank' || !dirty) return;
  if (!confirmDiscard()) event.preventDefault();
  else dirty = false;
});
// Hash routes render into one shared pane; move it into view for same-route links too.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || link.classList.contains('skip')) return;
  setTimeout(() => view.scrollIntoView({ block: 'start' }), 0);
});
window.addEventListener('beforeunload', (event) => {
  if (dirty || saving) {
    event.preventDefault();
    event.returnValue = '';
  }
});
window.addEventListener('hashchange', () => {
  dirty = false;
  render();
});
function mountProfileNavigation() {
  const accountLinks = document.querySelector('#account-links');
  accountLinks.innerHTML = `<div class="profile-navigation">
    <button type="button" id="profile-toggle" class="small" aria-expanded="false" aria-controls="profile-links">
      My Profile <span class="profile-chevron" aria-hidden="true"></span>
    </button>
    <div id="profile-links" hidden>
      <a href="#profile">Edit Profile</a>
      <a href="#saved">Saved Programs</a>
      <a href="#deadlines">Deadlines</a>
    </div>
  </div><button type="button" id="sign-out" class="small">Sign Out</button>`;

  const navigation = accountLinks.querySelector('.profile-navigation');
  const toggle = navigation.querySelector('#profile-toggle');
  const links = navigation.querySelector('#profile-links');
  let openedByClick = false;

  function showLinks() {
    links.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
  }
  function hideLinks() {
    openedByClick = false;
    links.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  }

  navigation.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') showLinks();
  });
  navigation.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && !openedByClick && !links.contains(document.activeElement))
      hideLinks();
  });
  toggle.addEventListener('click', (event) => {
    if (openedByClick) hideLinks();
    else {
      openedByClick = true;
      showLinks();
      if (event.detail === 0) links.querySelector('a').focus();
    }
  });
  navigation.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    openedByClick = true;
    showLinks();
    const destinations = Array.from(links.querySelectorAll('a'));
    const index = destinations.indexOf(document.activeElement);
    const next = event.key === 'ArrowDown' ? index + 1 : index < 0 ? -1 : index - 1;
    destinations.at((next + destinations.length) % destinations.length).focus();
  });
  navigation.addEventListener('focusout', (event) => {
    if (!navigation.contains(event.relatedTarget)) hideLinks();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || links.hidden || dialog.open) return;
    if (links.contains(document.activeElement)) toggle.focus();
    hideLinks();
  });
  // The shared navigation guard runs first so canceling a link preserves the menu.
  document.addEventListener('click', (event) => {
    if (!navigation.contains(event.target)) hideLinks();
    else if (event.target.closest('#profile-links a') && !event.defaultPrevented) {
      toggle.focus({ preventScroll: true });
      hideLinks();
    }
  });
}

async function start() {
  try {
    account = await activeAccount();
    if (account) {
      if (account.local)
        plan = normalizePlan(JSON.parse(localStorage.getItem(localKey()) || '{}'), programs);
      else {
        const row = await loadPlan(account.client, account.user.id);
        revision = row?.revision ?? null;
        plan = normalizePlan(row?.plan, programs);
      }
      if (!plan.profile.name)
        plan.profile.name = account.local
          ? account.user.name
          : account.user.user_metadata?.name || '';
      document.querySelector('#account-status').textContent = account.local
        ? 'Saved in this browser · ' + account.user.email
        : 'Signed in as ' + account.user.email;
      mountProfileNavigation();
      document.querySelector('#sign-out').addEventListener('click', async () => {
        if (!confirmDiscard()) return;
        try {
          if (account.local) signOutLocally();
          else {
            const { error } = await account.client.auth.signOut();
            if (error) throw error;
          }
          dirty = false;
          location.assign('index.html');
        } catch (error) {
          notify(error.message);
        }
      });
      if (!account.local)
        account.client.auth.onAuthStateChange((_event, session) => {
          if ((session?.user?.id || null) === account.user.id) return;
          document.querySelector('#account-links').replaceChildren();
          document.querySelector('#workspace').replaceChildren();
          dialog.close();
          dirty = false;
          setTimeout(() => location.reload(), 0);
        });
      const pending = sessionStorage.getItem('gradapp.planner.pending');
      const pendingProgram = programs.find((p) => p.id === pending);
      if (pendingProgram) {
        if (!programIsSaved(pending, plan.saved)) {
          const next = structuredClone(plan);
          next.saved[pending] = newSaved(pendingProgram);
          await persist(next);
          notify('Your Selected Program Was Saved');
        }
        sessionStorage.removeItem('gradapp.planner.pending');
      }
    }
  } catch (error) {
    storageError = error.message;
    document.querySelector('#account-status').textContent =
      'Online sign-in is temporarily unavailable. You can still browse.';
  }
  ready = true;
  render();
  // Keep first-click targets stable while catalog modules and account state load.
  document.querySelector('.tabs').inert = false;
  document.querySelector('#workspace').setAttribute('aria-busy', 'false');
}
start();
