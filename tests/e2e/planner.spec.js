import { test, expect } from '@playwright/test';
import { fieldEvidence } from '../../src/catalog/evidence.js';
import { admissionsResearch } from '../../src/catalog/admissions-data.js';
import { writingResearch } from '../../src/catalog/application-writing.js';
import { directorySchools } from '../../src/catalog/directory.js';

test.beforeEach(async ({ context, page }) => {
  await context.route('**/*', async (route) => {
    if (new URL(route.request().url()).hostname === '127.0.0.1') return route.continue();
    throw Error('Local planner tests must not contact external services.');
  });
  page.on('pageerror', (error) => {
    throw error;
  });
});
async function signup(page, email, name) {
  await page.goto('/account.html');
  await page.getByLabel('Save Location').selectOption('local');
  await page.getByLabel('Your Name').fill(name);
  await page.getByLabel('Email Address').fill(email);
  await page.getByLabel('Password', { exact: true }).fill('Fictional-Planner-Password-2026');
  await page.getByRole('button', { name: 'Create My Free Account' }).click();
  await expect(page.locator('#account-status')).toContainText(email);
}

async function openProfilePage(page, name) {
  await page.getByRole('button', { name: 'My Profile', exact: true }).click();
  await page.getByRole('link', { name, exact: true }).click();
}

test('visitors research all AMS programs and compare evidence without signing in', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('#results .card')).toHaveCount(24);
  await expect(page.getByRole('heading', { name: 'Find a Math Graduate Program' })).toBeVisible();
  await expect(page.locator('#account-status')).toBeEmpty();
  await expect(page.locator('#results')).not.toContainText('Example Test University');
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Brown');
  await expect(page.locator('#results .card')).toHaveCount(1);
  await expect(page.locator('#results')).toContainText('Applied Mathematics ScM');
  await page.locator('[data-compare="brown-math"]').check();
  await page.locator('[data-compare="brown-applied"]').check();
  await expect(page.getByRole('link', { name: 'Compare Selected' })).toBeVisible();
  await page.getByRole('link', { name: /Compare Schools/ }).click();
  await expect(page.getByRole('table').locator('thead th')).toHaveCount(3);
  for (const name of [
    'GRE General',
    'GRE Math Subject',
    'Application Fee · Domestic',
    'Fee Waiver / Request Eligibility',
    'Average Years to Graduation',
    'Graduate Teaching / TA Requirements',
  ])
    await expect(page.getByRole('rowheader', { name, exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Choose Programs' }).click();
  await page.locator('[data-details="brown-math"]').click();
  await expect(page.getByRole('dialog')).toContainText('Program Sources');
  await expect(
    page
      .getByRole('dialog')
      .getByRole('link', { name: /University Source/ })
      .first(),
  ).toHaveAttribute('href', /^https:\/\//);
  await page.getByRole('button', { name: 'Close Details' }).click();
  await expect(page.locator('a[href*="#application"]')).toHaveCount(0);
});

test('the mobile homepage links to a filtered directory and makes it easy to start over', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const directoryAreas = page.locator('#area option:not([value=""])');
  await expect(directoryAreas.first()).toBeAttached();
  const areas = await page.locator('.hero-research a').allTextContents();
  expect(areas).toEqual(await directoryAreas.allTextContents());
  expect(areas).toEqual(
    expect.arrayContaining(['Analysis', 'Mathematics Education', 'Probability']),
  );
  expect(new Set(areas.map((area) => area.toLowerCase())).size).toBe(areas.length);
  expect(areas).toEqual([...areas].sort((a, b) => a.localeCompare(b, 'en')));
  for (const area of areas) {
    await page.getByRole('link', { name: area, exact: true }).click();
    await expect(page.getByLabel('Research Area')).toHaveValue(area);
    await expect(page.locator('#result-count')).toContainText(/showing/i);
    if (area !== areas.at(-1)) await page.goBack();
  }
  await page.getByRole('button', { name: 'Clear Filters', exact: true }).click();
  await expect(page.getByLabel('Search Programs')).toBeFocused();
  await expect(page.getByLabel('Research Area')).toBeHidden();
  await expect(page).toHaveURL(/#directory$/);
  await expect(page.locator('#result-count')).toContainText(
    `${directorySchools.length} of ${directorySchools.length}`,
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('student saves research, checklist, profile and deadlines, exports calendar, and reloads', async ({
  page,
}) => {
  await signup(page, 'planner-a@example.invalid', 'Fictional Student A');
  await page.getByRole('link', { name: 'Program Directory', exact: true }).click();
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Brown');
  await page.locator('[data-save="brown-math"]').click();
  await expect(page.locator('#toast')).toContainText('Program Saved');
  await openProfilePage(page, 'Saved Programs');
  await page
    .getByLabel('Research Notes')
    .fill('Fictional note: interested in analysis <img src=x onerror=alert(1)>');
  await page.getByLabel('Planning Stage').selectOption('Shortlisted');
  await page.getByLabel('My Planning Deadline').fill('2027-01-06');
  await page.getByRole('checkbox', { name: 'Check Funding and Teaching' }).check();
  await expect(page.locator('#save-state')).toHaveText('Unsaved Changes');
  await page.getByRole('button', { name: 'Save All Program Changes' }).click();
  await expect(page.locator('#toast')).toContainText('Changes Saved');
  await page.reload();
  await expect(page.getByLabel('Research Notes')).toHaveValue(/Fictional note/);
  await expect(page.getByRole('checkbox', { name: 'Check Funding and Teaching' })).toBeChecked();
  await expect(page.locator('#view img')).toHaveCount(0);
  await openProfilePage(page, 'Edit Profile');
  await page.getByLabel('Your Name').fill('Fictional Planning Student');
  await page.getByLabel('College or University').fill('Example College');
  await page.getByLabel('Mathematical Interests').fill('Analysis and geometry');
  await page.getByRole('button', { name: 'Save My Profile' }).click();
  await page.reload();
  await expect(page.getByLabel('College or University')).toHaveValue('Example College');
  await openProfilePage(page, 'Deadlines');
  await expect(page.locator('#view')).toContainText('2027-01-06');
  await expect(page.locator('#view')).toContainText('Your Date');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Calendar' }).click();
  expect((await download).suggestedFilename()).toBe('Grad-Compass-Planning-Deadlines.ics');
});

test('two local student accounts have separate plans and can sign back in', async ({ page }) => {
  await signup(page, 'isolation-a@example.invalid', 'Fictional A');
  await page.getByRole('link', { name: 'Program Directory', exact: true }).click();
  await page.locator('[data-save="auburn"]').click();
  await expect(page.locator('#toast')).toContainText('Program Saved');
  await page.getByRole('button', { name: 'Sign Out', exact: true }).click();
  await signup(page, 'isolation-b@example.invalid', 'Fictional B');
  await expect(page.locator('#view')).not.toContainText('Auburn University');
  await page.getByRole('button', { name: 'Sign Out', exact: true }).click();
  await page.goto('/account.html?mode=signin');
  await page.getByLabel('Save Location').selectOption('local');
  await page.getByLabel('Email Address').fill('isolation-a@example.invalid');
  await page.getByLabel('Password', { exact: true }).fill('Fictional-Planner-Password-2026');
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await expect(page.locator('#view')).toContainText('Auburn University');
  await page.locator('[data-remove="auburn"]').click();
  await expect(page.locator('#view')).toContainText('No Saved Programs Yet');
});

test('saving as a visitor continues after signup and retired staff routes do not grant access', async ({
  page,
}) => {
  await page.goto('/#directory');
  await page.locator('[data-save="baylor"]').click();
  await expect(page).toHaveURL(/account.html/);
  await page.getByRole('button', { name: 'Open the Student Demo' }).click();
  await expect(page.locator('#view')).toContainText('Baylor University');
  await page.goto('/staff.html');
  await expect(page.locator('main')).toContainText('separate AppHelper');
  await expect(page.locator('form')).toHaveCount(0);
  await page.goto('/workspace.html?demo=1&view=administration#department');
  await expect(page.locator('#results .card')).toHaveCount(24);
  await expect(page.locator('#department-workspace')).toHaveCount(0);
});

test('mobile planner fits and warns before leaving unsaved notes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/account.html#demo');
  await page.getByRole('button', { name: 'Open the Student Demo' }).click();
  await page.getByRole('link', { name: 'Program Directory', exact: true }).click();
  await expect(page.locator('#results .card')).toHaveCount(24);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.locator('[data-save="baylor"]').click();
  await openProfilePage(page, 'Saved Programs');
  await page.getByLabel('Research Notes').fill('Unsaved fictional notes');
  page.once('dialog', (dialog) => dialog.dismiss());
  await openProfilePage(page, 'Deadlines');
  await expect(page.getByLabel('Research Notes')).toHaveValue('Unsaved fictional notes');
  await page.getByRole('button', { name: 'Save All Program Changes' }).click();
  await expect(page.locator('#save-state')).toHaveText('All Changes Saved');
});

test('the complete AMS catalog supports pagination, Canadian and degree filters, and honest verification labels', async ({
  page,
}) => {
  await page.goto('/#directory');
  const total = directorySchools.length;
  await expect(page.locator('#result-count')).toContainText(`${total} of ${total} schools`);
  await page.getByRole('button', { name: 'Next Page', exact: true }).click();
  await expect(page.locator('#pagination')).toContainText(`Page 2 of ${Math.ceil(total / 24)}`);
  await page.getByLabel('Country', { exact: true }).selectOption('Canada');
  await page.getByLabel('Degree Type', { exact: true }).selectOption('Masters');
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Acadia');
  await expect(page.locator('#results .card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Program Details', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Nova Scotia');
  await expect(page.getByRole('dialog')).toContainText('AMS Reported');
  await expect(page.getByRole('dialog')).toContainText('Not verified');
  await expect(page.getByRole('dialog')).toContainText('University Source');
  await page.getByRole('button', { name: 'Close Details' }).click();
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Youngstown');
  await page.getByLabel('Country', { exact: true }).selectOption('');
  await page.getByLabel('Degree Type', { exact: true }).selectOption('');
  await expect(page.locator('#results .card')).toHaveCount(1);
  await expect(page.locator('#results [data-program]')).toHaveCount(2);
  await expect(page.locator('#results')).toContainText('Data Science and Statistics');
});

test('directory sorts by published acceptance rates in both directions and keeps unknowns last', async ({
  page,
}) => {
  await page.goto('/#directory');
  await page.getByText('More Filters', { exact: true }).click();
  const sort = page.getByRole('combobox', { name: 'Sort By' });
  const cards = page.locator('#results > article');
  const rates = () =>
    cards.evaluateAll((results) =>
      results.map((card) => {
        const text = card.querySelector('.program-rate strong')?.textContent;
        return text ? Number.parseFloat(text) : null;
      }),
    );
  for (const [value, direction] of [
    ['rate-asc', 1],
    ['rate-desc', -1],
  ]) {
    await sort.selectOption(value);
    await expect(page.locator('#rate-sort-note')).toContainText('published rate');
    const values = await rates();
    const known = values.filter((value) => value !== null);
    expect(known.length).toBeGreaterThan(1);
    expect(values).toEqual([
      ...known.slice().sort((a, b) => direction * (a - b)),
      ...values.filter((value) => value === null),
    ]);
  }
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('British Columbia');
  await page.getByLabel('Degree Type', { exact: true }).selectOption('Doctoral');
  const statistics = page.locator('[data-program="ams-51"]');
  await expect(statistics).toContainText('Vancouver, British Columbia, Canada');
  await expect(statistics.locator('.program-rate')).toContainText('30.2%');
  await expect(statistics.locator('.program-rate')).not.toContainText('16.3%');
  await statistics.getByRole('button', { name: 'Program Details' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('link', { name: 'Rate Source' }).first()).toHaveAttribute(
    'href',
    /grad\.ubc\.ca\/.+phd-statistics/,
  );
});

test('a removed directory duplicate keeps its saved plan and source link', async ({ page }) => {
  await signup(page, 'older-shortlist@example.invalid', 'Fictional Returning Student');
  await page.getByRole('link', { name: 'Program Directory', exact: true }).click();
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('CUNY Queens College');
  await expect(page.locator('#results [data-program]')).toHaveCount(1);
  await page.locator('[data-save="ams-8580"]').click();
  await expect(page.locator('[data-save="ams-8580"]')).toBeDisabled();
  // Represent a plan made before the duplicate was removed from the directory.
  await page.evaluate(() => {
    const key = Object.keys(localStorage).find((id) =>
      id.startsWith('gradapp.student-planner.v1.'),
    );
    const plan = JSON.parse(localStorage.getItem(key));
    plan.saved['ams-8582'] = { ...plan.saved['ams-8580'], notes: 'Older Queens College notes' };
    delete plan.saved['ams-8580'];
    localStorage.setItem(key, JSON.stringify(plan));
  });
  await page.reload();
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('CUNY Queens College');
  await expect(page.locator('[data-save="ams-8580"]')).toBeDisabled();
  await page.locator('[data-details="ams-8580"]').click();
  await expect(
    page.getByRole('dialog').getByRole('link', { name: 'AMS Listing 8582' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Close Details' }).click();
  await openProfilePage(page, 'Saved Programs');
  await expect(page.locator('#plan-ams-8582').getByLabel('Research Notes')).toHaveValue(
    'Older Queens College notes',
  );
});

test('funding tab exposes official eligibility, checklists, and closed-cycle dates', async ({
  page,
}) => {
  await page.goto('/#funding');
  await expect(
    page.getByRole('heading', { name: 'Scholarships and Fellowships', exact: true }),
  ).toBeVisible();
  await expect(page.locator('[data-fellowship]')).toHaveCount(8);
  await page.getByRole('searchbox', { name: 'Search Funding' }).fill('CSGF');
  await expect(page.locator('[data-fellowship]')).toHaveCount(1);
  await expect(page.locator('#funding-results')).toContainText('2027-01-07');
  await expect(page.locator('#funding-results')).toContainText(
    'applicant-sent copies are not accepted',
  );
  await page.getByRole('searchbox', { name: 'Search Funding' }).fill('NSF');
  await expect(page.locator('#funding-results')).toContainText('Deadline Passed');
  await expect(page.locator('#funding-results')).toContainText('2026-10-16');
  await expect(page.locator('#funding-results a').first()).toHaveAttribute('href', /nsf26-526/);
  await page.getByRole('searchbox', { name: 'Search Funding' }).fill('No such award');
  await expect(page.getByRole('heading', { name: 'No Matching Funding' })).toBeVisible();
});

test('writing requirements show only researched degrees and support saved-program navigation', async ({
  page,
}) => {
  await page.goto('/#requirements');
  const admissionsIds = new Set(admissionsResearch.flatMap((record) => record.amsIds));
  const writingIds = new Set(writingResearch.flatMap((entry) => entry.programIds));
  const researchedCount = directorySchools
    .flatMap((school) => school.programs)
    .filter(
      ({ program }) =>
        writingIds.has(program.id) ||
        admissionsIds.has(program.ams.amsId) ||
        ['deadline', 'grePolicy', 'greGeneral', 'greMath'].some(
          (key) => fieldEvidence(program, key).status === 'university',
        ),
    ).length;
  await expect(page.locator('#writing-count')).toContainText(
    `${researchedCount} matching listings`,
  );
  await expect(page.getByLabel('Saved Programs Only')).toHaveCount(0);
  await page.getByRole('searchbox', { name: 'Search Application Requirements' }).fill('Stanford');
  await expect(page.locator('#writing-results')).toContainText('1–2 paragraphs');
  await expect(page.locator('[data-writing-program="ams-2528"]')).toHaveCount(0);
  await page.getByLabel('Degree to Research').selectOption('Masters');
  await expect(page.locator('[data-writing-program="ams-529"]')).toContainText(
    'hardship exemption',
  );
  await expect(page.locator('[data-writing-program="ams-8485"]')).toHaveCount(0);
  await expect(page.locator('[data-writing-program="ams-6270"]')).toHaveCount(0);
  await signup(page, 'writing-demo@example.invalid', 'Fictional Writing Researcher');
  await page.getByRole('link', { name: 'Program Directory', exact: true }).click();
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Brown');
  await page.locator('[data-save="brown-math"]').click();
  await expect(page.locator('#toast')).toContainText('Program Saved');
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Baker College of Muskegon');
  await page.locator('[data-save="ams-33"]').click();
  await expect(page.locator('[data-save="ams-33"]')).toBeDisabled();
  await openProfilePage(page, 'Saved Programs');
  await expect(page.locator('#plan-ams-33')).toBeVisible();
  await expect(page.locator('#plan-ams-33 [data-writing]')).toHaveCount(0);
  await page.getByRole('button', { name: 'View Statements and Questions' }).click();
  const brown = page.locator('[data-writing-program="brown-math"]');
  await expect(brown.getByRole('heading', { name: 'Doctoral · Fall 2027' })).toBeVisible();
  await expect(brown.getByRole('heading', { name: 'Application Checklist' })).toBeVisible();
  await expect(
    brown.getByRole('listitem').filter({ hasText: 'three recommendation letters' }),
  ).toBeVisible();
  await expect(
    brown.getByRole('listitem').filter({ hasText: 'Mathematical Idea Video' }),
  ).toBeVisible();
  await expect(
    brown.getByRole('link', { name: 'Official Application Instructions' }),
  ).toBeVisible();
  await expect(brown).not.toContainText(/not verified|checked 2026/i);
  await expect(page.locator('[data-writing-program]')).toHaveCount(1);
  await page.getByRole('button', { name: 'Show All Programs' }).click();
  await page.getByLabel('Saved Programs Only').check();
  await expect(page.locator('[data-writing-program]')).toHaveCount(1);
  await page.reload();
  await page
    .getByRole('searchbox', { name: 'Search Application Requirements' })
    .fill('Baker College of Muskegon');
  await expect(page.locator('[data-writing-program]')).toHaveCount(0);
  await page.getByRole('link', { name: 'Program Directory', exact: true }).last().click();
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Baker College of Muskegon');
  await expect(page.locator('[data-details="ams-33"]')).toBeVisible();
});

test('application requirements includes a searchable funding section with sponsor links', async ({
  page,
}) => {
  await page.goto('/#requirements');
  await page.getByRole('searchbox', { name: 'Search Application Requirements' }).fill('Brown');
  const funding = page.getByRole('region', { name: 'Scholarships and Fellowships' });
  const heading = funding.getByRole('heading', {
    name: 'Scholarships and Fellowships',
    exact: true,
  });
  await page.getByRole('button', { name: 'Jump to Scholarships and Fellowships' }).click();
  await expect(heading).toBeFocused();
  await expect(heading).toBeInViewport();
  const search = funding.getByRole('searchbox', { name: 'Search Funding' });
  await search.fill('NSF');
  const results = funding.locator('#funding-results');
  await expect(results.getByRole('heading', { name: 'Who Can Apply' }).first()).toBeVisible();
  await expect(results.getByRole('heading', { name: 'What to Prepare' }).first()).toBeVisible();
  await expect(results.getByRole('link').first()).toHaveAttribute('href', /nsf26-526/);
  await expect(page.locator('#writing-results')).toContainText('Brown University');
  await search.fill('No such award');
  await expect(funding.getByRole('heading', { name: 'No Matching Funding' })).toBeVisible();
  await expect(page).toHaveURL(/#requirements$/);
});

test('account entry offers guest comparison even when online account access is unavailable', async ({
  page,
}) => {
  await page.route('**/public-config.json', (route) =>
    route.fulfill({ status: 503, body: 'Unavailable' }),
  );
  await page.goto('/account.html');
  await expect(page.getByRole('heading', { name: 'Create an Account' })).toBeVisible();
  await page.getByRole('link', { name: 'Continue Without an Account', exact: true }).click();
  await expect(page.locator('#account-status')).toContainText(
    'Online sign-in is temporarily unavailable',
  );
  await expect(page.locator('#results .card')).toHaveCount(24);
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Brown');
  await page.locator('[data-compare="brown-math"]').check();
  await page.locator('[data-compare="brown-applied"]').check();
  await page.getByRole('link', { name: /Compare Schools/ }).click();
  await expect(page.getByRole('table').locator('thead th')).toHaveCount(3);
  await expect(page).toHaveURL(/#compare$/);
  await expect(page.locator('#view')).not.toContainText('Create Free Account');
});

test('guests filter professional contacts, open sourced department details and compare contacts', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByText('More Filters', { exact: true }).click();
  await page.getByLabel('Contact Information').selectOption('department');
  await expect(page.locator('#results .card').first()).toBeVisible();
  await page.locator('[data-details]').first().click();
  const panel = page
    .getByRole('dialog')
    .getByRole('region', { name: 'Department Websites and Contacts' });
  await expect(panel.getByRole('heading', { name: 'Whom to Contact' })).toBeVisible();
  await expect(panel.locator('a[href^="mailto:"]').first()).toBeVisible();
  await expect(panel).toContainText('University Source');
  await expect(panel.getByRole('link', { name: 'Contact Source' }).first()).toHaveAttribute(
    'href',
    /^https?:\/\//,
  );
  await page.getByRole('button', { name: 'Close Details' }).click();
  await page.locator('[data-compare]').nth(0).check();
  await page.locator('[data-compare]').nth(1).check();
  await page.getByRole('link', { name: /Compare Schools/ }).click();
  await expect(
    page.getByRole('rowheader', { name: 'Department / Admissions Contacts', exact: true }),
  ).toBeVisible();
  await expect(page.locator('table a[href^="mailto:"]').first()).toBeVisible();
});

test('online sign-in can retry after a temporary account configuration failure', async ({
  page,
}) => {
  let configRequests = 0;
  await page.route('**/public-config.json', (route) => {
    configRequests++;
    return route.fulfill(
      configRequests === 1
        ? { status: 503, body: 'Temporarily unavailable' }
        : {
            json: {
              supabaseUrl: 'https://fictional.supabase.co',
              supabasePublishableKey: 'sb_publishable_test_fixture',
            },
          },
    );
  });
  await page.route('https://fictional.supabase.co/auth/v1/token*', (route) =>
    route.fulfill({
      status: 400,
      json: { code: 'invalid_credentials', msg: 'Invalid login credentials' },
    }),
  );
  await page.goto('/account.html?mode=signin');
  await page.getByLabel('Email Address').fill('beta-retry@example.invalid');
  await page.getByLabel('Password', { exact: true }).fill('Fictional-Retry-Password');
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await expect(page.locator('#account-message')).toContainText('Online accounts are unavailable');
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await expect(page.locator('#account-message')).toContainText('Invalid login credentials');
  expect(configRequests).toBe(2);
});

test('failed local profile saves preserve edits and can be retried', async ({ page }) => {
  await signup(page, 'beta-profile@example.invalid', 'Fictional Beta Profile');
  await openProfilePage(page, 'Edit Profile');
  await page.getByLabel('Your Name').fill('Fictional Profile Recovery');
  await page.getByLabel('College or University').fill('Example Beta College');
  await page.getByLabel('Mathematical Interests').fill('Geometry and mathematical statistics');
  await page.evaluate(() => {
    window.betaOriginalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key.startsWith('gradapp.student-planner.v1.'))
        throw new DOMException('Fictional storage quota failure', 'QuotaExceededError');
      return window.betaOriginalSetItem.call(this, key, value);
    };
  });
  await page.getByRole('button', { name: 'Save My Profile' }).click();
  await expect(page.locator('#save-state')).toContainText('Fictional storage quota failure');
  await expect(page.getByLabel('College or University')).toHaveValue('Example Beta College');
  await expect(page.getByRole('button', { name: 'Save My Profile' })).toBeEnabled();
  await page.evaluate(() => {
    Storage.prototype.setItem = window.betaOriginalSetItem;
  });
  await page.getByRole('button', { name: 'Save My Profile' }).click();
  await expect(page.locator('#save-state')).toHaveText('All Changes Saved');
  await page.reload();
  await expect(page.getByLabel('College or University')).toHaveValue('Example Beta College');
  await expect(page.getByLabel('Mathematical Interests')).toHaveValue(
    'Geometry and mathematical statistics',
  );
});

test('empty searches, three-school comparisons and removing saved programs work', async ({
  page,
}) => {
  await page.goto('/#directory');
  await page
    .getByRole('searchbox', { name: 'Search Programs' })
    .fill('No matching fictional program 123456');
  await expect(page.locator('#result-count')).toContainText(
    `0 of ${directorySchools.length} schools`,
  );
  await expect(page.locator('#results .card')).toHaveCount(0);
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Brown');
  await page.locator('[data-compare="brown-math"]').check();
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Cornell');
  await page.locator('[data-compare="cornell-math"]').check();
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('Harvard');
  await page.locator('[data-compare="ams-8646"]').check();
  await page.getByRole('link', { name: /Compare Schools/ }).click();
  await expect(page.getByRole('table').locator('thead th')).toHaveCount(4);
  await page.getByRole('button', { name: 'Remove from Comparison' }).first().click();
  await expect(page.getByRole('table').locator('thead th')).toHaveCount(3);
  await signup(page, 'beta-remove@example.invalid', 'Fictional Beta Remove');
  await page.getByRole('link', { name: 'Program Directory', exact: true }).click();
  await page.locator('[data-save="auburn"]').click();
  await openProfilePage(page, 'Saved Programs');
  await page.locator('[data-remove="auburn"]').click();
  await expect(page.locator('#toast')).toContainText('Program Removed');
  await page.reload();
  await expect(page.locator('[data-remove]')).toHaveCount(0);
  await openProfilePage(page, 'Deadlines');
  await expect(page.locator('#view')).toContainText('No Deadlines Yet');
});

test('why math is public, shows sourced evidence, filters paths and downloads chart data', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.route('**/public-config.json', (route) => route.fulfill({ status: 503, body: '{}' }));
  await page.goto('/#why-math');
  await expect(
    page.getByRole('heading', { name: 'What Can You Do with Mathematics?' }),
  ).toBeVisible();
  await expect(page.locator('.tabs a[href="#why-math"]')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.outcomes canvas')).toHaveCount(0);
  for (const selector of ['.salary-track .outcome-chart-bar', '.wage-track .outcome-chart-bar']) {
    const bar = page.locator(selector).first();
    await bar.evaluate((element) => {
      element.addEventListener(
        'animationstart',
        (event) => {
          element.dataset.startedAnimation = event.animationName;
        },
        { once: true },
      );
    });
    await bar.scrollIntoViewIfNeeded();
    await expect(bar).toHaveAttribute('data-started-animation', 'outcome-bar-fill');
    await expect(bar).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
  }
  const degreeTitle = page.locator('#outcome-degree .outcome-section-heading');
  await expect(degreeTitle).toHaveCSS('animation-name', 'none');
  await degreeTitle.evaluate((heading) => {
    heading.addEventListener(
      'animationstart',
      (event) => {
        heading.dataset.startedAnimation = event.animationName;
      },
      { once: true },
    );
  });
  await degreeTitle.scrollIntoViewIfNeeded();
  await expect(degreeTitle).toHaveAttribute('data-started-animation', 'outcome-text-lift');
  await page.getByRole('button', { name: 'Choosing a Degree' }).click();
  await expect(page.getByRole('button', { name: 'Choosing a Degree' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await page.getByRole('button', { name: 'Career Stories' }).click();
  await expect(page.getByRole('heading', { name: 'Mathematics at Work' })).toBeFocused();
  await expect(page.locator('.outcome-profile')).toHaveCount(3);
  for (const portrait of await page.locator('.outcome-profile img').all()) {
    await portrait.scrollIntoViewIfNeeded();
    await expect.poll(() => portrait.evaluate((img) => img.naturalWidth)).toBe(600);
  }
  await expect(page.locator('#outcome-paths .outcome-path')).toHaveCount(6);
  await page.getByRole('button', { name: 'Data and AI', exact: true }).click();
  await expect(page.locator('#outcome-paths .outcome-path')).toHaveCount(1);
  await expect(page.locator('#outcome-path-count')).toContainText('1 path');
  await expect(page.getByRole('button', { name: 'Data and AI', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('button', { name: 'All Paths', exact: true }).click();
  await expect(page.locator('#outcome-paths .outcome-path')).toHaveCount(6);
  await page.getByRole('button', { name: 'See the Outcome Data', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Career Outcomes' })).toBeFocused();
  await expect(page.locator('#outcome-salary')).toContainText('$150,000');
  await expect(page.locator('#outcome-evidence')).not.toContainText(
    'Computer and Information Sciences',
  );
  await expect(page.locator('#outcome-compare')).toHaveCount(0);
  await expect(page.locator('.outcome-manuscript-quote')).toContainText(
    'Career visibility also concerns knowing how a subject connects to work.',
  );
  await page.getByText('View Salary Data Table', { exact: true }).click();
  await expect(
    page.getByRole('table').filter({ hasText: '2024 Expected Basic Annual Salary' }),
  ).toBeVisible();
  const duration = page.locator('.outcome-duration');
  await expect(duration).toContainText(/5\.3\s*years from program start/);
  await expect(duration).toContainText('Applied Mathematics');
  await expect(duration.locator('a')).toHaveAttribute('href', /ncses\.nsf\.gov.*tab008-009\.pdf/);
  await expect(page.locator('#outcome-evidence')).not.toContainText('Plans at Graduation');
  await expect(page.locator('#outcome-access')).not.toContainText('Author-review');
  await expect(page.locator('#outcome-access')).not.toContainText('not reproduced');
  await expect(duration).toContainText('The survey counts people who earned a doctorate');
  await expect(page.locator('#outcome-access')).toContainText(
    '13 survey responses and five linked student interviews',
  );
  await expect(page.locator('.outcomes a[href*="overleaf"]')).toHaveCount(0);
  await expect(page.locator('#outcome-salary a').first()).toHaveAttribute(
    'href',
    /ncses\.nsf\.gov.*tab006-007\.pdf/,
  );
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Chart Data and Sources (CSV)' }).click();
  expect((await download).suggestedFilename()).toBe('Grad-Compass-Math-Outcomes-and-Sources.csv');
  await expect(page.locator('#outcome-download-status')).toContainText('downloaded');
  await page.getByRole('link', { name: 'Browse Graduate Programs' }).click();
  await expect(page.locator('#results .card')).toHaveCount(24);
});

test('why math charts and pathways fit a narrow screen without requiring an account', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#why-math');
  await expect(
    page.getByRole('heading', { name: 'What Can You Do with Mathematics?' }),
  ).toBeVisible();
  await expect(page.locator('.outcome-hero')).toHaveCSS('background-image', /joukowsky-grid\.webp/);
  await expect(page.getByText('Joukowsky Transform')).toBeVisible();
  expect((await page.request.get('/src/planner/why-math/joukowsky-grid.webp')).ok()).toBe(true);
  await page.getByRole('button', { name: 'Career Outcomes', exact: true }).click();
  await expect(page.locator('#outcome-salary')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Career Outcomes', exact: true })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await expect(page.locator('#outcome-evidence .outcome-section-heading')).toHaveCSS(
    'animation-name',
    'none',
  );
  await expect(page.locator('.salary-track .outcome-chart-bar').first()).toHaveCSS(
    'transform',
    'none',
  );
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(fits).toBe(true);
  await page.getByRole('button', { name: 'Guidance and Belonging', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Guidance and Belonging' })).toBeFocused();
  await expect(page.locator('#outcome-access')).toContainText('Planning Around Your Circumstances');
});

test('math resources subtabs expose official eligibility, closed cycles and composable filters', async ({
  page,
}) => {
  await page.goto('/#why-math');
  await page.getByRole('link', { name: 'Resources and Community', exact: true }).click();
  await expect(page).toHaveURL(/#math-resources$/);
  await expect(page.locator('.tabs a[href="#why-math"]')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.math-subtabs a[href="#math-resources"]')).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(page.locator('.math-resource-card')).toHaveCount(9);
  await expect(page.locator('[data-resource="edge"]')).toContainText('February 12, 2027');
  await expect(page.locator('[data-resource="edge"]')).toContainText('Funding Pending');
  await expect(page.locator('[data-resource="edge"] a').first()).toHaveAttribute(
    'href',
    'https://www.mathprograms.org/db/programs/1956',
  );
  await expect(page.locator('[data-resource="ncuwm"]')).toContainText('Registration Closed');
  await expect(page.locator('[data-resource="grow"]')).toContainText('Past Edition');
  await page.getByRole('button', { name: 'Women and Gender Minorities', exact: true }).click();
  await page.getByRole('button', { name: 'Conferences', exact: true }).click();
  await expect(page.locator('.math-resource-card')).toHaveCount(3);
  await page.getByLabel('Search Math Resources').fill('AWM');
  await expect(page.locator('.math-resource-card')).toHaveCount(1);
  await expect(page.locator('.math-resource-card')).toContainText('May 21–23, 2027');
  await page.getByLabel('Search Math Resources').fill('no-matching-resource');
  await expect(page.getByRole('heading', { name: 'No Matching Resources' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear Filters', exact: true }).click();
  await expect(page.locator('.math-resource-card')).toHaveCount(9);
  await page.getByRole('button', { name: 'First-Generation and Access', exact: true }).click();
  await expect(page.locator('[data-resource="math-alliance"]')).toBeVisible();
  await page.getByRole('link', { name: 'Careers and Outcomes', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'What Can You Do with Mathematics?' }),
  ).toBeVisible();
  await page.goBack();
  await expect(page.locator('[data-resource="math-alliance"]')).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('private navigation is absent for guests and works by hover or keyboard after sign-in', async ({
  page,
}) => {
  const privateNavigation = page.locator('#profile-toggle, a[href="#saved"], a[href="#deadlines"]');
  await page.goto('/');
  await expect(page.locator('#results .card').first()).toBeVisible();
  await expect(privateNavigation).toHaveCount(0);
  for (const route of ['saved', 'deadlines']) {
    await page.goto(`/#${route}`);
    await expect(page.getByRole('heading', { name: 'Sign In to See Your Plan' })).toBeVisible();
    await expect(privateNavigation).toHaveCount(0);
  }
  await signup(page, 'navigation@example.invalid', 'Fictional Planner');
  const trigger = page.getByRole('button', { name: 'My Profile', exact: true });
  const saved = page.getByRole('link', { name: 'Saved Programs', exact: true });
  const deadlines = page.getByRole('link', { name: 'Deadlines', exact: true });
  await expect(saved).toBeHidden();
  await trigger.hover();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await deadlines.hover();
  await expect(saved).toBeVisible();
  await page.getByRole('heading', { name: 'Your Saved Programs' }).hover();
  await expect(saved).toBeHidden();

  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('link', { name: 'Edit Profile' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(saved).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(deadlines).toBeHidden();
  await openProfilePage(page, 'Deadlines');
  await expect(page).toHaveURL(/#deadlines$/);
  await page.getByRole('button', { name: 'Sign Out', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Sign In', exact: true })).toBeVisible();
  await expect(privateNavigation).toHaveCount(0);
});

test('the retired About page and links are absent from the planner and account pages', async ({
  page,
}) => {
  await page.goto('/#about');
  await expect(page.getByRole('searchbox', { name: 'Search Programs' })).toBeVisible();
  await expect(page.locator('a[href$="#about"]')).toHaveCount(0);
  await page.getByRole('link', { name: 'Sign In', exact: true }).click();
  await expect(page.getByLabel('Account Action')).toBeVisible();
  await expect(page.locator('a[href$="#about"]')).toHaveCount(0);
});

test('touch users can open and dismiss the profile dropdown', async ({ browser }) => {
  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 320, height: 780 },
  });
  try {
    await context.route('**/*', (route) =>
      new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort(),
    );
    const page = await context.newPage();
    await signup(page, 'touch-navigation@example.invalid', 'Fictional Touch Planner');
    const trigger = page.getByRole('button', { name: 'My Profile', exact: true });
    const deadlines = page.getByRole('link', { name: 'Deadlines', exact: true });
    await trigger.tap();
    await expect(deadlines).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await trigger.tap();
    await expect(deadlines).toBeHidden();
    await trigger.tap();
    await deadlines.tap();
    await expect(page).toHaveURL(/#deadlines$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  } finally {
    await context.close();
  }
});

test('visitors can find sourced deadlines and GRE rules on the same card and compare degree tracks', async ({
  page,
}) => {
  await page.goto('/#directory');
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('University of Washington');
  await page.locator('.directory-extra-filters summary').click();
  await page.locator('#admissions').selectOption('gre');
  const stats = page.locator('[data-program="ams-8655"] .admissions-summary');
  await expect(stats).toContainText('Dec 30, 2026');
  await expect(stats).toContainText('Apr 15, 2027');
  await expect(stats).toContainText('GRE General Not considered');
  await expect(stats).toContainText('GRE Math Subject Optional');
  await expect(stats.getByRole('link', { name: 'University Instructions' })).toHaveAttribute(
    'href',
    'https://stat.uw.edu/academics/graduate/applying',
  );
  await page.locator('#admissions').selectOption('calendar');
  await page.locator('#degree').selectOption('Masters');
  await expect(stats).toHaveCount(0);
  await page.locator('#admissions').selectOption('deadline');
  await expect(stats).toHaveCount(1);
  await page.getByRole('searchbox', { name: 'Search Programs' }).fill('University of Kansas');
  const math = page.locator('[data-program="ams-1099"] .admissions-summary');
  await expect(math).toContainText('Oct 7 spring');
  await expect(math).toContainText('Year not specified');
  await expect(math).not.toContainText('Mathematics PhD');
  await page.locator('#degree').selectOption('Doctoral');
  await expect(math).toContainText('Mathematics PhD');
  await expect(math).not.toContainText('Oct 7 spring');
});
