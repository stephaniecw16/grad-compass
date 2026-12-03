/** Mathematics-specific opportunities. Audience tags aid discovery, not eligibility decisions. */
export const mathResourceCheckedOn = '2026-12-03';
export const resourceAudiences = [
  'First-Generation and Access',
  'Women and Gender Minorities',
  'Underrepresented Racial and Ethnic Groups',
];
export const mathResources = [
  {
    id: 'edge',
    name: 'EDGE Summer Program',
    organization: 'The EDGE Foundation',
    type: 'Summer Programs',
    audiences: [resourceAudiences[1], resourceAudiences[2]],
    stage: 'Entering or First-Year PhD',
    location: 'University of Minnesota Twin Cities · U.S.',
    description:
      'Four weeks of graduate mathematics preparation, collaborative problem solving and mentoring.',
    eligibility:
      'The 2027 call welcomes women and gender-nonconforming applicants entering a U.S. mathematical-sciences PhD in Fall 2027 or completing their first year. Final acceptance requires Fall 2027 PhD enrollment.',
    prepare:
      'MathPrograms cover sheet, two-page CV, transcripts (unofficial accepted) and two reference letters.',
    support:
      'The call provides travel, room, board and a stipend. The 2027 program is pending funding.',
    timing:
      'June 13–July 10, 2027 · Application deadline: February 12, 2027; confirm the portal time zone.',
    status: '2027 Program · Funding Pending',
    deadline: '2027-02-12',
    end: '2027-07-10',
    sources: [
      ['2027 Call and Application', 'https://www.mathprograms.org/db/programs/1956'],
      ['EDGE Program FAQ', 'https://www.edgeforwomen.org/summer-session/summer-program-faq/'],
    ],
  },
  {
    id: 'ncuwm',
    name: 'Nebraska Conference for Undergraduate Wisdom in Mathematics',
    organization: 'University of Nebraska–Lincoln',
    type: 'Conferences',
    audiences: [resourceAudiences[0], resourceAudiences[1]],
    stage: 'Undergraduate',
    location: 'Lincoln, Nebraska · U.S.',
    description:
      'Mentoring, undergraduate research and graduate-school exploration. Formerly the Nebraska Conference for Undergraduate Women in Mathematics (NCUWM).',
    eligibility:
      'Open to undergraduates of all genders, age 19 or older, with sophomore standing or higher, and faculty advisers. Presenter selection and institutional limits apply.',
    prepare:
      'For a future edition, review presenter/attendee registration, abstract requirements and institutional coordination.',
    support:
      'The published 2027 student registration fee is $60. Check travel and lodging arrangements with the organizers and your department.',
    timing: 'January 29–31, 2027 · Registration is already closed.',
    status: 'Registration Closed',
    deadline: '',
    end: '2027-01-31',
    sources: [['Official Conference and Policies', 'https://math.unl.edu/ncuwm/']],
  },
  {
    id: 'grow',
    name: 'GROW · Graduate Research Opportunities',
    organization: 'Columbia Mathematics and Statistics · 2026 Host',
    type: 'Conferences',
    audiences: [resourceAudiences[0], resourceAudiences[1]],
    stage: 'Undergraduate',
    location: 'New York, New York · U.S. (2026 Edition)',
    description:
      'An annual conference for undergraduates exploring graduate study in the mathematical sciences, historically known as Graduate Research Opportunities for Women.',
    eligibility:
      'The 2026 Columbia edition welcomed all undergraduates at U.S. colleges and universities, including international students and students of all genders.',
    prepare:
      'Watch for the next host’s application and funding rules; eligibility can differ between editions.',
    support:
      'Check the next edition’s travel support. Do not assume support or eligibility carries over from 2026.',
    timing:
      'October 16–18, 2026 edition finished. The next edition’s dates and application are not verified here.',
    status: 'Past Edition · Check Next Cycle',
    deadline: '',
    end: '2026-10-18',
    sources: [['Official Host and Participation Rules', 'https://grow.math.columbia.edu/']],
  },
  {
    id: 'awm-symposium',
    name: 'AWM Research Symposium',
    organization: 'Association for Women in Mathematics',
    type: 'Conferences',
    audiences: [resourceAudiences[1]],
    stage: 'Undergraduate, Graduate and Early Career',
    location: 'North Carolina State University · Raleigh, U.S.',
    description:
      'Research talks, panels, posters and networking across pure and applied mathematics and mathematics education.',
    eligibility:
      'The 2027 poster call welcomes undergraduates who will be juniors/seniors in Fall 2027, graduate students and mathematicians within roughly three years of a PhD. All genders may apply.',
    prepare:
      'Review the poster call and submission instructions; poster submission is separate from conference registration.',
    support:
      'Check registration charges and travel-support availability with AWM; funding is not guaranteed by this listing.',
    timing: 'May 21–23, 2027 · Poster submission deadline: February 15, 2027.',
    status: '2027 Symposium',
    deadline: '2027-02-15',
    end: '2027-05-23',
    sources: [
      [
        'Official Symposium and Poster Call',
        'https://awm-math.org/meetings/awm-research-symposium/',
      ],
      [
        'Host Department',
        'https://math.sciences.ncsu.edu/2026/10/29/department-of-mathematics-to-host-2027-awm-research-symposium/',
      ],
    ],
  },
  {
    id: 'awm-mentoring',
    name: 'AWM Mentor Network',
    organization: 'Association for Women in Mathematics',
    type: 'Mentoring and Community',
    audiences: [resourceAudiences[1]],
    stage: 'Undergraduate, Graduate and Early Career',
    location: 'Online / Mentor Matching',
    description:
      'Connect with a mathematics mentor about academic or industry careers, education and navigating professional life.',
    eligibility:
      'The network supports girls, women and gender-nonconforming learners, including undergraduates and graduate students; mentors are of all genders.',
    prepare:
      'Use the AWM Conversation Exchange/Turazo signup linked by AWM and describe your mentoring interests.',
    support:
      'A mentoring connection is not a scholarship or admission offer. Review current participation terms on AWM’s platform.',
    timing: 'Visit the current mentoring platform for signup and matching availability.',
    status: 'Ongoing Resource',
    deadline: '',
    end: '',
    sources: [['Official Mentor Network', 'https://awm-math.org/programs/mentor-network/']],
  },
  {
    id: 'awm-chapters',
    name: 'AWM Student Chapters',
    organization: 'Association for Women in Mathematics',
    type: 'Mentoring and Community',
    audiences: [resourceAudiences[0], resourceAudiences[1], resourceAudiences[2]],
    stage: 'Undergraduate and Graduate',
    location: 'Campus Chapters · International',
    description:
      'Find a local mathematics community through talks, peer connections, workshops and student-led events.',
    eligibility:
      'Chapter membership is open to all, regardless of gender identity or expression and other protected characteristics. Local activities and contacts vary.',
    prepare:
      'Find a current chapter and contact its student officers or faculty adviser. If none exists, ask your department about starting one.',
    support:
      'Departmental chapter fees and individual participation costs differ. Check with the local chapter rather than assuming every event is free.',
    timing: 'Campus schedules vary; consult the current chapter directory.',
    status: 'Ongoing Resource',
    deadline: '',
    end: '',
    sources: [
      ['Student Chapters and Membership', 'https://awm-math.org/programs/student-chapters-info/'],
      [
        'Current Chapter Directory',
        'https://awm-math.org/programs/student-chapters-info/current-student-chapters-list/',
      ],
    ],
  },
  {
    id: 'math-alliance',
    name: 'Math Alliance · Mentoring and F-GAP',
    organization: 'Math Alliance at the AMS',
    type: 'Mentoring and Community',
    audiences: [resourceAudiences[0], resourceAudiences[2]],
    stage: 'Undergraduate and Master’s Students',
    location: 'U.S. Mathematical Sciences Network',
    description:
      'A mentoring network widening access to advanced mathematical sciences. F-GAP provides additional graduate-application guidance to eligible seniors and master’s students.',
    eligibility:
      'Current Scholar and F-GAP criteria and mentor-nomination procedures apply. First-generation status alone does not establish eligibility.',
    prepare:
      'Ask a Math Alliance mentor or your mathematics adviser about the appropriate nomination route and current admissions cycle.',
    support:
      'Mentoring and application guidance; check current opportunities and any financial support directly with Math Alliance.',
    timing: 'Verify the current nomination cycle; no new deadline is inferred from earlier years.',
    status: 'Check Current Cycle',
    deadline: '',
    end: '',
    sources: [
      ['University Overview and Getting Started', 'https://www.math.wisc.edu/math-alliance/'],
      [
        'Math Alliance at the AMS',
        'https://www.ams.org/learning-careers/students/math-alliance/ma-about',
      ],
    ],
  },
  {
    id: 'field-of-dreams',
    name: 'Math Alliance · Field of Dreams Conference',
    organization: 'Math Alliance at the AMS',
    type: 'Conferences',
    audiences: [resourceAudiences[0], resourceAudiences[2]],
    stage: 'Prospective Graduate Students',
    location: 'U.S. · Host Varies',
    description:
      'Meet mentors and explore graduate programs and professional opportunities in the mathematical and statistical sciences.',
    eligibility:
      'Scholar participation and current conference procedures apply. Ask your Math Alliance mentor about access and nomination.',
    prepare:
      'Discuss your graduate interests with a mentor and check the current conference announcement.',
    support:
      'Confirm any registration/travel support with the current organizers before making plans.',
    timing: 'Annual conference; next dates and application deadline not verified here.',
    status: 'Check Current Cycle',
    deadline: '',
    end: '',
    sources: [
      ['University Description of Field of Dreams', 'https://www.math.wisc.edu/math-alliance/'],
      [
        'Math Alliance at the AMS',
        'https://www.ams.org/learning-careers/students/math-alliance/ma-about',
      ],
    ],
  },
  {
    id: 'nam-mathfest',
    name: 'NAM Undergraduate MATHFest',
    organization: 'National Association of Mathematicians',
    type: 'Conferences',
    audiences: [resourceAudiences[2]],
    stage: 'Undergraduate / Student Researchers',
    location: 'U.S. · Host Varies',
    description:
      'A mathematics meeting within NAM’s work advancing participation and recognizing African American mathematicians.',
    eligibility:
      'Review the current student presentation, registration and travel-application rules. NAM’s conference is distinct from MAA MathFest.',
    prepare:
      'For a future edition, look for registration, abstract submission and any separate travel-support application.',
    support: 'Fees and travel grants depend on the edition; no future award or amount is assumed.',
    timing:
      'The September 25–27, 2026 edition at Winston-Salem State University has finished. Next dates not verified.',
    status: 'Past Edition · Check Next Cycle',
    deadline: '',
    end: '2026-09-27',
    sources: [
      ['Official NAM MATHFest', 'https://www.nam-math.org/NAM-mathfest'],
      ['NAM Signature Programs', 'https://www.nam-math.org/signature-programs'],
    ],
  },
];

export function filterMathResources({ audience = '', type = '', query = '' } = {}) {
  const term = query.trim().toLowerCase();
  return mathResources.filter(
    (r) =>
      (!audience || r.audiences.includes(audience)) &&
      (!type || r.type === type) &&
      (!term ||
        [r.name, r.organization, r.description, r.stage, r.eligibility, r.location]
          .join(' ')
          .toLowerCase()
          .includes(term)),
  );
}
// Published closed states take precedence over any future event date.
export function mathResourceStatus(resource, today = new Date().toISOString().slice(0, 10)) {
  if (resource.end && resource.end < today) return 'Past Edition · Check Next Cycle';
  if (resource.status === 'Registration Closed') return resource.status;
  if (resource.deadline && resource.deadline < today) return 'Deadline Passed';
  return resource.status;
}
