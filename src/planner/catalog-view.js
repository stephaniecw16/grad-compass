import { admissionsSummary, admissionValue } from './admissions-view.js';
import { departmentPanel, departmentCardLinks, contactSummary } from './department-view.js';
import { duplicateProgramIds, duplicatesByProgram } from '../catalog/directory.js';
import { fieldEvidence, fieldLabels } from '../catalog/evidence.js';
import { acceptanceRateLabel, formatAcceptanceRate } from '../catalog/acceptance-rates.js';
import { html, sourceLink } from './markup.js';
export { html, sourceLink } from './markup.js';
import { writingSummary } from './research-workspace.js';
const statusLabels = {
  university: 'University Source',
  ams: 'AMS Reported',
  unverified: 'Not Verified',
};
export function compareCell(p, key) {
  if (key === 'departmentContacts') return contactSummary(p);
  const field = fieldEvidence(p, key);
  if (field.records)
    return field.records
      .map(
        (r) => `<section class="admission-record">
    <strong>${html(r.scope)}</strong>
    <div>${admissionValue(key, r[key])}</div>
    <div class="field-source">${sourceLink(r.source, 'University Source')} · Checked ${html(field.checkedOn)}</div>
  </section>`,
      )
      .join('');
  if (field.rates) return rateRows(field.rates, true);
  if (key === 'acceptanceRate') return '<span class="quiet">No published rate found</span>';
  if (!field.source && field.status === 'unverified')
    return '<span class="quiet">Not verified</span>';
  const source = sourceLink(field.source, statusLabels[field.status]);
  return `<div>${field.url ? sourceLink(field.url, 'Department Website') : html(field.value)}</div>
    <div class="field-source">${source}</div>
    ${
      field.checkedOn || field.scope
        ? `<details class="field-note">
      <summary>Source Details</summary>
      ${field.checkedOn ? `<p class="quiet">Checked ${html(field.checkedOn)}${field.updated ? ' · AMS updated ' + html(field.updated) : ''}</p>` : ''}
      ${field.scope ? `<p class="quiet">${html(field.scope)}</p>` : ''}
    </details>`
        : ''
    }`;
}
function rateRows(rates, showCounts = false) {
  return rates
    .map(
      (rate) => `<p class="program-rate"><strong>${formatAcceptanceRate(rate)}</strong>
      <span class="quiet">${html(acceptanceRateLabel(rate))}</span>
      <span class="field-source">${sourceLink(rate.source, 'Rate Source')}</span>
      ${showCounts ? `<br><span class="quiet">${rate.applied ? `${rate.admitted.toLocaleString('en-US')} offers / ${rate.applied.toLocaleString('en-US')} applications · ` : ''}Checked ${html(rate.checkedOn)}</span>` : ''}
    </p>`,
    )
    .join('');
}
export function programIsSaved(programId, shortlist) {
  const primaryId = duplicateProgramIds[programId] || programId;
  return (
    Object.hasOwn(shortlist, primaryId) ||
    (duplicatesByProgram.get(primaryId) || []).some((p) => Object.hasOwn(shortlist, p.id))
  );
}
function programCard(
  { program: p, title, degrees, rates, selectedDegree },
  school,
  saved,
  compared,
) {
  return `<section class="university-program" data-program="${p.id}"><h4>${html(title)}</h4><p class="location">${html(p.city)}</p><p class="quiet">${html(degrees.join(' · ') || 'Degree Not Listed')}</p>${rates.length ? `<div class="program-rates"><strong>Acceptance Rate</strong>${rateRows(rates)}</div>` : ''}<div class="tags">${p.areas
    .slice(0, 3)
    .map((area) => `<span>${html(area)}</span>`)
    .join(
      '',
    )}</div>${admissionsSummary(p, selectedDegree)}${departmentCardLinks(p)}<div class="actions"><button class="program-details-button" type="button" data-details="${p.id}">Program Details</button><button type="button" data-save="${p.id}" ${saved ? 'disabled' : ''}>${saved ? 'Saved ✓' : 'Save Program'}</button><label class="check"><input type="checkbox" data-compare="${p.id}" ${compared ? 'checked' : ''} aria-label="Compare ${html(school + ' ' + title)}"> Compare</label></div></section>`;
}
export function universityCard(school, shortlist, compared) {
  return `<article class="card university-card" data-university="${html(school.key)}">
    <h3>${html(school.name)}</h3>
    ${school.programs
      .map((entry) =>
        programCard(
          entry,
          school.name,
          programIsSaved(entry.program.id, shortlist),
          compared.has(entry.program.id),
        ),
      )
      .join('')}
  </article>`;
}
export function comparisonTable(programs) {
  return `<div class="table-wrap" role="region" aria-label="School Comparison" tabindex="0"><table><thead><tr><th scope="col">Comparison Criteria</th>${programs.map((p) => `<th scope="col">${html(p.name)}<p class="quiet">${html(p.title)} · AMS #${p.ams.amsId}</p><button type="button" class="small" data-uncompare="${p.id}">Remove from Comparison</button></th>`).join('')}</tr></thead><tbody>${fieldLabels.map(([key, label]) => `<tr><th scope="row">${html(label)}</th>${programs.map((p) => `<td>${compareCell(p, key)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
export function programDetails(p, saved = false) {
  const additionalSources = (duplicatesByProgram.get(p.id) || []).flatMap((record) =>
    record.sources.filter(([label]) => label === 'AMS Listing ' + record.ams.amsId),
  );
  return `<p class="quiet">${html(p.city)}</p><h2 id="program-dialog-title">${html(p.name)}</h2><h3>${html(p.title)}</h3><p>${html(p.degrees.join(' · ') || 'Degree Not Listed')}</p><div class="actions"><button class="primary" type="button" data-save="${p.id}" ${saved ? 'disabled' : ''}>${saved ? 'Saved ✓' : 'Save Program'}</button>${sourceLink(p.officialUrl, 'University Website')}</div>${admissionsSummary(p)}${writingSummary(p)}${departmentPanel(p)}<details class="program-data" open><summary>Program Data</summary><div class="detail-grid">${fieldLabels
    .filter(([key]) => !['departmentWebsite', 'departmentContacts'].includes(key))
    .map(
      ([key, label]) =>
        `<div><h3>${html(label)}</h3><div class="detail-value">${compareCell(p, key)}</div></div>`,
    )
    .join(
      '',
    )}</div></details><h3>Program Sources</h3>${[...p.sources, ...additionalSources].map(([label, url]) => `<p>${sourceLink(url, label)}</p>`).join('')}`;
}
