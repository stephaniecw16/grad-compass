// Program-level reports only. Offers (admits) are distinct from registrations.
const ubc = 'https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/';
const ucla = 'https://grad.ucla.edu/requirements/?app=statistics&major=';
const cornell =
  'https://gradschool.cornell.edu/about/program-metrics-assessments-and-outcomes/doctoral-program-statistics/';
const yale = 'https://gsas.yale.edu/admissions/yale-gsas-facts-figures';
const duke = 'https://gradschool.duke.edu/about/statistics/statistical-science-';
const ucsd = 'https://grad.ucsd.edu/about/grad-data/admissions.html';
const chicago = 'https://provost.uchicago.edu/initiatives/phd-program-data';

function counts(degree, cohort, applied, admitted, source) {
  return { degree, cohort, applied, admitted, percent: (admitted / applied) * 100, source };
}

function reported(degree, cohort, percent, source) {
  return { degree, cohort, percent, source };
}

export const acceptanceRatesCheckedOn = '2026-12-13';
export const acceptanceRatesByAmsId = {
  51: [
    counts('Doctoral', '2025', 53, 16, ubc + 'phd-statistics'),
    counts('Masters', '2025', 166, 27, ubc + 'master-of-science-statistics'),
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
  653: [counts('Doctoral', '2025', 216, 24, yale)],
  655: [counts('Doctoral', '2025', 531, 21, yale)],
  933: [counts('Doctoral', '2024–25', 277, 21, cornell)],
  976: [
    counts('Doctoral', '2025', 156, 35, ubc + 'phd-mathematics'),
    counts('Masters', '2025', 173, 39, ubc + 'master-of-science-mathematics'),
  ],
  2558: [counts('Doctoral', '2024–25', 295, 32, cornell)],
  2685: [reported('Combined', 'Fall 2019–Fall 2023', 10, ucla + '0891')],
  6449: [
    counts('Doctoral', 'Fall 2025', 129, 9, ucsd),
    counts('Masters', 'Fall 2025', 246, 146, ucsd),
  ],
  8494: [
    counts('Doctoral', 'Fall 2025', 443, 117, ucsd),
    counts('Masters', 'Fall 2025', 193, 56, ucsd),
  ],
  8504: [counts('Doctoral', '2025–26', 678, 45, chicago)],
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
