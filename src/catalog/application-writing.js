// Human-reviewed, paraphrased public requirements. Missing prompts/limits stay unknown.
// Entries attach to explicit AMS-backed IDs and degrees; no institution-wide propagation.
import { decemberApplicationRequirements } from './application-requirements-december.js';

export const writingCheckedOn = '2026-12-07';
export const writingResearch = [
  ...decemberApplicationRequirements,
  {
    programIds: ['ams-21'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://appliedmath.arizona.edu/admissions/information-applicants',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Describe research interests, prior research and fit with Arizona Applied Mathematics. Include teaching/tutoring and courses taught if relevant; teaching experience is not required.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-446'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://amcs.upenn.edu/admission/',
    statements: [
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Explain your interest in Penn AMCS, alignment with its researchers, and specific faculty interests. Discuss the perspective and experiences you would contribute.',
        length: null,
      },
    ],
    supplementals: [
      {
        title: 'Writing Sample',
        requirement: 'No Separate Sample Required',
        summary: 'The personal statement serves as the writing sample.',
        length: null,
      },
    ],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-585', 'ams-8616'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://artsci.usu.edu/math-stats/graduates/apply',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'A statement of purpose is listed with the résumé. The public page does not specify a writing prompt or length.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-206', 'ams-8499'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://cas.gsu.edu/program/mathematics-and-statistics-phd/',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Discuss your education and preparation for the selected concentration, relevant experience, and research/career goals.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-6277'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://cla.umn.edu/statistics/graduate/how-apply',
    statements: [
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Share information relevant to your application; the statistics FAQ specifies no required content, format or length.',
        length: 'Source explicitly states no length or format restrictions.',
      },
      {
        title: 'Research Description Statement',
        requirement: 'Required',
        summary:
          'Required for both MS and PhD. Applicants may choose relevant research content; the FAQ specifies no length or format restrictions.',
        length: 'No length or format restrictions stated by the FAQ.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Department says additional items not listed on its statistics page are not needed, even if generic portal slots exist; confirm the current portal.',
  },
  {
    programIds: ['ams-9001', 'ams-6273'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.as.uky.edu/applying-graduate-program',
    statements: [
      {
        title: 'Personal Statement / Statement of Purpose',
        requirement: 'Optional — Strongly Recommended',
        summary:
          'Explain motivation and career plans, preparation for graduate research, and mathematical research interests. Include experiences that developed your strengths and skills you wish to build.',
        length: '1–2 pages (department guidance).',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['cornell-math'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.cornell.edu/graduate-admissions-application',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary: 'Explain your mathematical experiences, goals and accomplishments.',
        length: null,
      },
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Describe how your background and experiences influenced your decision and readiness to pursue graduate study.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8799'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.oregonstate.edu/graduate/visit-and-apply/instructions',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Explain why Oregon State and which mathematical fields interest you, how the program advances your goals, and your experience or approach to collaboration.',
        length: '1 page.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8521'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.osu.edu/grad/apply',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Describe your mathematical trajectory and specific evidence of ability and promise. Organize relevant preparation, research and contextual challenges clearly.',
        length: 'Preferably at most 3 pages, PDF (guidance, not an absolute cutoff).',
      },
    ],
    supplementals: [
      {
        title: 'Other Relevant Documents',
        requirement: 'Optional',
        summary: 'Use focused supporting material; do not send a whole thesis or book.',
        length: 'At most 10 pages.',
      },
    ],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8741'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.ou.edu/graduate/admissions',
    statements: [
      {
        title: 'Statement of Interest',
        requirement: 'Required',
        summary:
          'A statement of interest is listed. The public page also advises addressing pandemic effects on your academic record if applicable. Other prompt wording and limits are not verified.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8566'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.rice.edu/application-procedure',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Explain your fit for Rice Mathematics, potential research interests and professional goals.',
        length: 'Between 2 and 4 pages.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-6266'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.ucsc.edu/academics/graduate/apply/',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Explain plans for graduate study/research and your future profession, including evidence of preparation and qualifications.',
        length: 'Recommended 2–4 pages.',
      },
      {
        title: 'Personal History Statement',
        requirement: 'Required',
        summary:
          'Describe experiences and background shaping your decision, challenges/opportunities, and potential contributions. Avoid repeating the statement of purpose.',
        length: 'Recommended 1–3 pages.',
      },
      {
        title: 'Statement of Financial Need',
        requirement: 'Conditional',
        summary:
          'A separate statement is linked to financial-need consideration; verify when it applies in the current portal.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-767'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.washington.edu/graduate-admissions',
    statements: [
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Suggested topics include a formative mathematical experience, a scholarly challenge and your response, influences on intellectual/career development, and contributions to others. You need not cover every topic.',
        length: 'Suggested approximately 1,000 words; upload PDF.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['colorado-state'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source:
      'https://mathematics.colostate.edu/graduate-students/graduate-program-application-instructions/',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Explain your academic/professional interests, what you would bring to the program and discipline, and how your lived experiences shaped relevant skills.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-6202'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://mathematics.fsu.edu/graduate/admissions',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'The Mathematics page lists a statement of purpose but does not publish a detailed prompt or length.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-6270', 'ams-2528'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://mathematics.stanford.edu/academics/graduate-admissions',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Briefly identify mathematical interests and any Stanford faculty you would like to work with. Optionally add context absent elsewhere.',
        length: 'Limit response to 1–2 paragraphs.',
      },
    ],
    supplementals: [
      {
        title: 'Research Papers',
        requirement: 'Do Not Upload Papers',
        summary:
          'Instead, summarize or link to papers in the statement and/or have a recommender discuss them.',
        length: null,
      },
    ],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['case-western'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://mathstats.case.edu/admission/',
    statements: [
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'A personal statement is listed with the application documents. A detailed public prompt and length were not found.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8572'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://naturalsciences.uoregon.edu/mathematics/apply/graduate-admissions',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'A statement of purpose is listed; the department page does not publish specific questions or a length limit.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['boston-college'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source:
      'https://www.bc.edu/content/bc-web/schools/morrissey/departments/math/graduate/phd-program.html',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Department Advice — Confirm Submission Requirement',
        summary:
          'Discuss interests consistent with the department’s research in number theory/representation theory, geometry/topology/dynamics, or algebraic geometry. The department also recommends identifying advanced algebra/analysis preparation and textbooks.',
        length: 'Length not verified.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['bowling-green'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source:
      'https://www.bgsu.edu/arts-and-sciences/mathematics-and-statistics/graduate-programs/apply.html',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Upload a statement of purpose. Detailed content and length are not published on the department application page.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8554'],
    degrees: ['Masters'],
    scope: 'Boise Mathematics master’s application, not the Computing PhD',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.boisestate.edu/math/grad/apply/',
    statements: [
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Explain career objectives and your field of interest. Explicitly request teaching assistantship and/or research fellowship consideration to be considered for those positions.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['clarkson'],
    degrees: ['Masters'],
    scope: 'Clarkson Mathematics MS only',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.clarkson.edu/academics/majors-minors/mathematics-ms',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'A statement is required. If using the MS as preparation for a PhD or a particular industry career, explain that plan.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['carnegie-mellon'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.cmu.edu/math/grad/phd/admissions.html',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Explain mathematical preparation/interests, past research, and directions/goals for graduate study. Include relevant background or activities demonstrating potential.',
        length: 'Typically 1–2 pages (guidance).',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8459'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source:
      'https://www.marquette.edu/grad/programs-computational-mathematical-statistical-sciences.php',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Outline relevant work or education, career goals, possible subject interests and reasons for seeking admission to the computational mathematical/statistical sciences program.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-948', 'ams-8484'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.math.ucdavis.edu/grad/prospective/apply',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Discuss preparation and motivation, specialization/research interests and career goals, and fit with UC Davis resources. Identify relevant faculty and explain the connection.',
        length: null,
      },
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Explain how your background shaped your decision to pursue graduate study. Keep its personal perspective distinct from the academic statement.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8598'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.mathematics.pitt.edu/graduate/admissions-and-financial-aid',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Describe intellectual and professional goals and explain why you want to study in the Pittsburgh Mathematics department.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-419'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source:
      'https://www.mccormick.northwestern.edu/applied-math/academics/graduate/phd/admissions.html',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'A statement of purpose is referenced; detailed prompt and length were not found on this admissions page.',
        length: null,
      },
    ],
    supplementals: [
      {
        title: 'Separate Writing Sample',
        requirement: 'Not Required',
        summary:
          'The department says it does not require a sample in addition to the statement of purpose.',
        length: null,
      },
    ],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-2974'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.ohio.edu/cas/math/graduate/admission',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Explain why you want to study mathematics, long-term plans, areas of interest and relevant Ohio faculty connections. Add useful context not apparent elsewhere.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8524', 'ams-94'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.pstat.ucsb.edu/graduate/apply',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'The Statistics and Applied Probability page lists this document; detailed questions and limits are not published there.',
        length: null,
      },
      {
        title: 'Personal History Statement',
        requirement: 'Required',
        summary:
          'Also listed as required; a detailed public prompt and length were not found on this department page.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-794'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.stat.pitt.edu/graduate/admissions',
    statements: [
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Upload the personal statement in the online application. The department also invites a CV and research/writing papers if available; no statement prompt or limit is published there.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-377'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.unr.edu/math/graduate/admissions-information',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Listed among required documents; the public page does not specify questions or a length.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['byu'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.byu.edu/applications-and-admissions',
    statements: [
      {
        title: 'Statement of Intent',
        requirement: 'Required',
        summary:
          'A statement of intent is part of a complete application. Its detailed questions and length must be checked in the application.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['bryn-mawr'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Fall 2027',
    checkedOn: '2026-11-23',
    source: 'https://www.brynmawr.edu/gsas/admissions-aid/apply',
    statements: [
      {
        title: 'Statement of Interest',
        requirement: 'Required',
        summary:
          'Explain why you want graduate study in your field and why you want to pursue it at Bryn Mawr.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['claremont'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.cgu.edu/academics/program/phd-mathematics/',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Describe academic/professional achievements, specific research interests, your preparation for CGU graduate study, and career goals.',
        length: '2–3 pages.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['clarkson'],
    degrees: ['Doctoral'],
    scope: 'Clarkson Mathematics PhD only',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.clarkson.edu/academics/majors-minors/mathematics-phd',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Explain a focused set of research interests and your preparation for them. Relevant research/teaching experiences help the committee assess readiness for assistantships.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['clemson'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source:
      'https://www.clemson.edu/science/academics/departments/mathstat/academics/grad-apply.html',
    statements: [
      {
        title: 'Academic Interests Statement',
        requirement: 'Recommended — Can Strengthen Admission Chances',
        summary: 'Describe subject interests, career plans and why you chose Clemson.',
        length: '1 page.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['brown-math'],
    degrees: ['Doctoral'],
    scope: 'Mathematics department and Brown’s public application explorer',
    cycle: 'Fall 2027',
    checkedOn: '2026-12-07',
    source: 'https://mathematics.brown.edu/graduate/graduate-program-admission',
    statements: [
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Brown’s public application explorer lists a personal statement for the Mathematics PhD. The public checklist does not give its prompt or limit.',
        length: null,
      },
    ],
    supplementals: [
      {
        title: 'Supplemental Essay',
        requirement: 'Listed in the Public Application Checklist',
        summary:
          'Brown’s application explorer lists a supplemental essay. The public checklist does not show the question.',
        length: null,
      },
      {
        title: 'Mathematical Idea Video',
        requirement: 'Fall 2027 Application Feature',
        summary:
          'Upload a short video discussing a favorite mathematical theorem or idea. Duration and format limits are not published on this page.',
        length: null,
      },
    ],
    materials: ['Brown’s public checklist lists three recommendation letters and a résumé or CV.'],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
    additionalSources: [
      [
        'Brown Application Explorer · Select Mathematics',
        'https://apply.graduateschool.brown.edu/portal/program_explorer',
      ],
      [
        'Brown Graduate Application',
        'https://graduateschool.brown.edu/apply-mfa-or-doctoral-study-brown',
      ],
    ],
  },
  {
    programIds: ['brown-applied'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://appliedmath.brown.edu/academics/graduate-program/prospective-phd-students',
    statements: [
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'A personal statement is considered in the application review; exact department questions and length are not published on this page.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-8569'],
    degrees: ['Doctoral'],
    scope: 'Applied Mathematics PhD guidance; other degree formats must be checked separately',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://amath.washington.edu/graduate-admissions',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Discuss motivation, academic/professional interests, qualifications and possible contributions. The exact program prompt is inside the online application.',
        length: null,
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Portal Check Required — department explicitly places the statement prompt in the online application.',
  },
  {
    programIds: ['boston-university'],
    degrees: ['Doctoral'],
    scope: 'BU Graduate School guidance plus Mathematics PhD checklist',
    cycle: 'Fall 2027 checklist',
    checkedOn: '2026-11-23',
    source:
      'https://www.bu.edu/cas/admissions/phd-mfa/apply/frequently-asked-questions/personal-statement/',
    statements: [
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Describe qualifications and objectives clearly. Identify your name and intended degree/department on every page.',
        length:
          'At least 200 words; typical approximately 750 words / 2 pages; uploaded document at most 5 pages.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
    additionalSources: [
      ['Mathematics PhD Checklist', 'https://www.bu.edu/cas/admissions/phd-mfa/apply/'],
    ],
  },
  {
    programIds: ['boise'],
    degrees: ['Doctoral'],
    scope: 'Computing PhD, including Computational Mathematics, Science and Engineering',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source:
      'https://www.boisestate.edu/computing/academics/doctoral-program/application-requirements-ph-d/',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Describe research experience, interests, goals, strengths and motivation in your own words. Templates/plagiarism are prohibited; AI is limited to minor assistance.',
        length: null,
      },
    ],
    supplementals: [
      {
        title: 'Prerequisite Coursework',
        requirement: 'Required — Emphasis Specific',
        summary:
          'For computational math/science/engineering: identify differential-equations and linear-algebra coursework or equivalent work. For data science: linear algebra and calculus-based statistics. CS/AI tracks have their own prerequisites.',
        length: null,
      },
      {
        title: 'Potential Faculty Advisors',
        requirement: 'Required',
        summary: 'Identify three potential advisors; contacting them beforehand is recommended.',
        length: null,
      },
      {
        title: 'Faculty Interactions',
        requirement: 'Question Published',
        summary: 'Describe any previous interactions with Boise faculty.',
        length: null,
      },
      {
        title: 'Enrollment and Tuition Plans',
        requirement: 'Required',
        summary: 'Indicate full-time or part-time enrollment and how you plan to pay tuition.',
        length: null,
      },
      {
        title: 'Programming Experience',
        requirement: 'Required',
        summary:
          'Describe programming preparation, especially if it is not evident from your transcript.',
        length: null,
      },
    ],
    supplementalStatus:
      'Published Questionnaire — additional current portal fields may still exist.',
    additionalSources: [
      [
        'Published Admission Questionnaire',
        'https://www.boisestate.edu/computing/academics/doctoral-program/forms/admission-questionnaire/',
      ],
    ],
  },
  {
    programIds: ['ams-2799'],
    degrees: ['Doctoral'],
    scope: 'Department/program admissions guidance',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://math.mit.edu/academics/grad/phd/admission/',
    statements: [
      {
        title: 'Statement of Objectives',
        requirement: 'Required',
        summary:
          'Listed in the Mathematics PhD application. Exact essay questions and length limits are not published on this page; confirm in the online form.',
        length: null,
      },
    ],
    supplementals: [
      {
        title: 'Academic and Research Background',
        requirement: 'Required Application Fields',
        summary:
          'The checklist includes fields of interest, education/work history, honors, mathematics/science/engineering grades, and outside or potential external support.',
        length: null,
      },
    ],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
  },
  {
    programIds: ['ams-682'],
    degrees: ['Doctoral'],
    scope: 'Graduate School requirements for the Mathematics PhD',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source:
      'https://gradschool.princeton.edu/admission-onboarding/prepare/academic-statement-purpose',
    statements: [
      {
        title: 'Academic Statement of Purpose',
        requirement: 'Required',
        summary:
          'Explain why Princeton, your graduate-study goals, academic and career plans, and relevant experiences. Write in English.',
        length: 'Maximum 1,000 words.',
      },
      {
        title: 'Personal Statement',
        requirement: 'Required',
        summary:
          'Describe an experience influencing your decision to pursue graduate study and how its lessons would enrich Princeton’s scholarly community. Write in English.',
        length: 'Maximum 250 words.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
    additionalSources: [
      [
        'Personal Statement Guidance',
        'https://gradschool.princeton.edu/admission-onboarding/prepare/personal-statement',
      ],
      ['Mathematics Checklist', 'https://www.math.princeton.edu/graduate/admissions'],
    ],
  },
  {
    programIds: ['ams-8646'],
    degrees: ['Doctoral'],
    scope: 'Mathematics PhD advice plus Graduate School default formatting',
    cycle: 'Public guidance; application cycle not specified',
    checkedOn: '2026-11-23',
    source: 'https://www.math.harvard.edu/graduate/admissions/',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Required',
        summary:
          'Demonstrate clear mathematical communication and deep understanding. The department emphasizes this over a biographical narrative.',
        length:
          'Graduate School default: maximum 1,000 words unless the degree program specifies otherwise.',
      },
      {
        title: 'Personal Statement',
        requirement: 'Conditional — Mathematics Requirement Not Verified',
        summary:
          'Graduate School prompt: explain experiences leading to graduate study and contributions to the academic community. Whether Mathematics requires this separate document must be confirmed on its current degree page.',
        length: 'Maximum 500 words if requested.',
      },
    ],
    supplementals: [],
    supplementalStatus:
      'Not Verified — portal-only questions may exist; absence on a public page does not mean none.',
    additionalSources: [
      [
        'Graduate School Statements',
        'https://gsas.harvard.edu/apply/applying-degree-programs/statement-purpose-personal-statement-and-writing-sample',
      ],
    ],
  },
];
export const writingInvestigations = {
  'ams-1074': {
    checkedOn: '2026-12-07',
    source:
      'https://www.montclair.edu/admissions-aid/how-apply-montclair-state-university/graduate-application-process',
    note: 'Montclair directs applicants to the Application Checklist for any program-specific prompt. The public graduate application page does not confirm the mathematics prompt or length.',
  },
  auburn: {
    source: 'https://cosam.auburn.edu/math/students/grad/how-to-apply.php',
    note: 'Public application page checked; no department essay prompt or limit published.',
    checkedOn: '2026-11-23',
  },
  baylor: {
    source: 'https://math.artsandsciences.baylor.edu/graduate-program/apply-our-programs',
    note: 'Department checklist checked; statement requirement and questions are not established by this page.',
    checkedOn: '2026-11-23',
  },
  binghamton: {
    source: 'https://www.binghamton.edu/math/graduate/how-to-apply.html',
    note: 'Department page routes applicants to the Graduate School; math-specific essay questions are not verified.',
    checkedOn: '2026-11-23',
  },
  boise: {
    source: 'https://www.boisestate.edu/computing/academics/doctoral-program/deadlines/',
    note: 'Computing PhD writing requirements are not verified. Do not reuse the separate Mathematics MS statement.',
    checkedOn: '2026-11-23',
  },
  'boston-university': {
    source: 'https://www.bu.edu/cas/admissions/phd-mfa/apply/',
    note: 'General application page reviewed; exact mathematics prompt/limit needs program or portal confirmation.',
    checkedOn: '2026-11-23',
  },
  caltech: {
    source:
      'https://mathematics.caltech.edu/academics/graduate-studies/admissions-and-financial-support',
    note: 'Math application page reviewed; no complete writing prompt/limit verified.',
    checkedOn: '2026-11-23',
  },
  'central-michigan': {
    source: 'https://www.cmich.edu/program/mathematical-sciences-phd',
    note: 'Program page checked; detailed writing requirements not verified.',
    checkedOn: '2026-11-23',
  },
  mines: {
    source: 'https://ams.mines.edu/graduate-program/',
    note: 'No degree-specific public prompt verified. Do not substitute other Mines degree guidance.',
    checkedOn: '2026-11-23',
  },
  columbia: {
    source: 'https://www.gsas.columbia.edu/content/admissions-supporting-materials',
    note: 'General supporting-material page reviewed; mathematics-specific statements and supplementals still need verification.',
    checkedOn: '2026-11-23',
  },
  'cornell-applied': {
    source: 'https://courses.cornell.edu/programs/applied-mathematics-phd/',
    note: 'No applied-math writing prompts verified; do not borrow the separate Mathematics PhD prompts.',
    checkedOn: '2026-11-23',
  },
  cuny: {
    source: 'https://www.gc.cuny.edu/mathematics/admissions-and-aid',
    note: 'Public admissions page reviewed; complete writing prompt/limits not verified.',
    checkedOn: '2026-11-23',
  },
  dartmouth: {
    source: 'https://hopper.dartmouth.edu/graduate-students/appl-info/',
    note: 'Page unavailable during this research pass; confirm directly with the department.',
    checkedOn: '2026-11-23',
  },
};

export function writingFor(program, degree = '') {
  return writingResearch.filter(
    (entry) => entry.programIds.includes(program.id) && (!degree || entry.degrees.includes(degree)),
  );
}
export function writingStatus(program, degree = '') {
  return writingFor(program, degree).length ? 'Published Guidance' : 'Not Verified';
}
