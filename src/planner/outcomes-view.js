import { html, sourceLink } from './markup.js';
import {
  outcomesCheckedOn,
  outcomeSources,
  phdSalary,
  doctorateCommitments,
  occupationWages,
  careerPaths,
  outcomesCsv,
} from '../catalog/math-outcomes.js';

let selectedArea = 'All Paths';
let compareComputing = true;
const dollars = (amount) => '$' + amount.toLocaleString('en-US');
const cite = (...keys) =>
  `<div class="outcome-citations">${keys.map((key) => sourceLink(outcomeSources[key].url, outcomeSources[key].label)).join('')}</div>`;
const sectionHead = (number, title, description) =>
  `<div class="outcome-section-heading">
<span class="outcome-number">${number}</span>
<div>
<h3>${title}</h3>
<p>${description}</p>
</div>
</div>`;

function salaryChart() {
  return `<figure class="outcome-figure" aria-labelledby="salary-title">
<figcaption>
<p class="eyebrow">After the Doctorate · U.S. Commitments · 2024</p>
<h4 id="salary-title">Different Sectors. Different Starting Points.</h4>
<p>Median expected basic annual salary, among new research doctorates reporting salary and definite U.S. commitments.</p>
</figcaption>
<div class="outcome-legend">
<span>
<i class="math-key">
</i> Mathematics and Statistics</span>
<span ${compareComputing ? '' : 'hidden'}>
<i class="computing-key">
</i> Computer and Information Sciences</span>
</div>
<button class="small outcome-toggle" type="button" id="outcome-compare" aria-pressed="${compareComputing}">${compareComputing ? 'Hide' : 'Show'} Computing Comparison</button>
<div class="salary-chart">
<div class="outcome-axis">
<span>$0</span>
<span>$100k</span>
<span>$200k</span>
</div>${phdSalary
    .map(
      (row) => `<div class="salary-group">
<h5>${html(row.sector)}</h5>
<div class="salary-track">
<div class="salary-bar math-bar" style="width:${row.math / 2000}%" aria-hidden="true">
</div>
<span>${dollars(row.math)}<span class="outcome-sr-only"> · Mathematics and Statistics</span>
</span>
</div>${
        compareComputing
          ? `<div class="salary-track">
<div class="salary-bar computing-bar" style="width:${row.computing / 2000}%" aria-hidden="true">
</div>
<span>${dollars(row.computing)}<span class="outcome-sr-only"> · Computer and Information Sciences</span>
</span>
</div>`
          : ''
      }</div>`,
    )
    .join('')}</div>
<p class="outcome-note">Math/statistics is a broad field, not pure mathematics alone. Non-postdoc sector values come from Table 6-7; postdoc values come from Table 6-6. These are selected groups with commitments, not all graduates. They do not measure the wage gain caused by a degree or predict your offer.</p>${cite('salary', 'postdoc')}<details class="outcome-data">
<summary>View Salary Data Table</summary>
<div class="table-wrap">
<table>
<caption>2024 Expected Basic Annual Salary · USD</caption>
<thead>
<tr>
<th scope="col">Position</th>
<th scope="col">Math and Statistics</th>
<th scope="col">Computer and Information Sciences</th>
</tr>
</thead>
<tbody>${phdSalary
    .map(
      (r) => `<tr>
<th scope="row">${html(r.sector)}</th>
<td>${dollars(r.math)}</td>
<td>${dollars(r.computing)}</td>
</tr>`,
    )
    .join('')}</tbody>
</table>
</div>
</details>
</figure>`;
}
function commitmentChart() {
  return `<figure class="outcome-figure outcome-commitments" aria-labelledby="commitment-title">
<figcaption>
<p class="eyebrow">A Snapshot, Not a Promise</p>
<h4 id="commitment-title">Plans at the Time of Graduation</h4>
<p>2024 research doctorate recipients with definite employment or postdoctoral commitments, as a share of respondents to the status question.</p>
</figcaption>${doctorateCommitments
    .map(
      (r) => `<div class="commitment-row">
<div>
<span>${html(r.field)}</span>
<strong>${r.percent}%</strong>
</div>
<div class="commitment-track">
<span style="width:${r.percent}%" aria-hidden="true">
</span>
</div>
</div>`,
    )
    .join(
      '',
    )}<p class="outcome-note">The remaining respondents were not necessarily unemployed: some secured positions later. This survey-time measure is not a lifetime placement rate, and it does not isolate first-generation students. Postdoc commitments are included.</p>${cite('commitments')}<div class="outcome-takeaway">
<strong>Ask the question behind the number.</strong>
<p>“Where did your last five graduating cohorts go, how many were seeking work, and how many placements were temporary?”</p>
</div>
</figure>`;
}
function careerCard(path) {
  return `<article class="outcome-path">
<span class="path-symbol" aria-hidden="true">${path.symbol}</span>
<p class="eyebrow">${html(path.area)}</p>
<h4>${html(path.title)}</h4>
<p>${html(path.work)}</p>
<p class="outcome-roles">${html(path.roles)}</p>
<h5>Build the Bridge</h5>
<p>${html(path.preparation)}</p>
<h5>Where Does a Degree Fit?</h5>
<p>${html(path.degree)}</p>
<div class="outcome-next">
<strong>One First Step</strong>
<p>${html(path.next)}</p>
</div>${cite(...path.sources)}</article>`;
}
function drawPaths(view) {
  const paths = careerPaths.filter((p) => selectedArea === 'All Paths' || p.area === selectedArea);
  view.querySelector('#outcome-path-count').textContent =
    `${paths.length} ${paths.length === 1 ? 'path' : 'paths'} to explore · Examples, not placement probabilities.`;
  view.querySelector('#outcome-paths').innerHTML = paths.map(careerCard).join('');
  view
    .querySelectorAll('[data-outcome-area]')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.outcomeArea === selectedArea)));
}
function occupationChart() {
  return `<figure class="outcome-figure" aria-labelledby="occupation-title">
<figcaption>
<p class="eyebrow">The Job Market · All Career Stages</p>
<h4 id="occupation-title">Look Beyond the Job Title “Mathematician.”</h4>
<p>U.S. occupation-wide median annual wages, May 2025. These are different jobs with different qualifications, not salaries for new math graduates.</p>
</figcaption>
<div class="wage-chart">${occupationWages
    .map(
      (r) => `<div class="wage-row">
<div>
<span>${html(r.occupation)}</span>
<strong>${dollars(r.median)}</strong>
</div>
<div class="wage-track">
<span style="width:${r.median / 1500}%" aria-hidden="true">
</span>
</div>
<p>${sourceLink(outcomeSources[r.source].url, 'BLS Source and Entry Requirements')}</p>
</div>`,
    )
    .join('')}</div>
<p class="outcome-note">Every bar starts at $0 on the same $150,000 scale. Median means half earned more and half less. Location, experience, specialization and hiring conditions matter; no master’s or PhD is required for every path shown.</p>
</figure>`;
}

function heroSection() {
  return `<section class="outcome-hero">
<div>
<p class="eyebrow">Why Mathematics? · Your Future, Made Visible</p>
<h2>A Math Degree.<br>
<em>More Possibilities Than You Might See.</em>
</h2>
<p class="outcome-lead">Discover the work mathematics can lead to, what graduate school adds, and the questions worth asking before you choose your next step.</p>
<p>You don’t need a family connection to academia to start exploring. Your interests, practical needs, and commitments to your community belong in this decision.</p>
<div class="actions">
<button class="primary" type="button" data-outcome-jump="pathways">Explore Career Paths <span aria-hidden="true">↗</span>
</button>
<button type="button" data-outcome-jump="evidence">See the Outcome Data</button>
</div>
<p class="quiet">Open to everyone · No account required · Research checked ${outcomesCheckedOn}</p>
</div>
<aside class="outcome-hero-card">
<span class="outcome-hero-symbol" aria-hidden="true">∞</span>
<p class="eyebrow">One Discipline, Many Directions</p>
<p class="outcome-hero-question">What would you like<br>to help understand?</p>
<div>
<span>01</span> Patterns in data</div>
<div>
<span>02</span> Decisions under uncertainty</div>
<div>
<span>03</span> Systems, people, and ideas</div>
<p class="quiet">Mathematics + practical skills + experience</p>
</aside>
</section>`;
}

function jumpNavigation() {
  return `<nav class="outcome-jump-nav" aria-label="Why Math Sections">${[
    ['pathways', 'Career Paths'],
    ['evidence', 'Real Outcome Data'],
    ['degree', 'Choosing a Degree'],
    ['access', 'Guidance and Belonging'],
    ['sources', 'Sources'],
  ]
    .map(([id, label]) => `<button type="button" data-outcome-jump="${id}">${label}</button>`)
    .join('')}</nav>`;
}

function pathwaySection() {
  return `<section id="outcome-pathways" class="outcome-section">${sectionHead('01', 'Start with the Work You Want to Do', 'A degree name rarely tells the whole career story. Explore a direction, then look at the skills and qualifications that connect it to real work.')}<div class="outcome-filters" role="group" aria-label="Career Interests">${['All Paths', ...careerPaths.map((p) => p.area)].map((area) => `<button type="button" data-outcome-area="${html(area)}" aria-pressed="${area === selectedArea}">${html(area)}</button>`).join('')}</div>
<p id="outcome-path-count" class="quiet" role="status">
</p>
<div id="outcome-paths" class="outcome-path-grid">
</div>
<div class="outcome-profile-strip">
<div>
<p class="eyebrow">See People Doing the Work</p>
<h4>Careers Have More Than One Shape.</h4>
</div>
<p>SIAM’s published profiles include Sharon Arroyo at Boeing, Jieqiu Chen at Microsoft, and Rachel Crowell in math and science writing. Read their routes, not just their titles; profiles illustrate possibilities rather than typical outcomes.</p>${cite('siam')}</div>
</section>`;
}

function evidenceSection() {
  return `<section id="outcome-evidence" class="outcome-section">${sectionHead('02', 'Real Numbers. Clear Context.', 'Read the population and year with every chart. A graduate outcome, an occupation’s wage, and a return on education are different measures.')}<div id="outcome-salary">${salaryChart()}</div>
<div class="outcome-evidence-grid">${commitmentChart()}<article class="outcome-context-card">
<p class="eyebrow">What the Evidence Can’t Tell You</p>
<h4>Your Route Is More Specific Than an Average.</h4>
<ul>
<li>National math/statistics results combine different subfields and institutions.</li>
<li>Reported salaries exclude people without a reported salary and definite relevant commitment.</li>
<li>A postdoc is a temporary research or training position, not a permanent faculty appointment.</li>
<li>These data do not establish a first-generation math-versus-CS information gap or predict an individual student’s outcome.</li>
</ul>
<p>Compare actual programs’ alumni destinations, completion rates, funding guarantees and support for the kind of work you want.</p>
<a class="button" href="#compare">Compare Programs</a>
</article>
</div>${occupationChart()}<div class="actions">
<button type="button" id="outcome-download">Download Chart Data and Sources (CSV)</button>
<span id="outcome-download-status" class="quiet" role="status">
</span>
</div>
</section>`;
}

function degreeSection() {
  return `<section id="outcome-degree" class="outcome-section">${sectionHead('03', 'What Would Graduate School Add for You?', 'More education can open specialized work. It also takes time, resources and a program that supports your goals.')}<div class="outcome-degree-grid">
<article>
<p class="eyebrow">Work Now</p>
<h4>Bachelor’s + Experience</h4>
<p>Software, actuarial, data and operations roles can have bachelor’s-level entry routes. Build practical skills and seek paid experience. Graduate school can remain a later choice.</p>
</article>
<article>
<p class="eyebrow">Specialize</p>
<h4>A Master’s Degree</h4>
<p>Consider deeper training for a specific role or research preparation. Compare the curriculum with real job requirements, total net cost, internships and verified alumni destinations.</p>
</article>
<article>
<p class="eyebrow">Create New Knowledge</p>
<h4>A Research PhD</h4>
<p>Choose this route if sustained research fits your aims. Examine advising, research fit, qualifying milestones, funding years, time to completion and routes inside and outside academia.</p>
</article>
</div>
<div class="outcome-table table-wrap" tabindex="0" role="region" aria-label="Compare Related Fields">
<table>
<caption>Mathematics and Adjacent Fields · A Guide to Questions, Not a Ranking</caption>
<thead>
<tr>
<th scope="col">Field</th>
<th scope="col">A Possible Emphasis</th>
<th scope="col">Look for in the Actual Program</th>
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
<p class="quiet">Program boundaries overlap. These descriptions are editorial guidance; a title alone does not establish content, admissions preparation or employment eligibility.</p>
<div class="outcome-finance">
<h4>Make the Financial Picture Explicit.</h4>
<div class="outcome-question-grid">
<p>
<strong>What is guaranteed?</strong>
<br>Ask for stipend, tuition coverage, fees, health insurance, summer support, duration and renewal conditions in writing.</p>
<p>
<strong>What time will it cost?</strong>
<br>Ask about teaching workload, completion times, internship rules, care responsibilities and income you would forgo.</p>
<p>
<strong>What does support look like?</strong>
<br>Ask how students find advisers, change groups, access accommodations and get help when funding or research plans change.</p>
</div>
<a class="button primary" href="#funding">Explore Scholarships and Fellowships</a>
</div>
</section>`;
}

function accessSection() {
  return `<section id="outcome-access" class="outcome-section">${sectionHead('04', 'You Deserve a Map, Not a Guessing Game.', 'For first-generation students and anyone navigating unfamiliar systems: access to information and people should not depend on already knowing the right questions.')}<div class="outcome-paper">
<p class="eyebrow">Informed by Stephanie Wang, Anuraag Kumar and Robin Frye</p>
<h4>Making Mathematics a Viable and Visible Choice</h4>
<p>The authors’ working manuscript connects career visibility, financial feasibility, peer community and explicit guidance. Its exploratory Rochester case includes 13 survey responses and five linked student interviews. It informs this page’s design; it is not a national outcome estimate or a tested intervention.</p>
<p class="quiet">Full manuscript title: <em>Making Mathematics a Viable and Visible Choice: First-Generation Students, Early Course Pathways, and Curriculum Design.</em> Author-review draft read with permission, December 3, 2026. Private interview text and access links are not reproduced.</p>
</div>
<div class="outcome-access-grid">
<article>
<h4>Information Is Part of Access.</h4>
<p>Research on faculty expectations and mathematics belonging supports taking navigation and community seriously. Ask for clear explanations of office hours, research opportunities, degree routes and advising.</p>${cite('navigation', 'belonging')}</article>
<article>
<h4>Your Background Is Not a Deficit.</h4>
<p>First-generation status does not tell us your income, preparation, ambitions or family support. Family, language, work and community experience can be assets. You choose which people to include in your planning.</p>
</article>
<article>
<h4>Visibility Is a Starting Point.</h4>
<p>Holmegaard and colleagues followed nine young people and their parents through computing pathways. It highlights the role of identity and access to resources, not a universal claim that CS is a safer or more visible choice for first-generation students.</p>${cite('computing')}</article>
</div>
<div class="outcome-next-steps">
<h4>Three Conversations to Start This Month</h4>
<ol>
<li>
<strong>A faculty member or adviser:</strong> “I’m exploring research and careers in math. What paid opportunities and preparation would you suggest?”</li>
<li>
<strong>A current graduate student:</strong> “What do you wish you had known about funding, mentoring and the daily work?”</li>
<li>
<strong>An alumnus outside academia:</strong> “What does your job involve, and which skills helped you make the transition?”</li>
</ol>
<div class="actions">${sourceLink(outcomeSources.alliance.url, 'Explore Math Alliance Mentoring')}${sourceLink(outcomeSources.sacnas.url, 'Explore SACNAS Mentoring')}</div>
<p class="quiet">Check current eligibility, membership, nomination requirements and availability. These are routes to explore, not promises of access or funding.</p>
</div>
</section>`;
}

function sourcesSection() {
  return `<section id="outcome-sources" class="outcome-section outcome-source-list">${sectionHead('05', 'Follow the Evidence', 'Sources checked December 3, 2026. Government statistics, research abstracts, professional guidance and an unpublished manuscript serve different purposes.')}<ol>${Object.entries(
    outcomeSources,
  )
    .map(
      ([key, s]) =>
        `<li id="outcome-source-${key}">${sourceLink(s.url, s.label)}<p>${html(s.scope)}</p>
</li>`,
    )
    .join('')}</ol>
<p class="quiet">This page focuses on U.S. career statistics. The program directory also covers Canada; U.S. wages, funding and hiring conditions should not be transferred to Canadian or other labor markets. Research improves visibility; it does not remove structural barriers or establish that this page changes enrollment or employment outcomes.</p>
<div class="actions">
<a class="button primary" href="#directory">Find Programs That Fit You</a>
<a class="button" href="#funding">Research Funding</a>
</div>
</section>`;
}

/** A public learning pane. It never reads or writes a student's planning record. */
export function drawOutcomes(view) {
  view.innerHTML = `<div class="outcomes">${heroSection()}${jumpNavigation()}${pathwaySection()}${evidenceSection()}${degreeSection()}${accessSection()}${sourcesSection()}</div>`;
  drawPaths(view);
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
  if (button.id === 'outcome-compare') {
    compareComputing = !compareComputing;
    view.querySelector('#outcome-salary').innerHTML = salaryChart();
    view.querySelector('#outcome-compare').focus({ preventScroll: true });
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
