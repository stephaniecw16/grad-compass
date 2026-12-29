import { mathSubnavigation } from './math-resources-view.js';
import { html, sourceLink } from './markup.js';
import {
  outcomeSources,
  phdSalary,
  doctorateDuration,
  occupationWages,
  careerPaths,
  outcomesCsv,
  manuscriptQuote,
} from '../catalog/math-outcomes.js';
import { careerProfiles } from './why-math/career-profiles.js';

let selectedArea = 'All Paths';
let motionObserver;
let sectionTracking;
const dollars = (amount) => '$' + amount.toLocaleString('en-US');
const cite = (...keys) =>
  `<div class="outcome-citations">${keys.map((key) => sourceLink(outcomeSources[key].url, outcomeSources[key].label)).join('')}</div>`;
const sectionHead = (title, description = '') =>
  `<div class="outcome-section-heading">
    <h3>${title}</h3>
    ${description ? `<p>${description}</p>` : ''}
  </div>`;

function salaryChart() {
  return `<figure class="outcome-figure" aria-labelledby="salary-title">
    <figcaption>
      <p class="eyebrow">After the Doctorate · Mathematics and Statistics · 2024</p>
      <h4 id="salary-title">Expected Salaries After a Doctorate</h4>
      <p>Median expected basic annual salary, among new research doctorates reporting salary and definite U.S. commitments.</p>
    </figcaption>
    <div class="salary-chart">
      <div class="outcome-axis"><span>$0</span><span>$100k</span><span>$200k</span></div>
      ${phdSalary
        .map(
          (row) => `<div class="salary-group">
        <h5>${html(row.sector)}</h5>
        <div class="salary-track">
          <div class="salary-bar math-bar outcome-chart-bar" style="width:${row.math / 2000}%" aria-hidden="true"></div>
          <span>${dollars(row.math)}</span>
        </div>
      </div>`,
        )
        .join('')}
    </div>
    <p class="outcome-note">Math/statistics is a broad field, not pure mathematics alone. Non-postdoc sector values come from Table 6-7; postdoc values come from Table 6-6. These are selected groups with commitments, not all graduates. They do not measure the wage gain caused by a degree or predict your offer.</p>
    ${cite('salary', 'postdoc')}
    <details class="outcome-data">
      <summary>View Salary Data Table</summary>
      <div class="table-wrap"><table>
        <caption>2024 Expected Basic Annual Salary · USD</caption>
        <thead><tr><th scope="col">Position</th><th scope="col">Mathematics and Statistics</th></tr></thead>
        <tbody>${phdSalary.map((row) => `<tr><th scope="row">${html(row.sector)}</th><td>${dollars(row.math)}</td></tr>`).join('')}</tbody>
      </table></div>
    </details>
  </figure>`;
}
function doctorateDurationCard() {
  return `<figure class="outcome-figure outcome-duration" aria-labelledby="duration-title">
    <figcaption>
      <h4 id="duration-title">How Long Does a PhD Take?</h4>
      <p>2024 U.S. research doctorate recipients in mathematics and statistics</p>
    </figcaption>
    <div class="outcome-duration-median"><strong>${doctorateDuration.median.toFixed(1)}</strong> <span>years from program start<br>Median across mathematics and statistics</span></div>
    <dl class="outcome-duration-fields">${doctorateDuration.fields.map(({ field, years }) => `<div><dt>${html(field)}</dt><dd>${years.toFixed(1)} years</dd></div>`).join('')}</dl>
    <p class="outcome-note">The survey counts people who earned a doctorate. For a master’s that was a prerequisite or in the same field at the same institution, NCSES starts the clock at master’s entry.</p>
    ${cite('duration')}
  </figure>`;
}
function careerCard(path) {
  return `<article class="outcome-path">
<h4>${html(path.title)}</h4>
<p>${html(path.work)}</p>
<p class="outcome-roles">${html(path.roles)}</p>
<h5>Courses and Skills</h5>
<p>${html(path.preparation)}</p>
<h5>Typical Education</h5>
<p>${html(path.degree)}</p>
<div class="outcome-next">
<strong>Try This</strong>
<p>${html(path.next)}</p>
</div>${cite(...path.sources)}</article>`;
}
function drawPaths(view) {
  const paths = careerPaths.filter((p) => selectedArea === 'All Paths' || p.area === selectedArea);
  view.querySelector('#outcome-path-count').textContent =
    `${paths.length} ${paths.length === 1 ? 'path' : 'paths'}`;
  view.querySelector('#outcome-paths').innerHTML = paths.map(careerCard).join('');
  view
    .querySelectorAll('[data-outcome-area]')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.outcomeArea === selectedArea)));
}
function occupationChart() {
  return `<figure class="outcome-figure" aria-labelledby="occupation-title">
<figcaption>
<h4 id="occupation-title">Wages in Selected Occupations</h4>
<p>U.S. median annual wages for workers at all career stages, May 2025.</p>
</figcaption>
<div class="wage-chart">${occupationWages
    .map(
      (r) => `<div class="wage-row">
<div>
<span>${html(r.occupation)}</span>
<strong>${dollars(r.median)}</strong>
</div>
<div class="wage-track">
<span class="outcome-chart-bar" style="width:${r.median / 1500}%" aria-hidden="true">
</span>
</div>
<p>${sourceLink(outcomeSources[r.source].url, 'BLS Source and Entry Requirements')}</p>
</div>`,
    )
    .join('')}</div>
<p class="outcome-note">Wages vary by location and experience. The linked occupation profiles give typical entry requirements.</p>
</figure>`;
}

function heroSection() {
  return `<section class="outcome-hero">
    <h2>What Can You Do with <em>Mathematics?</em></h2>
    <p class="outcome-lead">Mathematicians plan spacecraft trajectories, develop tools for imaging, and study how algorithms affect people. Explore what the work involves and when graduate study can help.</p>
    <div class="actions">
      <button class="primary" type="button" data-outcome-jump="pathways">Explore Career Paths</button>
      <button type="button" data-outcome-jump="evidence">See the Outcome Data</button>
    </div>
    <a class="outcome-hero-resource" href="#math-resources">Find Mentoring and Conferences</a>
  </section>`;
}

function jumpNavigation() {
  return `<nav class="outcome-jump-nav" aria-label="Why Math Sections">${[
    ['stories', 'Career Stories'],
    ['pathways', 'Career Paths'],
    ['evidence', 'Career Outcomes'],
    ['degree', 'Choosing a Degree'],
    ['access', 'Guidance and Belonging'],
    ['sources', 'Sources'],
  ]
    .map(([id, label]) => `<button type="button" data-outcome-jump="${id}">${label}</button>`)
    .join('')}</nav>`;
}

function pathwaySection() {
  return `<section id="outcome-pathways" class="outcome-section">${sectionHead('Career Paths', 'Choose an area to see example jobs, useful coursework and ways to try the work.')}<div class="outcome-filters" role="group" aria-label="Career Interests">${['All Paths', ...careerPaths.map((p) => p.area)].map((area) => `<button type="button" data-outcome-area="${html(area)}" aria-pressed="${area === selectedArea}">${html(area)}</button>`).join('')}</div>
<p id="outcome-path-count" class="quiet" role="status">
</p>
<div id="outcome-paths" class="outcome-path-grid">
</div>
</section>`;
}

function evidenceSection() {
  return `<section id="outcome-evidence" class="outcome-section">${sectionHead('Career Outcomes')}<figure class="outcome-manuscript-quote"><blockquote><p>“${html(manuscriptQuote.text)}”</p></blockquote><figcaption>${html(manuscriptQuote.authors)} · <cite>${html(manuscriptQuote.title)}</cite></figcaption></figure>
<div class="outcome-evidence-grid">${doctorateDurationCard()}<article class="outcome-context-card">
<h4>How to Read These Figures</h4>
<ul>
<li>Ask a department how long its students usually take to finish, how many complete the degree, and how many years of funding it guarantees.</li>
<li>Expected salaries cover recent graduates who reported a salary for a definite U.S. job or postdoc. A postdoc is a temporary research or training position.</li>
</ul>
<a class="button" href="#compare">Compare Programs</a>
</article>
</div><div id="outcome-salary">${salaryChart()}</div>${occupationChart()}<div class="actions">
<button type="button" id="outcome-download">Download Chart Data and Sources (CSV)</button>
<span id="outcome-download-status" class="quiet" role="status">
</span>
</div>
</section>`;
}

function degreeSection() {
  return `<section id="outcome-degree" class="outcome-section">${sectionHead('Work, Master’s Study or a PhD', 'Read a few job descriptions for roles that interest you. Compare their requirements with what each route would let you study or practice.')}<div class="outcome-degree-grid">
<article>
<h4>Work After a Bachelor’s</h4>
<p>Software, actuarial, data and operations roles can have bachelor’s-level entry routes. Build practical skills and seek paid experience. Graduate school can remain a later choice.</p>
</article>
<article>
<h4>A Master’s Degree</h4>
<p>Consider deeper training for a specific role or research preparation. Compare the curriculum with real job requirements, total net cost, internships and verified alumni destinations.</p>
</article>
<article>
<h4>A Research PhD</h4>
<p>Choose this route if sustained research fits your aims. Examine advising, research fit, qualifying milestones, funding years, time to completion and routes inside and outside academia.</p>
</article>
</div>
<div class="outcome-table table-wrap" tabindex="0" role="region" aria-label="Compare Related Fields">
<table>
<caption>Coursework and Research in Related Fields</caption>
<thead>
<tr>
<th scope="col">Field</th>
<th scope="col">A Possible Emphasis</th>
<th scope="col">What to Check</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Mathematics</th>
<td>Proof, structure, abstraction and modeling</td>
<td>Research areas, proof preparation, computation and alumni paths</td>
</tr>
<tr>
<th scope="row">Applied Mathematics</th>
<td>Models, numerical methods and optimization</td>
<td>Application partners, scientific computing and paid internships</td>
</tr>
<tr>
<th scope="row">Statistics / Biostatistics</th>
<td>Inference, uncertainty and study design</td>
<td>Methods depth, real-data work and domain collaborations</td>
</tr>
<tr>
<th scope="row">Computer Science</th>
<td>Algorithms, computation and software systems</td>
<td>Specific research group, systems preparation and implementation work</td>
</tr>
<tr>
<th scope="row">Data Science</th>
<td>Statistical and computational analysis of data</td>
<td>Math/statistics depth, engineering practice and credible project work</td>
</tr>
</tbody>
</table>
</div>
<p class="quiet">Courses and research areas overlap across departments. Check requirements and electives for the specific program.</p>
<div class="outcome-finance">
<h4>Questions About Funding, Workload and Advising</h4>
<div class="outcome-question-grid">
<p>
<strong>What is guaranteed?</strong>
<br>Ask for stipend, tuition coverage, fees, health insurance, summer support, duration and renewal conditions in writing.</p>
<p>
<strong>How much time should I plan for?</strong>
<br>Ask about teaching workload, completion times, internship rules, care responsibilities and income you would forgo.</p>
<p>
<strong>How are students advised?</strong>
<br>Ask how students find advisers, change groups, access accommodations and get help when funding or research plans change.</p>
</div>
<a class="button primary" href="#funding">Explore Scholarships and Fellowships</a>
</div>
</section>`;
}

function accessSection() {
  return `<section id="outcome-access" class="outcome-section">${sectionHead('Guidance and Belonging', 'Ask your department how students learn about research, get feedback on proofs and meet peers. These practices are part of learning mathematics.')}<div class="outcome-paper">
<p class="eyebrow">Informed by Stephanie Wang, Anuraag Kumar and Robin Frye</p>
<h4>Making Mathematics a Viable and Visible Choice</h4>
<p>In a small study at the University of Rochester, students described different experiences with advising, peer groups and learning what work a mathematics degree could lead to. The exploratory study draws on 13 survey responses and five linked student interviews.</p>
<p class="quiet"><cite>Making Mathematics a Viable and Visible Choice: First-Generation Students, Early Course Pathways, and Curriculum Design.</cite></p>
</div>
<div class="outcome-access-grid">
<article>
<h4>Finding Academic Help</h4>
<p>If you have a question about a proof or a course, bring the part you are working on to office hours. You can also ask how students join reading groups or find a first research project.</p>${cite('navigation', 'belonging')}</article>
<article>
<h4>Planning Around Your Circumstances</h4>
<p>Consider what you want to learn and the time you have for study alongside work, family or community commitments. Ask about paid research, flexible meeting times and access to peer mentoring.</p>
</article>
<article>
<h4>Learning About Career Options</h4>
<p>Holmegaard and colleagues interviewed nine young people and their parents over time. Their study describes how family knowledge and experience outside school helped some students find their way into computing.</p>${cite('computing')}</article>
</div>
<div class="outcome-next-steps">
<h4>Questions for Advisers, Students and Alumni</h4>
<ol>
<li>
<strong>A faculty member or adviser:</strong> “I’m exploring research and careers in math. What paid opportunities and preparation would you suggest?”</li>
<li>
<strong>A current graduate student:</strong> “What do you wish you had known about funding, mentoring and the daily work?”</li>
<li>
<strong>An alumnus outside academia:</strong> “What does your job involve, and which skills helped you make the transition?”</li>
</ol>
<div class="actions"><a href="#math-resources">Browse Mathematics Mentoring Programs</a>${sourceLink(outcomeSources.sacnas.url, 'Explore SACNAS Mentoring')}</div>
<p class="quiet">Check each program’s current eligibility and application process.</p>
</div>
</section>`;
}

function sourcesSection() {
  return `<section id="outcome-sources" class="outcome-section outcome-source-list">${sectionHead('Sources')}<ol>${Object.entries(
    outcomeSources,
  )
    .map(
      ([key, s]) =>
        `<li id="outcome-source-${key}">${sourceLink(s.url, s.label)}<p>${html(s.scope)}</p>
</li>`,
    )
    .join('')}</ol>
<p class="quiet">The career figures on this page cover the United States. Check local sources for wages and hiring requirements in other countries.</p>
<div class="actions">
<a class="button primary" href="#directory">Find Programs That Fit You</a>
<a class="button" href="#funding">Research Funding</a>
</div>
</section>`;
}

export function stopOutcomesMotion() {
  motionObserver?.disconnect();
  motionObserver = undefined;
  sectionTracking?.abort();
  sectionTracking = undefined;
}

function trackVisibleSection(view) {
  sectionTracking = new AbortController();
  const { signal } = sectionTracking;
  const navigation = view.querySelector('.outcome-jump-nav');
  const buttons = Array.from(navigation.querySelectorAll('[data-outcome-jump]'));
  const sections = buttons.map((button) =>
    view.querySelector('#outcome-' + button.dataset.outcomeJump),
  );
  const tabs = document.querySelector('.tabs');
  let framePending = false;
  let activeIndex = -1;

  function update() {
    const readingLine = navigation.getBoundingClientRect().bottom + 88;
    const active = sections.findLastIndex(
      (section) => section.getBoundingClientRect().top <= readingLine,
    );
    if (active === activeIndex) return;
    buttons[activeIndex]?.removeAttribute('aria-current');
    activeIndex = active;
    const current = buttons[activeIndex];
    if (!current) return;
    current.setAttribute('aria-current', 'location');
    const strip = navigation.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    if (item.right > strip.right) navigation.scrollLeft += item.right - strip.right + 4;
    if (item.left < strip.left) navigation.scrollLeft += item.left - strip.left - 4;
  }
  function scheduleUpdate() {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(() => {
      framePending = false;
      if (!signal.aborted) update();
    });
  }
  function measureNavigation() {
    const outcomes = navigation.closest('.outcomes');
    outcomes.style.setProperty('--outcome-tab-offset', `${tabs.offsetHeight}px`);
    outcomes.style.setProperty('--outcome-nav-height', `${navigation.offsetHeight}px`);
    scheduleUpdate();
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true, signal });
  window.addEventListener('resize', measureNavigation, { signal });
  measureNavigation();
}

function observeOutcomeMotion(view) {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches)
    return;
  view.querySelector('.outcomes').classList.add('outcome-motion');

  // Keep text and values visible. Each effect runs only once per page visit.
  const visibleFraction = 0.35;
  motionObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < visibleFraction) continue;
        const effect = entry.target.classList.contains('outcome-chart-bar')
          ? 'outcome-bar-fill'
          : 'outcome-text-lift';
        entry.target.classList.add(effect);
        observer.unobserve(entry.target);
      }
    },
    { threshold: visibleFraction, rootMargin: '0px 0px -12% 0px' },
  );
  const animatedElements = view.querySelectorAll(
    '.outcome-section-heading, .outcome-profile h4, .outcome-duration-median, .outcome-chart-bar',
  );
  animatedElements.forEach((element) => motionObserver.observe(element));
}

/** A public learning pane. It never reads or writes a student's planning record. */
export function drawOutcomes(view) {
  view.innerHTML = `${mathSubnavigation('outcomes')}<div class="outcomes">${heroSection()}${jumpNavigation()}${careerProfiles(outcomeSources.siam.url)}${pathwaySection()}${evidenceSection()}${degreeSection()}${accessSection()}${sourcesSection()}</div>`;
  drawPaths(view);
  trackVisibleSection(view);
  observeOutcomeMotion(view);
}

// Delegated controls preserve the current page, keyboard focus and account data.
export function handleOutcomesClick(event, view) {
  const button = event.target.closest('button');
  if (!button || !view.querySelector('.outcomes')) return false;
  if (button.dataset.outcomeJump) {
    const section = view.querySelector('#outcome-' + button.dataset.outcomeJump);
    if (section) {
      section.scrollIntoView({ block: 'start' });
      const heading = section.querySelector('h3');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    return true;
  }
  if (button.dataset.outcomeArea) {
    selectedArea = button.dataset.outcomeArea;
    drawPaths(view);
    return true;
  }
  if (button.id === 'outcome-download') {
    const url = URL.createObjectURL(new Blob([outcomesCsv()], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Grad-Compass-Math-Outcomes-and-Sources.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    view.querySelector('#outcome-download-status').textContent =
      'Chart data and source links downloaded.';
    return true;
  }
  return false;
}
