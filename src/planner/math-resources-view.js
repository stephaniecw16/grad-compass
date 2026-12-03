import { html, sourceLink } from './markup.js';
import {
  mathResources,
  resourceAudiences,
  mathResourceCheckedOn,
  filterMathResources,
  mathResourceStatus,
} from '../catalog/math-community-resources.js';

const filters = { audience: '', type: '', query: '' };
export function mathSubnavigation(active) {
  return `<nav class="math-subtabs" aria-label="Why Math Pages">
    <a href="#why-math" ${active === 'outcomes' ? 'aria-current="page"' : ''}>Careers and Outcomes</a>
    <a href="#math-resources" ${active === 'resources' ? 'aria-current="page"' : ''}>Resources and Community</a>
  </nav>`;
}
function resourceCard(resource) {
  return `<article class="math-resource-card" data-resource="${html(resource.id)}">
    <p class="eyebrow">${html(resource.organization)}</p>
    <h3>${html(resource.name)}</h3>
    <span class="math-resource-status">${html(mathResourceStatus(resource))}</span>
    <p class="quiet">${html(resource.type)} · ${html(resource.stage)}<br>${html(resource.location)}</p>
    <p>${html(resource.description)}</p>
    <dl>
      <dt>Who Can Participate</dt><dd>${html(resource.eligibility)}</dd>
      <dt>How to Get Started</dt><dd>${html(resource.prepare)}</dd>
      <dt>Costs and Support</dt><dd>${html(resource.support)}</dd>
      <dt>Dates and Availability</dt><dd>${html(resource.timing)}</dd>
    </dl>
    <div class="outcome-citations">${resource.sources.map(([label, url]) => sourceLink(url, label)).join('')}</div>
    <p class="quiet">Sources checked ${mathResourceCheckedOn}</p>
  </article>`;
}
function drawResults(view) {
  const results = filterMathResources(filters);
  view.querySelector('#math-resource-count').textContent =
    `${results.length} of ${mathResources.length} mathematics resources`;
  view.querySelector('#math-resource-results').innerHTML = results.length
    ? results.map(resourceCard).join('')
    : '<div class="empty"><h3>No Matching Resources</h3><p>Try another focus, resource type or search term.</p></div>';
  view
    .querySelectorAll('[data-resource-audience]')
    .forEach((button) =>
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.resourceAudience === filters.audience),
      ),
    );
  view
    .querySelectorAll('[data-resource-type]')
    .forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.resourceType === filters.type)),
    );
}
export function drawMathResources(view) {
  view.innerHTML = `${mathSubnavigation('resources')}<div class="outcomes math-resources">
    <header class="math-resources-intro"><p class="eyebrow">Find Your Mathematical Community</p>
      <h2>Support, Connections and a Place to Grow.</h2>
      <p>Explore mathematics programs, conferences and mentoring for first-generation students, women, gender minorities and underrepresented racial and ethnic communities.</p>
      <p class="quiet">Open to everyone · No account required · Focus filters help you explore; each organization sets its own eligibility. Many opportunities welcome all genders.</p>
    </header>
    <div class="math-resource-tools">
      <label>Search Math Resources<input type="search" id="math-resource-query" value="${html(filters.query)}" placeholder="EDGE, mentoring, conference, graduate preparation…"></label>
      <p class="math-filter-label" id="resource-focus-label">Explore by Focus</p>
      <div class="outcome-filters" role="group" aria-labelledby="resource-focus-label"><button type="button" data-resource-audience="" aria-pressed="${!filters.audience}">All Focus Areas</button>${resourceAudiences.map((a) => `<button type="button" data-resource-audience="${html(a)}" aria-pressed="${filters.audience === a}">${html(a)}</button>`).join('')}</div>
      <p class="math-filter-label" id="resource-type-label">What Would Help?</p>
      <div class="outcome-filters" role="group" aria-labelledby="resource-type-label">${[['', 'All Resource Types'], ...['Summer Programs', 'Conferences', 'Mentoring and Community'].map((t) => [t, t])].map(([value, label]) => `<button type="button" data-resource-type="${value}" aria-pressed="${filters.type === value}">${label}</button>`).join('')}</div>
      <div class="actions"><p id="math-resource-count" class="quiet" role="status"></p><button type="button" id="math-resource-clear" class="small">Clear Filters</button></div>
    </div>
    <div id="math-resource-results" class="math-resource-grid"></div>
    <aside class="outcome-next-steps"><h3>Make Participation Feasible.</h3><p>Ask organizers about travel, lodging, accessibility, caregiving arrangements and whether costs are reimbursed or covered in advance. Your department may have separate conference support.</p><div class="actions"><a class="button" href="#funding">Explore Scholarships and Fellowships</a><a class="button" href="#why-math">Back to Careers and Outcomes</a></div></aside>
  </div>`;
  drawResults(view);
}
export function handleMathResourceEvent(event, view) {
  if (!view.querySelector('.math-resources')) return false;
  if (event.type === 'input' && event.target.id === 'math-resource-query') {
    filters.query = event.target.value;
    drawResults(view);
    return true;
  }
  if (event.type !== 'click') return false;
  const button = event.target.closest('button');
  if (!button) return false;
  if (button.hasAttribute('data-resource-audience'))
    filters.audience = button.dataset.resourceAudience;
  else if (button.hasAttribute('data-resource-type')) filters.type = button.dataset.resourceType;
  else if (button.id === 'math-resource-clear') {
    Object.assign(filters, { audience: '', type: '', query: '' });
    view.querySelector('#math-resource-query').value = '';
  } else return false;
  drawResults(view);
  return true;
}
