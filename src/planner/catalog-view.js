import { departmentPanel, departmentCardLinks, contactSummary } from './department-view.js';
import { amsCheckedOn, amsDirectory } from '../catalog/catalog.js';
import { duplicateProgramIds, duplicatesByProgram } from '../catalog/directory.js';
import { fieldEvidence, fieldLabels, verificationSummary } from '../catalog/evidence.js';
import { html, sourceLink } from './markup.js';
export { html, sourceLink } from './markup.js';
import { writingSummary } from './research-workspace.js';
export function deadlineText(p) {
  return p.deadline
    ? `${p.deadline} · ${p.kind || 'Published Date'}`
    : `${p.reported} · Confirm with Program`;
}
const statusLabels = {
  university: 'University Source',
  ams: 'AMS Reported',
  unverified: 'Not Verified',
};
export function compareCell(p, key) {
  if (key === 'departmentContacts') return contactSummary(p, true);
  const field = fieldEvidence(p, key);
  return `<div>${field.url ? sourceLink(field.url, 'Department Website') : html(field.value)}</div><span class="evidence-badge ${field.status}">${statusLabels[field.status]}</span>${field.checkedOn ? `<p class="quiet">Source checked ${html(field.checkedOn)}${field.updated ? '; listing updated ' + html(field.updated) : ''}.</p>` : ''}${field.scope ? `<p class="quiet">${html(field.scope)}</p>` : ''}${sourceLink(field.source, field.status === 'ams' ? 'AMS Listing' : 'University Source')}`;
}
export function programIsSaved(programId, shortlist) {
  const primaryId = duplicateProgramIds[programId] || programId;
  return (
    Object.hasOwn(shortlist, primaryId) ||
    (duplicatesByProgram.get(primaryId) || []).some((p) => Object.hasOwn(shortlist, p.id))
  );
}
function programCard({ program: p, title, degrees }, school, saved, compared) {
  return `<section class="university-program" data-program="${p.id}"><h4>${html(title)}</h4><p class="location">${html(p.city)}</p><p class="quiet">${html(degrees.join(' · ') || 'Degree Not Listed')} · AMS #${p.ams.amsId}</p><div class="tags">${p.areas
    .slice(0, 3)
    .map((area) => `<span>${html(area)}</span>`)
    .join(
      '',
    )}</div><p class="deadline">${html(deadlineText(p))}</p>${departmentCardLinks(p)}<div class="actions"><button type="button" data-details="${p.id}">Program Details</button><button type="button" data-save="${p.id}" ${saved ? 'disabled' : ''}>${saved ? 'Saved ✓' : 'Save Program'}</button><label class="check"><input type="checkbox" data-compare="${p.id}" ${compared ? 'checked' : ''} aria-label="Compare ${html(school + ' ' + title)}"> Compare</label></div></section>`;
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
  const coverage = verificationSummary(p);
  const additionalSources = (duplicatesByProgram.get(p.id) || []).flatMap((record) =>
    record.sources.filter(([label]) => label === 'AMS Listing ' + record.ams.amsId),
  );
  return `<p class="eyebrow">${html(p.country)} · AMS #${p.ams.amsId}</p><h2 id="program-dialog-title">${html(p.name)}</h2><h3>${html(p.title)}</h3><p>${html(p.degrees.join(' · ') || 'Degree Options Not Supplied')}</p><p class="notice">${html(p.note)} ${p.curatedPhD ? 'Previously researched admissions, cost, and GRE facts apply to the original doctoral program only.' : ''}</p><p class="quiet">Field coverage: ${coverage.university} university-sourced · ${coverage.ams} AMS-reported · ${coverage.unverified} not verified. Source dates and scope appear with each field.</p><div class="actions"><button class="primary" type="button" data-save="${p.id}" ${saved ? 'disabled' : ''}>${saved ? 'Saved ✓' : 'Save Program'}</button>${sourceLink(p.officialUrl, 'Visit the University Website')}</div>${departmentPanel(p)}<div class="detail-grid">${fieldLabels
    .filter(([key]) => !['departmentWebsite', 'departmentContacts'].includes(key))
    .map(
      ([key, label]) =>
        `<div><h3>${html(label)}</h3><div class="detail-value">${compareCell(p, key)}</div></div>`,
    )
    .join(
      '',
    )}</div>${writingSummary(p)}<h3>Program Sources</h3>${[...p.sources, ...additionalSources].map(([label, url]) => `<p>${sourceLink(url, label)}</p>`).join('')}<p class="quiet">All AMS listing tables were checked ${amsCheckedOn}. Department-reported figures can be stale or incomplete. A listing update date does not establish a statistics year or current admissions cycle. Unknown dates are not added to the calendar. ${sourceLink(amsDirectory, 'AMS Directory')}</p>`;
}
