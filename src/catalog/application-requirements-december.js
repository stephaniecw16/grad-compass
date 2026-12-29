// Public university checklists matched to explicit AMS listings and degree types.
// A source can establish an item without disclosing every question or its wording.
const checkedOn = '2026-12-07';
const published = (entry) => ({
  scope: 'University program admissions checklist',
  cycle: 'Published guidance; confirm your entry term',
  checkedOn,
  statements: [],
  supplementals: [],
  supplementalStatus: 'The full set of portal questions has not been verified.',
  ...entry,
});

const required = (title, summary, length = null) => ({
  title,
  requirement: 'Required',
  summary,
  length,
});

export const decemberApplicationRequirements = [
  published({
    programIds: ['ams-8494'],
    degrees: ['Masters', 'Doctoral'],
    cycle: 'Fall 2027',
    source: 'https://math.ucsd.edu/students/graduate/how-to-apply',
    statements: [
      required(
        'Statement of Purpose',
        'Submit a statement in the online application. The department checklist does not give a prompt or length cap.',
      ),
    ],
    materials: [
      'Upload unofficial transcripts. The university requests official records after admission.',
      'List completed and planned mathematics courses and the textbooks used.',
      'Provide at least three letters of recommendation.',
    ],
    supplementals: [
      {
        title: 'Current Area of Interest',
        requirement: 'For the Statistics or Computational Science PhD specialization',
        summary:
          'Select the corresponding specialization in the application’s Current Area of Interest field.',
      },
    ],
  }),
  published({
    programIds: ['ams-8592'],
    degrees: ['Doctoral'],
    cycle: 'Fall 2027',
    source: 'https://math.virginia.edu/graduate/admission/',
    statements: [
      required(
        'Statement of Purpose',
        'The department includes a statement of purpose in its checklist. It weighs the statement alongside mathematical preparation and recommendations.',
      ),
    ],
    materials: ['Provide an unofficial transcript and two or three letters of recommendation.'],
  }),
  published({
    programIds: ['ams-6206'],
    degrees: ['Doctoral'],
    scope: 'University of Florida Biostatistics PhD checklist',
    source:
      'https://phhp.ufl.edu/academics/phd-and-professional-programs/phd-biostatistics/how-to-apply/',
    statements: [
      required(
        'Statement of Purpose',
        'Explain your career goals and why you want to pursue a biostatistics PhD at Florida.',
        '1–2 pages. The program says applicants may exceed the generic 500-word limit shown in the portal.',
      ),
    ],
    materials: [
      'Provide three references, a current résumé and transcripts from previous institutions as directed.',
    ],
  }),
  published({
    programIds: ['ams-8519'],
    degrees: ['Masters', 'Doctoral'],
    source: 'https://math.ufl.edu/grad/admission/',
    statements: [
      required(
        'Statement of Purpose',
        'Explain your mathematical experience and the areas of mathematics you may want to pursue.',
      ),
    ],
    materials: [
      'Provide transcripts and degree records for postsecondary study.',
      'Provide three letters. The department asks for at least two instructors who can discuss your work in proof-based mathematics.',
    ],
  }),
  published({
    programIds: ['ams-871'],
    degrees: ['Masters', 'Doctoral'],
    source: 'https://math.iastate.edu/academics/graduate/gradapply/',
    statements: [
      required(
        'Statement of Purpose',
        'Explain your academic and career goals, relevant research and educational experiences, and how the program fits those goals.',
        'About 500 words recommended.',
      ),
    ],
    materials: [
      'Upload transcripts and a résumé or CV. Arrange official transcripts as directed.',
      'Provide three letters from people who can assess your potential for graduate study in mathematics.',
    ],
  }),
  published({
    programIds: ['ams-245'],
    degrees: ['Masters', 'Doctoral'],
    source: 'https://math.indiana.edu/graduate/how-to-apply/index.html',
    statements: [
      required(
        'Personal Statement',
        'Respond to at least one option. Discuss a topic or idea worth sharing, a problem you solved or one that inspired you, or a background, identity, interest or talent that distinguishes you.',
      ),
    ],
    materials: [
      'Provide three letters of recommendation, a résumé or CV and academic records following the department’s transcript instructions.',
    ],
  }),
  published({
    programIds: ['ams-2518'],
    degrees: ['Masters', 'Doctoral'],
    source: 'https://math.uark.edu/academics/graduate/prospective-students/application.php',
    statements: [
      required(
        'Statement of Goals',
        'Describe what you want to accomplish through graduate study in the Mathematical Sciences program.',
      ),
    ],
    materials: [
      'Provide transcripts and three recommendation letters. At least two letters should come from faculty familiar with your academic work.',
    ],
  }),
  published({
    programIds: ['ams-403'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'NC State Statistics master’s and PhD application process',
    source: 'https://statistics.sciences.ncsu.edu/graduate/application-process/',
    statements: [
      required(
        'Personal Statement',
        'Describe your academic and career goals and specific interests in statistics.',
        'At most 2 pages.',
      ),
    ],
    materials: [
      'Upload an unofficial transcript from each postsecondary institution and arrange three letters of recommendation. A résumé or CV is recommended.',
    ],
  }),
  published({
    programIds: ['ams-96'],
    degrees: ['Doctoral'],
    source: 'https://ww3.math.ucla.edu/admissions/',
    statements: [
      required(
        'Statement of Purpose',
        'The Mathematics PhD checklist includes a statement of purpose. Check the university application for the prompt and length.',
      ),
    ],
    materials: [
      'Prepare transcripts, a list of mathematics courses, and three recommendation letters. At least two letters should come from mathematicians familiar with your work.',
    ],
  }),
  published({
    programIds: ['ams-926'],
    degrees: ['Masters', 'Doctoral'],
    source: 'http://math.hawaii.edu/wordpress/graduate-application/',
    statements: [
      required(
        'Personal Statement',
        'Describe your mathematical experience and why you want to pursue a graduate degree in mathematics.',
      ),
    ],
    materials: [
      'Provide a CV, transcripts from prior institutions and three recommendation letters.',
      'The department expects undergraduate preparation in linear algebra, abstract algebra and elementary real analysis.',
    ],
  }),
  published({
    programIds: ['ams-925', 'ams-1066'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'UT Austin Oden Institute Computational Science, Engineering, and Mathematics',
    source: 'https://www.oden.utexas.edu/academics/prospective-students/how-to-apply/',
    statements: [
      required(
        'Statement of Purpose',
        'Explain why you selected CSEM, which research areas and faculty interest you, and what you plan to do after the degree. Include your name, UT EID and degree in the heading.',
      ),
    ],
    materials: [
      'Prepare transcripts, three recommendation letters and a résumé or CV. Check the separate internal route if already enrolled at UT Austin.',
    ],
  }),
  published({
    programIds: ['ams-8764'],
    degrees: ['Certificate'],
    scope: 'George Washington Graduate Certificate in Mathematics',
    source: 'https://math.columbian.gwu.edu/graduate-admissions',
    statements: [
      {
        title: 'Statement of Purpose',
        requirement: 'Not Required for the Certificate',
        summary:
          'The department directs certificate applicants to enter “NOT REQUIRED” in the statement field.',
        length: 'Not applicable.',
      },
    ],
  }),
  published({
    programIds: ['ams-6257'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'North Dakota State Graduate School checklist for degree applicants',
    source: 'https://www.ndsu.edu/graduate-school/apply',
    statements: [
      required(
        'Statement of Purpose',
        'Explain your reasons for graduate study and follow the Graduate School’s statement checklist. Confirm additions with the mathematics department.',
      ),
    ],
  }),
  published({
    programIds: ['auburn'],
    degrees: ['Masters', 'Doctoral'],
    source: 'https://cosam.auburn.edu/math/students/grad/how-to-apply.php',
    materials: [
      'The department lists official transcripts from all colleges and universities attended and recommendations from former instructors or advisers. Check the Graduate School application for additional materials.',
    ],
  }),
  published({
    programIds: ['ams-8851'],
    degrees: ['Masters', 'Doctoral'],
    scope:
      'University of Maryland Quantitative Methodology, Measurement, and Statistics program FAQ',
    source: 'https://education.umd.edu/quantitative-methodology-measurement-and-statistics-program',
    statements: [
      {
        title: 'Statement of Interest',
        requirement: 'Listed in the Department’s Review Criteria',
        summary:
          'The program FAQ lists a statement of interest among the materials reviewed. Confirm the current prompt and length with the application.',
        length: null,
      },
    ],
    materials: [
      'The FAQ also lists undergraduate transcripts and letters of recommendation as review materials.',
    ],
  }),
  published({
    programIds: ['ams-5501'],
    degrees: ['Doctoral'],
    scope: 'Rice Computational Applied Mathematics and Operations Research graduate admissions FAQ',
    source: 'https://cmor.rice.edu/academics/graduate-programs/graduate-admissions-faqs',
    statements: [
      required(
        'Statement of Purpose',
        'The department lists a statement of purpose. Check the application for the exact prompt and length.',
      ),
    ],
    materials: [
      'Provide unofficial university transcripts and three to four recommendation letters.',
    ],
  }),
  published({
    programIds: ['ams-1026', 'ams-3191', 'ams-959'],
    degrees: ['Doctoral'],
    scope: 'Temple Mathematics PhD admissions',
    source:
      'https://cst.temple.edu/department-mathematics/graduate/prospective-students/phd-admissions',
    statements: [
      required(
        'Statement of Goals',
        'Explain your academic path and goals at Temple. The department suggests discussing why you want graduate work in mathematics and relevant research or independent study.',
      ),
    ],
  }),
  published({
    programIds: ['ams-316'],
    degrees: ['Masters', 'Doctoral'],
    source: 'https://math.mcmaster.ca/graduate/application-procedure/',
    statements: [
      required(
        'Statement of Interest',
        'Summarize the area of mathematics or statistics you want to study.',
        '1 page.',
      ),
    ],
    materials: [
      'Upload transcripts with the application. Applicants who accept an offer must arrange for official transcripts.',
    ],
  }),
  published({
    programIds: ['ams-6419'],
    degrees: ['Masters'],
    scope: 'Wake Forest Mathematics MS checklist',
    source: 'https://math.wfu.edu/graduate/prospective-grad-students/',
    statements: [
      required(
        'Personal Statement',
        'Include a personal statement with the application. The department checklist does not give a prompt or length.',
      ),
    ],
    materials: [
      'Upload unofficial transcripts and arrange three recommendation letters, ideally from mathematics professors. A résumé or CV is optional.',
    ],
  }),
  published({
    programIds: ['ams-508'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of South Carolina Mathematics admissions',
    source:
      'https://sc.edu/study/colleges_schools/artsandsciences/mathematics/apply/graduate_applicants/index.php',
    statements: [
      required(
        'Statement of Purpose',
        'Describe your mathematical interests, experience and goals.',
      ),
    ],
    materials: [
      'Provide at least two letters of recommendation. The department lists a CV or résumé, papers and preprints as examples of applicable supporting material.',
    ],
  }),
  published({
    programIds: ['ams-511'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of South Carolina Statistics department graduate guidance',
    source:
      'https://sc.edu/study/colleges_schools/artsandsciences/statistics/my_stat/grad_resources/index.php',
    statements: [
      required(
        'Personal Statement',
        'The department requires a personal statement. Send materials through the Graduate School as directed.',
      ),
    ],
    materials: [
      'Submit a résumé or CV. The department accepts unofficial transcripts for review and requests the official records before enrollment.',
    ],
  }),
  published({
    programIds: ['ams-105'],
    degrees: ['Doctoral'],
    scope: 'Carnegie Mellon Statistics PhD application process',
    source:
      'https://www.cmu.edu/dietrich/statistics-datascience/graduate/phd/application-process.html',
    statements: [
      required(
        'Statement of Purpose',
        'Include a statement of purpose in the online application.',
        'At most 2 pages.',
      ),
    ],
    materials: [
      'Arrange three letters of recommendation. Unofficial transcripts can be used at the application stage.',
    ],
  }),
  published({
    programIds: ['ams-51'],
    degrees: ['Masters'],
    scope: 'University of British Columbia Statistics MSc checklist',
    source: 'https://www.stat.ubc.ca/graduate-admissions',
    statements: [
      required(
        'Research Proposal or Personal Statement',
        'Include your name. You may discuss statistical interests, career goals, motivation and context not covered elsewhere in your application.',
        'At most 1 page, with a minimum 9-point font.',
      ),
    ],
    materials: ['Upload a CV alongside the statement.'],
  }),
  published({
    programIds: ['ams-51'],
    degrees: ['Doctoral'],
    scope: 'University of British Columbia Statistics PhD checklist',
    source: 'https://www.stat.ubc.ca/graduate-admissions',
    statements: [
      required(
        'Research Proposal or Personal Statement',
        'Include your name. You may discuss statistical interests, career goals, motivation and context not covered elsewhere in your application.',
        'At most 2 pages, with a minimum 9-point font.',
      ),
    ],
    materials: ['Upload a CV alongside the statement.'],
  }),
  published({
    programIds: ['ams-648'],
    degrees: ['Masters'],
    scope: 'UW–Madison Statistics MS, Applied Statistics option only',
    source: 'https://stat.wisc.edu/graduate-admissions/applied-statistics-option/',
    statements: [
      required(
        'Statement of Purpose',
        'Identify your domain area. The department recommends discussing opportunities for collaboration and why the Applied Statistics option fits your goals.',
      ),
    ],
    materials: [
      'Prepare transcripts and a résumé or CV. The program requests official transcripts after recommending admission.',
    ],
    supplementals: [
      required(
        'Supplemental Coursework Table',
        'Report previous coursework, including mathematics and prerequisites in the chosen domain area.',
      ),
    ],
  }),
  published({
    programIds: ['ams-8459'],
    degrees: ['Masters'],
    scope: 'Marquette Computational Mathematical and Statistical Sciences master’s application',
    source:
      'https://www.marquette.edu/grad/programs-computational-mathematical-statistical-sciences.php',
    statements: [
      required(
        'Statement of Purpose',
        'Explain relevant work or educational experience, career goals, possible academic interests and why you are applying to the program.',
      ),
    ],
    materials: [
      'Include a résumé or CV and three letters that address your academic preparation for graduate study.',
    ],
  }),
  published({
    programIds: ['ams-2550'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Ohio State Department of Statistics graduate admissions',
    source: 'https://stat.osu.edu/graduates/prospective-students/admission',
    statements: [
      required(
        'Personal Statement',
        'Upload a personal statement to the graduate application. The department checklist does not specify a prompt or length.',
      ),
    ],
    materials: ['Upload a résumé or CV.'],
  }),
  published({
    programIds: ['ams-208'],
    degrees: ['Masters', 'Doctoral'],
    source: 'https://www.stat.uga.edu/prospective-graduate-students-0',
    statements: [
      required(
        'Statement of Purpose',
        'The Statistics department lists a statement of purpose. Confirm the prompt and length for your degree in the application.',
      ),
    ],
    materials: ['Submit a résumé.'],
  }),
];
