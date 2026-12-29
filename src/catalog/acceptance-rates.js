// Program-level reports only. Offers (admits) are distinct from registrations.
const ubc = 'https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/';
const ucla = 'https://grad.ucla.edu/requirements/?app=statistics&major=';
const cornell =
  'https://gradschool.cornell.edu/about/program-metrics-assessments-and-outcomes/doctoral-program-statistics/';
const yale = 'https://gsas.yale.edu/admissions/yale-gsas-facts-figures';
const duke = 'https://gradschool.duke.edu/about/statistics/statistical-science-';
const ucsd = 'https://grad.ucsd.edu/about/grad-data/admissions.html';
const chicago = 'https://provost.uchicago.edu/initiatives/phd-program-data';
const stanford = 'https://irds.stanford.edu/data-findings/doctoral-admissions';
const wisconsin = 'https://grad.wisc.edu/data/';
const ucsb = 'https://www.graddiv.ucsb.edu/ucsb-graduate-statistics';
const firstReviewedOn = '2026-12-13';
const secondReviewedOn = '2026-12-14';

function counts(degree, cohort, applied, admitted, source, checkedOn = firstReviewedOn) {
  return {
    degree,
    cohort,
    applied,
    admitted,
    percent: (admitted / applied) * 100,
    source,
    checkedOn,
  };
}

function reported(degree, cohort, percent, source, checkedOn = firstReviewedOn) {
  return { degree, cohort, percent, source, checkedOn };
}

export const acceptanceRatesByAmsId = {
  51: [
    counts('Doctoral', '2025', 53, 16, ubc + 'phd-statistics'),
    counts('Masters', '2025', 166, 27, ubc + 'master-of-science-statistics'),
  ],
  81: [
    counts('Doctoral', '2026', 282, 29, ucsb, secondReviewedOn),
    counts('Masters', '2026', 36, 1, ucsb, secondReviewedOn),
  ],
  96: [reported('Doctoral', 'Fall 2019–Fall 2023', 12, ucla + '0540')],
  100: [reported('Combined', 'Fall 2019–Fall 2023', 33, ucla + '0132')],
  101: [reported('Combined', 'Fall 2019–Fall 2023', 20, ucla + '0121')],
  126: [counts('Doctoral', '2025–26', 321, 27, chicago)],
  152: [counts('Doctoral', '2023–24', 472, 16, cornell)],
  154: [counts('Doctoral', '2024–25', 158, 28, cornell)],
  155: [counts('Doctoral', '2024–25', 351, 40, cornell)],
  174: [
    counts('Doctoral', '2025–26', 281, 35, duke + 'phd-admissions-and-enrollment-statistics/'),
    counts('Masters', '2025–26', 515, 245, duke + 'master-s-admissions-and-enrollment-statistics/'),
  ],
  529: [counts('Doctoral', '2025–26', 293, 25, stanford, secondReviewedOn)],
  645: [
    {
      ...counts('Masters', '2025–26', 53, 6, wisconsin, secondReviewedOn),
      program: 'Biomedical Data Science',
    },
  ],
  648: [
    counts('Doctoral', '2025–26', 507, 24, wisconsin, secondReviewedOn),
    counts('Masters', '2025–26', 277, 58, wisconsin, secondReviewedOn),
  ],
  653: [counts('Doctoral', '2025', 216, 24, yale)],
  655: [counts('Doctoral', '2025', 531, 21, yale)],
  933: [counts('Doctoral', '2024–25', 277, 21, cornell)],
  976: [
    counts('Doctoral', '2025', 156, 35, ubc + 'phd-mathematics'),
    counts('Masters', '2025', 173, 39, ubc + 'master-of-science-mathematics'),
  ],
  2558: [counts('Doctoral', '2024–25', 295, 32, cornell)],
  2685: [reported('Combined', 'Fall 2019–Fall 2023', 10, ucla + '0891')],
  6270: [counts('Doctoral', '2025–26', 378, 26, stanford, secondReviewedOn)],
  6449: [
    counts('Doctoral', 'Fall 2025', 129, 9, ucsd),
    counts('Masters', 'Fall 2025', 246, 146, ucsd),
  ],
  8485: [counts('Doctoral', '2025–26', 172, 13, stanford, secondReviewedOn)],
  8494: [
    counts('Doctoral', 'Fall 2025', 443, 117, ucsd),
    counts('Masters', 'Fall 2025', 193, 56, ucsd),
  ],
  8504: [counts('Doctoral', '2025–26', 678, 45, chicago)],
  8524: [
    counts('Doctoral', '2026', 273, 13, ucsb, secondReviewedOn),
    counts('Masters', '2026', 94, 7, ucsb, secondReviewedOn),
  ],
  8565: [
    counts('Doctoral', '2025–26', 833, 80, wisconsin, secondReviewedOn),
    {
      ...counts('Masters', '2025–26', 111, 82, wisconsin, secondReviewedOn),
      program: 'Foundations of Advanced Studies',
    },
  ],
};

export function acceptanceRatesFor(program, degree = '') {
  return (acceptanceRatesByAmsId[program.ams.amsId] || []).filter(
    (rate) => !degree || rate.degree === degree,
  );
}

export function formatAcceptanceRate({ percent }) {
  return percent.toLocaleString('en-US', { maximumFractionDigits: 1 }) + '%';
}

export function acceptanceRateLabel({ degree, cohort, program }) {
  const label = { Doctoral: 'PhD', Masters: 'Master’s', Combined: 'Program-wide' }[degree];
  return [program, label || degree, cohort].filter(Boolean).join(' · ');
}

export function compareAcceptanceRates(a, b, descending) {
  if (a == null) return b == null ? 0 : 1;
  if (b == null) return -1;
  return descending ? b - a : a - b;
}
