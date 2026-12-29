/**
 * Public career evidence, reviewed December 3, 2026.
 * Keep populations separate: new research doctorates (SED), degree holders
 * (Census/BLS), and workers in an occupation (BLS) are not interchangeable.
 * No wages here are estimates of the causal return to a mathematics degree.
 */
export const outcomeSources = {
  salary: {
    label: 'NCSES · SED 2024, Table 6-7',
    url: 'https://ncses.nsf.gov/pubs/nsf25349/assets/data-tables/tables/nsf25349-tab006-007.pdf',
    scope:
      'Expected basic annual salary among new U.S. research doctorates reporting salary and definite U.S. non-postdoc employment commitments; includes returning to prior employment.',
  },
  postdoc: {
    label: 'NCSES · SED 2024, Table 6-6',
    url: 'https://ncses.nsf.gov/pubs/nsf25349/assets/data-tables/tables/nsf25349-tab006-006.pdf',
    scope:
      'Expected basic annual salary among new U.S. research doctorates reporting salary and definite U.S. postdoctoral commitments.',
  },
  duration: {
    label: 'NCSES · SED 2024, Table 8-9',
    url: 'https://ncses.nsf.gov/pubs/nsf25349/assets/data-tables/tables/nsf25349-tab008-009.pdf',
    scope:
      'Median years from doctoral entry among 2024 U.S. research doctorate recipients. NCSES uses master’s entry when the master’s was a prerequisite or was at the same institution in the same field.',
  },
  degree: {
    label: 'BLS · Field of Degree: Mathematics, 2024',
    url: 'https://www.bls.gov/ooh/field-of-degree/mathematics/mathematics-field-of-degree.htm',
    scope:
      'Employed mathematics degree holders, including people with advanced degrees; Census data summarized by BLS. Not a sample of new math graduate-school alumni.',
  },
  data: {
    label: 'BLS · Data Scientists',
    url: 'https://www.bls.gov/ooh/math/data-scientists.htm',
    scope:
      'U.S. occupation-wide May 2025 median annual wage, across career stages and educational backgrounds.',
  },
  operations: {
    label: 'BLS · Operations Research Analysts',
    url: 'https://www.bls.gov/ooh/math/operations-research-analysts.htm',
    scope:
      'U.S. occupation-wide May 2025 median annual wage, across career stages and educational backgrounds.',
  },
  statistics: {
    label: 'BLS · Mathematicians and Statisticians',
    url: 'https://www.bls.gov/ooh/math/mathematicians-and-statisticians.htm',
    scope:
      'U.S. May 2025 occupation-wide wages. The statistician wage is separate from the combined mathematician/statistician category.',
  },
  actuarial: {
    label: 'BLS · Actuaries',
    url: 'https://www.bls.gov/ooh/math/actuaries.htm',
    scope:
      'U.S. occupation-wide May 2025 median annual wage; actuarial certification requires exams, not just a degree.',
  },
  software: {
    label: 'BLS · Software Developers',
    url: 'https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm',
    scope:
      'U.S. May 2025 median annual wage for software developers specifically, not the combined developers/QA/testers group.',
  },
  siam: {
    label: 'SIAM · Career Guide and Professional Profiles',
    url: 'https://www.siam.org/programs-initiatives/professional-development/career-resources/careers-in-applied-mathematics/careers-brochure/',
    scope:
      'Illustrative professional profiles, not representative placement rates or promises of an employer hiring.',
  },
  belonging: {
    label: 'Totonchi et al. · Mathematics Belonging Study (2023)',
    url: 'https://www.sciencedirect.com/science/article/abs/pii/S1041608023001097',
    scope:
      'Publisher abstract: associations among belonging uncertainty, motivation and mathematics achievement in university students. Undergraduate evidence, not a graduate career-outcome study.',
  },
  navigation: {
    label: 'Collier and Morgan · Faculty Expectations (2008)',
    url: 'https://eric.ed.gov/?id=EJ787423',
    scope:
      'Research abstract on differences in how students and faculty understand expectations; qualitative college evidence, not a national prevalence estimate.',
  },
  computing: {
    label: 'Holmegaard et al. · Computing Pathways (2024 Online / 2025 Issue)',
    url: 'https://researchprofiles.ku.dk/da/publications/feeling-the-weight-of-the-water-a-longitudinal-study-of-how-capit/',
    scope:
      'Author-university record and abstract: 94 longitudinal interviews with nine young people and their parents. Does not estimate a U.S. first-generation mathematics-versus-CS preference gap.',
  },
  alliance: {
    label: 'Math Alliance · Mentoring and Graduate Pathways',
    url: 'https://www.math.wisc.edu/math-alliance/',
    scope:
      'University description of Math Alliance mentoring and graduate-school exploration. Verify current nomination routes and eligibility with the organization.',
  },
  sacnas: {
    label: 'SACNAS · SACRED Mentoring',
    url: 'https://www.sacnas.org/mentoring',
    scope:
      'STEM mentoring program; student membership and current program eligibility apply. Listing is not an endorsement or guaranteed placement.',
  },
};

// All three position types share a 2024 mathematics/statistics cohort.
export const phdSalary = [
  { sector: 'Industry or Business', math: 150000, source: 'salary' },
  { sector: 'Academia · Non-Postdoc', math: 68000, source: 'salary' },
  { sector: 'Postdoctoral Study', math: 70000, source: 'postdoc' },
];
export const doctorateDuration = {
  median: 5.3,
  fields: [
    { field: 'Mathematics', years: 5.8 },
    { field: 'Applied Mathematics', years: 5.1 },
    { field: 'Statistics', years: 5.0 },
  ],
};
export const occupationWages = [
  { occupation: 'Operations Research Analysts', median: 88940, source: 'operations' },
  { occupation: 'Statisticians', median: 105650, source: 'statistics' },
  { occupation: 'Data Scientists', median: 120230, source: 'data' },
  { occupation: 'Actuaries', median: 130000, source: 'actuarial' },
  { occupation: 'Software Developers', median: 135980, source: 'software' },
];

// These are guidance examples, not measured probabilities of entering a career.
export const careerPaths = [
  {
    id: 'data',
    area: 'Data and AI',
    title: 'Data Science and Machine Learning',
    work: 'Data science, statistical modeling and machine learning connect linear algebra, probability and optimization to decisions.',
    roles: 'Data scientist · Statistical modeler · Machine learning researcher',
    preparation:
      'Add Python or R, SQL, careful model evaluation and a project using real data. Research-heavy positions may need a research degree.',
    degree:
      'A bachelor’s degree is a common entry point. Some employers prefer or require an advanced degree.',
    next: 'Reproduce an analysis and explain its assumptions, uncertainty and limitations.',
    sources: ['data'],
  },
  {
    id: 'health',
    area: 'Health and Society',
    title: 'Statistics and Public Health',
    work: 'Statistical methods help researchers design studies and interpret evidence in health, science and public policy.',
    roles: 'Statistician · Biostatistics researcher · Survey methodologist',
    preparation:
      'Build inference, study-design and communication skills, plus R or Python and knowledge of the application area.',
    degree:
      'Mathematician/statistician roles typically call for a master’s; some accept a bachelor’s. Check specialized biostatistics requirements.',
    next: 'Explore a public-health dataset with a statistician or faculty mentor.',
    sources: ['statistics'],
  },
  {
    id: 'optimization',
    area: 'Decisions and Systems',
    title: 'Operations Research and Optimization',
    work: 'Operations research uses quantitative models to improve decisions about resources, schedules and logistics.',
    roles: 'Operations research analyst · Optimization analyst · Decision scientist',
    preparation:
      'Combine optimization, probability and programming with an understanding of the system you are modeling.',
    degree:
      'A bachelor’s degree is a common entry point. Some employers prefer or require a master’s degree.',
    next: 'Build a small scheduling model and compare its choices with a simple baseline.',
    sources: ['operations'],
  },
  {
    id: 'risk',
    area: 'Risk and Finance',
    title: 'Actuarial Science and Risk',
    work: 'Actuarial work combines probability, statistics and financial reasoning to study uncertainty and its costs.',
    roles: 'Actuarial analyst · Actuary · Risk analyst',
    preparation:
      'Add economics, finance and programming. Actuarial certification involves a sequence of professional exams.',
    degree:
      'A bachelor’s degree is typical for entry. Actuarial certification requires professional exams.',
    next: 'Read an actuarial exam syllabus and ask employers about paid study time.',
    sources: ['actuarial'],
  },
  {
    id: 'computing',
    area: 'Computing',
    title: 'Software and Scientific Computing',
    work: 'Mathematics can connect to software development when paired with strong programming and software-building experience.',
    roles: 'Software developer · Scientific software engineer · Algorithm developer',
    preparation:
      'Practice data structures, algorithms, version control, testing and building usable software.',
    degree:
      'Bachelor’s entry is typical; BLS explicitly lists mathematics among related degree fields. Some employers prefer a master’s.',
    next: 'Build and document a useful tool that another person can run.',
    sources: ['software'],
  },
  {
    id: 'research',
    area: 'Research and Teaching',
    title: 'Mathematical Research and Teaching',
    work: 'Mathematical research and teaching can take place in universities, laboratories and interdisciplinary teams.',
    roles: 'Research mathematician · Lecturer · Computational scientist',
    preparation:
      'Develop proof writing, independent research and communication. For applied work, add computation and domain knowledge.',
    degree:
      'A PhD is a research route. Academic paths may include temporary postdocs; a permanent faculty position is not guaranteed.',
    next: 'Try a reading course or research project, and ask graduates about their actual work.',
    sources: ['statistics', 'siam'],
  },
];

/** Portable chart evidence only: never include account data or private manuscript links. */
export function outcomesCsv() {
  const rows = [['Dataset', 'Population', 'Year', 'Category', 'Value', 'Unit', 'Source']];
  for (const row of phdSalary)
    rows.push([
      'SED salary',
      'New U.S. research doctorates with definite U.S. plans and reported salary',
      2024,
      `Mathematics and statistics: ${row.sector}`,
      row.math,
      'USD per year, median expected basic salary',
      outcomeSources[row.source].url,
    ]);
  const durationRows = [
    { field: 'Mathematics and Statistics (Overall)', years: doctorateDuration.median },
    ...doctorateDuration.fields,
  ];
  for (const row of durationRows)
    rows.push([
      'SED time to doctorate',
      '2024 U.S. research doctorate recipients with reported duration',
      2024,
      row.field,
      row.years.toFixed(1),
      'Median years from doctoral program start (master’s entry in some cases)',
      outcomeSources.duration.url,
    ]);
  for (const row of occupationWages)
    rows.push([
      'BLS occupation wages',
      'U.S. workers in the occupation, across career stages',
      2025,
      row.occupation,
      row.median,
      'USD per year, May median wage',
      outcomeSources[row.source].url,
    ]);
  return (
    rows
      .map((row) => row.map((cell) => '"' + String(cell).replaceAll('"', '""') + '"').join(','))
      .join('\r\n') + '\r\n'
  );
}

// Exact narrative quotation from the owner-provided manuscript, read December 3, 2026.
export const manuscriptQuote = {
  text: 'Career visibility also concerns knowing how a subject connects to work.',
  authors: 'Stephanie Wang, Anuraag Kumar and Robin Frye',
  title: 'Making Mathematics a Viable and Visible Choice',
};
