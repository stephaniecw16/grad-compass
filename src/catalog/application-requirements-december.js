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
    programIds: ['ams-421'],
    degrees: ['Masters'],
    scope: 'Northwestern Statistics and Data Science MS checklist',
    source: 'https://statistics.northwestern.edu/graduate/ms-stat-program/how_to_apply.html',
    statements: [
      required(
        'Academic Statement',
        'Submit an academic statement with the Statistics and Data Science MS application.',
      ),
      {
        title: 'Personal Statement',
        requirement: 'Optional',
        summary:
          'The Statistics and Data Science MS checklist lists a separate personal statement as optional.',
        length: null,
      },
    ],
    materials: [
      'Provide two recommendation letters, a CV and an academic record from each school attended.',
    ],
  }),
  published({
    programIds: ['ams-386'],
    degrees: ['Doctoral'],
    scope: 'NYU Stern doctoral application checklist, including Statistics',
    source: 'https://www.stern.nyu.edu/programs-admissions/phd/admissions/how-to-apply',
    statements: [
      required(
        'Statement of Purpose',
        'Discuss your academic field, how your interests and professional goals developed, research you might pursue, faculty whose work interests you, and any previous projects with faculty.',
        'The published guidance says a maximum of 2–3 double-spaced pages in 12-point type.',
      ),
    ],
    supplementals: [
      {
        title: 'Personal History Essay',
        requirement: 'Optional',
        summary:
          'Explain how your background motivated graduate study or give relevant context the committee would not otherwise have.',
        length: 'At most 1 single-spaced page.',
      },
    ],
    materials: ['Provide your CV or résumé and arrange two recommendation letters.'],
  }),
  published({
    programIds: ['ams-50'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'UBC Okanagan Mathematics MSc and PhD applicant checklist',
    source: 'https://mps.ok.ubc.ca/graduate/mathematics/',
    materials: [
      'Provide unofficial postsecondary transcripts, a CV or résumé, and three reference forms or letters.',
      'The department says a named supervisor is not required for the application.',
    ],
  }),
  published({
    programIds: ['ams-5503'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Indiana University Indianapolis Mathematical Sciences master’s and PhD applications',
    source: 'https://science.indianapolis.iu.edu/math/admissions/apply/master.html',
    additionalSources: [
      ['PhD Instructions', 'https://science.indianapolis.iu.edu/math/admissions/apply/phd.html'],
    ],
    statements: [
      required(
        'Personal Statement',
        'Describe your personal and professional goals. Upload the statement to the online application.',
        '300–500 words.',
      ),
    ],
    materials: [
      'Upload a current résumé or CV. See the instructions for your degree for recommendations.',
    ],
  }),
  published({
    programIds: ['ams-515'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of South Florida Mathematics and Statistics department admissions guidance',
    source:
      'https://www.usf.edu/arts-sciences/departments/mathematics-statistics/graduate/prospective-grad-students.aspx',
    statements: [
      required(
        'Statement of Purpose',
        'Identify the mathematical areas and faculty you are interested in working with, and discuss prior achievements relevant to graduate study.',
      ),
    ],
  }),
  published({
    programIds: ['ams-8647'],
    degrees: ['Masters', 'Doctoral'],
    scope:
      'University of Rochester Medical Center Biostatistics master’s and Statistics PhD checklists',
    source:
      'https://www.urmc.rochester.edu/education/graduate/phd/statistics/apply/masters-programs',
    additionalSources: [
      [
        'Statistics PhD Instructions',
        'https://www.urmc.rochester.edu/education/graduate/phd/statistics/apply/phd-programs',
      ],
    ],
    statements: [
      required(
        'Statement of Purpose',
        'Include a statement of purpose in the School of Medicine and Dentistry graduate application.',
      ),
    ],
    materials: [
      'Upload transcripts and any available transcript keys, provide a résumé or CV, and arrange three letters of recommendation.',
    ],
  }),
  published({
    programIds: ['ams-896'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Stony Brook Applied Mathematics and Statistics graduate admissions',
    source: 'https://www.stonybrook.edu/ams/academics/graduate/applying-grad-program.html',
    statements: [
      required(
        'Statement of Purpose',
        'The department directs applicants to choose Statement of Purpose in the additional document menu on the application status page.',
      ),
    ],
  }),
  published({
    programIds: ['ams-241'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Illinois Urbana-Champaign Statistics application requirements',
    source:
      'https://stat.illinois.edu/admissions/prospective-graduate-students/application-requirements',
    statements: [
      required(
        'Academic Statement of Purpose',
        'Discuss your preparation, intellectual interests, research questions, potential faculty matches and goals. The department distinguishes the prompts used by professional programs.',
        'The program sets a maximum of 500–1,000 words. Use the limit for your degree.',
      ),
    ],
    supplementals: [
      {
        title: 'Personal Statement: Formative Experiences',
        requirement: 'Published Prompt',
        summary:
          'Describe experiences, opportunities or barriers that affected your educational or professional development.',
        length: 'At most 250 words.',
      },
      {
        title: 'Personal Statement: Collaboration',
        requirement: 'Published Prompt',
        summary:
          'Describe how you worked with people who brought different perspectives, abilities or experiences. Explain what you contributed and learned.',
        length: 'At most 250 words.',
      },
      {
        title: 'Personal Statement: Academic Context',
        requirement: 'Published Prompt',
        summary: 'Explain any grades or gaps in experience that need context.',
        length: 'At most 250 words.',
      },
      {
        title: 'Personal Statement: Additional Information',
        requirement: 'Published Prompt',
        summary:
          'Share relevant information you have not included elsewhere, or expand on an earlier response.',
        length: 'At most 250 words.',
      },
    ],
    supplementalStatus:
      'The department publishes four prompts. Check the application for which responses are required for your degree.',
    materials: ['Upload unofficial transcripts and a résumé or CV.'],
  }),
  published({
    programIds: ['ams-8485'],
    degrees: ['Doctoral'],
    scope: 'Stanford Statistics PhD application instructions',
    source:
      'https://statistics.stanford.edu/admissions/statistics-phd-admissions/phd-admissions-requirements-and-procedures',
    statements: [
      required(
        'Statement of Purpose',
        'Name the program in the first sentence. Explain your interest in Stanford, your preparation, and your future plans. Include your name and program on each page.',
        'At most 2 single-spaced pages.',
      ),
    ],
    materials: [
      'Upload university transcripts for review. The department directs applicants to upload optional papers separately from the statement.',
    ],
  }),
  published({
    programIds: ['ams-92'],
    degrees: ['Doctoral'],
    scope: 'UC Berkeley Statistics PhD application requirements',
    source: 'https://statistics.berkeley.edu/academics/phd/requirements',
    statements: [
      required(
        'Statement of Purpose',
        'Explain your research interests and how they relate to the work of Berkeley Statistics faculty.',
        'Approximately 500–1,000 words or 1–2 single-spaced pages in 12-point type. Department guidance.',
      ),
      required(
        'Personal History Statement',
        'Provide additional personal and educational context for the committee’s review.',
      ),
    ],
    supplementals: [
      required(
        'Faculty Advisor Preference',
        'Provide a faculty advisor preference in the application.',
      ),
    ],
    materials: ['Upload transcripts and a descriptive list of courses as PDF files.'],
  }),
  published({
    programIds: ['ams-1065'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Purdue Statistics graduate degree application instructions',
    source: 'https://www.stat.purdue.edu/academic_programs/graduate/how_to_apply.html',
    statements: [
      {
        title: 'Separate Statement of Purpose',
        requirement: 'Not Required by the Department',
        summary:
          'The Statistics department directs applicants to complete short-answer items instead of the general application statement.',
        length: 'Not applicable.',
      },
    ],
    supplementals: [
      required(
        'Short-Answer Items',
        'Complete the Statistics short-answer items. The public instructions give the limit without disclosing their wording.',
        'Fewer than 200 words per answer.',
      ),
    ],
    materials: [
      'Upload transcripts through the graduate application and have recommenders submit letters online.',
    ],
  }),
  published({
    programIds: ['ams-6255'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Maryland Mathematics graduate application instructions',
    source: 'https://www-math.umd.edu/graduate/prospective-students/admissions.html',
    statements: [
      required(
        'Statement of Purpose',
        'The Mathematics department checklist requires a statement of purpose.',
      ),
    ],
    materials: [
      'Provide transcripts and three recommendation letters. The department accepts unofficial transcripts for application review.',
    ],
  }),
  published({
    programIds: ['ams-139'],
    degrees: ['Doctoral'],
    scope: 'University of Colorado Boulder Mathematics graduate admissions guidance',
    source:
      'https://www.colorado.edu/math/graduate-program/prospective-students/admissions-procedures',
    statements: [
      required(
        'Personal Statement',
        'Discuss your career and mathematics interests, your fit with Boulder and its research, your approach to teaching, and your views on departmental climate, diversity, leadership and teamwork.',
      ),
    ],
  }),
  published({
    programIds: ['ams-976'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of British Columbia Mathematics graduate application checklist',
    source: 'https://www.math.ubc.ca/graduate/prospective-students/admissions',
    statements: [
      required(
        'Statement of Research Interests',
        'Include a research interests statement with the graduate application.',
      ),
    ],
    materials: [
      'Provide a CV or résumé, PDF copies of academic records and two references. The department asks for referees’ institutional email addresses.',
    ],
  }),
  published({
    programIds: ['ams-975'],
    degrees: ['Doctoral'],
    scope: 'Portland State Mathematical Sciences PhD admissions',
    source: 'https://www.pdx.edu/math/admissions-mathematical-sciences-phd',
    statements: [
      required(
        'Personal Statement',
        'Explain why you want a PhD, which areas of mathematics or statistics interest you and how doctoral study fits your professional goals.',
      ),
    ],
    materials: [
      'Provide a résumé or CV covering relevant academic, professional and other experience.',
    ],
  }),
  published({
    programIds: ['ams-195'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Florida State Statistics department graduate admissions',
    source: 'https://stat.fsu.edu/graduate/admissions',
    statements: [
      required(
        'Statement of Purpose',
        'Describe your background, accomplishments and goals.',
        '1–3 pages.',
      ),
    ],
    materials: [
      'Include relevant academic and work history in your résumé or CV and upload unofficial transcripts.',
    ],
  }),
  published({
    programIds: ['ams-902'],
    degrees: ['Doctoral'],
    scope: 'Penn State Mathematics graduate application instructions',
    source: 'https://science.psu.edu/math/graduate/admission/how-to-apply',
    statements: [
      required(
        'Personal Statement of Purpose',
        'The department offers examples rather than mandatory topics. You may explain what interests you in mathematics, why you want to join Penn State and what research or relevant experience you bring.',
      ),
    ],
    materials: ['Arrange at least three recommendation letters.'],
    supplementals: [
      required(
        'Mathematics Coursework Description',
        'Briefly describe the junior, senior and graduate-level mathematics courses you expect to have completed before entering the program.',
      ),
    ],
  }),
  published({
    programIds: ['ams-347'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Missouri Statistics and Data Science graduate admissions',
    source: 'https://stat.missouri.edu/grad/admissions',
    statements: [
      required(
        'Letter of Intent',
        'Explain why you want to pursue graduate study in statistics at the University of Missouri.',
      ),
    ],
    materials: [
      'The online application checklist also lists a résumé or CV and a personal statement.',
    ],
  }),
  published({
    programIds: ['ams-8469'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Iowa Statistics and Actuarial Science admissions process',
    source: 'https://stat.uiowa.edu/graduate/admissions',
    statements: [
      required(
        'Statement of Purpose',
        'The department includes a statement of purpose in its graduate checklist.',
      ),
    ],
    materials: ['Arrange three recommendations from people familiar with your academic work.'],
  }),
  published({
    programIds: ['ams-913'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Connecticut Statistics graduate admissions',
    source: 'https://statistics.uconn.edu/graduate/admissions/',
    statements: [required('Personal Statement', 'Submit a letter describing your career goals.')],
    materials: [
      'Provide three recommendation letters. The department suggests instructors who know you well.',
    ],
  }),
  published({
    programIds: ['ams-613'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Waterloo Statistics and Actuarial Science application FAQ',
    source: 'https://uwaterloo.ca/statistics-and-actuarial-science/graduate-studies/applying',
    statements: [
      {
        title: 'Statement of Interest',
        requirement: 'Listed in the Applicant Portal',
        summary:
          'The department FAQ lists this statement alongside references, résumé and program-specific questions in the Applicant Portal.',
        length: null,
      },
    ],
    supplementalStatus:
      'The department says the required sections open in the Applicant Portal after the application fee is paid. Exact questions remain unverified.',
  }),
  published({
    programIds: ['ams-8632'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Utah Department of Mathematics application instructions',
    source: 'http://www.math.utah.edu/graduate/GraduateInstructions.php',
    statements: [
      required(
        'Personal Statement or Statement of Purpose',
        'Upload your statement in the Additional Materials section. Read the department’s statement guidance before writing it.',
      ),
    ],
    materials: [
      'Arrange three recommendation letters. Recommenders receive upload links from the application.',
    ],
  }),
  published({
    programIds: ['ams-2522'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Tennessee Knoxville Mathematics graduate checklist',
    source: 'https://math.utk.edu/graduate/checklist/',
    statements: [
      required(
        'Statement of Purpose',
        'Include a statement of purpose with the Mathematics graduate application.',
      ),
    ],
    materials: [
      'Include a CV and at least three recommendations from professors who can discuss academic ability and teaching potential.',
    ],
  }),
  published({
    programIds: ['ams-8468', 'ams-920'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Wesleyan Mathematics and Computer Science graduate application instructions',
    source: 'https://www.wesleyan.edu/mathcs/graduate/application.html',
    statements: [
      required(
        'Statement of Purpose',
        'Upload a statement of purpose with the electronic graduate application.',
      ),
    ],
    materials: [
      'Provide three recommendation letters and transcripts of undergraduate and any graduate work.',
    ],
  }),
  published({
    programIds: ['ams-2538', 'ams-84'],
    degrees: ['Doctoral'],
    scope: 'UC Berkeley Mathematics and Applied Mathematics PhD admissions',
    source: 'https://math.berkeley.edu/graduate/admissions',
    statements: [
      required(
        'Statement of Purpose',
        'Discuss mathematical preparation, research interests and questions, and how Berkeley fits your goals.',
        'Typically 1,000–1,500 words or 2–3 single-spaced pages.',
      ),
      required(
        'Personal History Essay',
        'Describe experiences that shaped your decision to pursue graduate study and what you would bring to its academic community.',
        'Typically 500–1,000 words.',
      ),
    ],
    materials: [
      'Upload unofficial transcripts for departmental review. Follow the department’s instructions for reporting undergraduate grades.',
    ],
  }),
  published({
    programIds: ['ams-8811'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Saskatchewan Mathematics and Statistics graduate application FAQ',
    source:
      'https://artsandscience.usask.ca/math/students/graduates/faq-application-procedures.php',
    statements: [
      required(
        'Statement of Research Interests',
        'Describe the mathematical or statistical research areas you want to work in. Rank them if helpful and identify faculty with related work if you wish.',
        '1–3 pages.',
      ),
    ],
  }),
  published({
    programIds: ['ams-2534', 'ams-805'],
    degrees: ['Doctoral'],
    scope: 'Vanderbilt Mathematics PhD admissions',
    source: 'https://as.vanderbilt.edu/math/graduate-admissions/',
    statements: [
      required(
        'Statement of Purpose',
        'Vanderbilt’s Mathematics PhD admissions page lists a statement of purpose. Check the graduate application for wording and length.',
      ),
    ],
  }),
  published({
    programIds: ['ams-8820'],
    degrees: ['Masters'],
    scope: 'University of Illinois Urbana-Champaign Mathematics MS applications',
    source: 'https://math.illinois.edu/admissions/graduate-admissions/apply-ms-programs',
    statements: [
      required(
        'Academic and Personal Statements',
        'Complete the academic and personal statements as directed in the online application.',
      ),
    ],
    materials: [
      'Arrange three letters of recommendation. The department favors references who taught mathematics or supervised research.',
    ],
  }),
  published({
    programIds: ['ams-8820'],
    degrees: ['Doctoral'],
    scope: 'University of Illinois Urbana-Champaign Mathematics PhD application',
    source: 'https://math.illinois.edu/admissions/graduate-admissions/apply-phd-program',
    statements: [
      required(
        'Personal Statement',
        'The Mathematics PhD checklist calls for a personal statement. Follow the current portal’s instructions for its content and length.',
      ),
    ],
    materials: [
      'Provide undergraduate and any applicable graduate transcripts and three letters of recommendation.',
    ],
  }),
  published({
    programIds: ['ams-397'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'North Carolina State Mathematics degree application',
    source: 'https://math.sciences.ncsu.edu/graduate/how-to-apply/',
    statements: [
      required(
        'Personal Statement',
        'Explain your academic and career goals and specific areas of mathematical interest.',
        'At most 2 pages.',
      ),
    ],
    materials: [
      'Upload unofficial transcripts from each college or university and arrange three recommendations.',
    ],
  }),
  published({
    programIds: ['ams-8590'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Iowa Mathematics graduate admissions checklist',
    source: 'https://math.uiowa.edu/graduate/admissions',
    statements: [
      required(
        'Statement of Purpose',
        'The Mathematics checklist lists a statement of purpose. Review the application for instructions about content and length.',
      ),
    ],
    materials: ['Provide coursework information and three letters of recommendation.'],
  }),
  published({
    programIds: ['ams-8514'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Washington University in St. Louis Mathematics MA and PhD checklist',
    source: 'https://math.washu.edu/graduate-application-information',
    statements: [
      required(
        'Statement of Purpose',
        'The department lists a statement of purpose for its Mathematics graduate application.',
      ),
    ],
    materials: ['Provide a curriculum vitae.'],
  }),
  published({
    programIds: ['ams-604', 'ams-922'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Washington State Mathematics and Statistics graduate application',
    source: 'https://math.wsu.edu/graduate-studies/apply-for-admission/',
    statements: [
      required(
        'Personal Statement',
        'Explain why you want graduate study, what areas of mathematics or statistics interest you, your career plans, and how your interests fit the work of specific WSU faculty.',
        '1–2 pages.',
      ),
    ],
    supplementals: [
      required(
        'Faculty Interests',
        'Identify one to four faculty members you might want to work with.',
      ),
    ],
  }),
  published({
    programIds: ['ams-704'],
    degrees: ['Doctoral'],
    scope: 'Emory Mathematics PhD application requirements',
    source: 'https://mathematics.emory.edu/graduate/admissions/index.html',
    statements: [
      required(
        'Statement of Purpose',
        'Briefly explain your academic background, research experience, mathematical interests and plans for graduate study.',
      ),
    ],
    materials: [
      'Submit a résumé or CV outlining relevant education, research and work experience.',
    ],
  }),
  published({
    programIds: ['ams-6264'],
    degrees: ['Masters'],
    scope: 'Georgetown Mathematics and Statistics MS application',
    source: 'https://mathstat.georgetown.edu/ms-mathematics-statistics/admissions/how-to-apply/',
    statements: [
      required(
        'Statement of Purpose',
        'Complete the statement of purpose in Georgetown’s online application for the Mathematics and Statistics MS.',
      ),
    ],
    materials: ['Provide a CV or résumé.'],
  }),
  published({
    programIds: ['ams-6384'],
    degrees: ['Masters', 'Doctoral'],
    scope:
      'Toronto Metropolitan Applied Mathematics MSc and Mathematical Modelling and Methods PhD',
    source: 'https://www.torontomu.ca/math/graduate-studies/admission-requirements/',
    statements: [
      required(
        'Statement of Interest',
        'Explain why you want the degree, what you hope to research, how the program supports your career goals and how prior study or experience prepared you.',
        '500 words.',
      ),
    ],
    materials: ['Provide a CV and at least two recommendations from academic referees.'],
  }),
  published({
    programIds: ['ams-8778'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'UMass Amherst Mathematics and Statistics department graduate admissions checklist',
    source: 'https://www.umass.edu/mathematics-statistics/academics/graduate/how-to-apply',
    statements: [
      required(
        'Personal Statement',
        'Explain your interest in graduate study in mathematics or statistics.',
      ),
    ],
    materials: ['Arrange at least three recommendation letters.'],
  }),
  published({
    programIds: ['ams-752'],
    degrees: ['Masters'],
    scope: 'UMass Amherst Biostatistics MS admissions checklist',
    source:
      'https://www.umass.edu/public-health-sciences/academics/biostatistics/graduate-admissions-biostatistics',
    statements: [
      required(
        'Statement of Purpose',
        'The MS committee uses the statement to assess academic preparation, research involvement and community service.',
      ),
    ],
    materials: [
      'Provide at least three recommendations and follow the listed SOPHAS transcript instructions.',
    ],
  }),
  published({
    programIds: ['ams-752'],
    degrees: ['Doctoral'],
    scope: 'UMass Amherst Biostatistics PhD admissions checklist',
    source:
      'https://www.umass.edu/public-health-sciences/academics/biostatistics/graduate-admissions-biostatistics',
    supplementals: [
      required(
        'Short Essay Responses',
        'The PhD application uses short essays to assess academic preparation, research experience and service. The public admissions page does not reproduce the questions.',
      ),
    ],
    materials: [
      'Provide at least three recommendations and follow the listed SOPHAS transcript instructions.',
    ],
  }),
  published({
    programIds: ['ams-376'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'UNLV Mathematical Sciences graduate degree admissions',
    source: 'https://www.unlv.edu/math/admissions',
    statements: [
      required(
        'Statement of Purpose',
        'Explain why you want graduate study, name your intended specialization if known, and discuss any additional evidence of preparation and fit.',
      ),
    ],
    materials: [
      'Provide at least two recommendation letters from people familiar with your academic record and potential for graduate study.',
    ],
  }),
  published({
    programIds: ['ams-810'],
    degrees: ['Masters'],
    scope: 'University of Nebraska Medical Center Biostatistics MS checklist',
    source: 'https://www.unmc.edu/gradstudies/programs/masters/biostatistics/admissions.html',
    statements: [
      required(
        'Statement of Intent',
        'Describe your interest in and potential contributions to biostatistics, as well as your career objectives.',
        '1 page.',
      ),
    ],
    materials: ['Provide three recommendations, including at least one academic reference.'],
  }),
  published({
    programIds: ['ams-810'],
    degrees: ['Doctoral'],
    scope: 'University of Nebraska Medical Center Biostatistics PhD checklist',
    source: 'https://www.unmc.edu/gradstudies/programs/doctoral/biostatistics/admissions.html',
    statements: [
      required('Statement of Intent', 'Describe your areas of interest and career goals.'),
    ],
    materials: [
      'Upload a résumé or CV and arrange three recommendations, including two from faculty in your previous program.',
    ],
  }),
  published({
    programIds: ['ams-763'],
    degrees: ['Masters'],
    scope: 'University of Wisconsin–La Crosse Applied Statistics admissions',
    source: 'https://www.uwlax.edu/academics/grad/statistics/application-process/',
    statements: [
      required(
        'Personal Statement',
        'Explain why you are interested in the Applied Statistics program and describe your career goals.',
      ),
    ],
    materials: ['Use the applicant dashboard to submit two recommendation requests.'],
  }),
  published({
    programIds: ['ams-313'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'MIT Operations Research SM and PhD application',
    source: 'https://orc.mit.edu/admissions/',
    statements: [
      required(
        'Statement of Objectives',
        'Explain your research experience, what questions motivate you and how you would approach them. Describe your graduate and career goals and name ORC faculty whose work fits your interests.',
        'At most 2 pages, in one document.',
      ),
    ],
    materials: [
      'Upload unofficial transcript PDFs in English and arrange three recommendation letters.',
    ],
  }),
  published({
    programIds: ['ams-8511'],
    degrees: ['Doctoral'],
    scope: 'Rutgers Mathematics PhD application',
    source: 'https://math.rutgers.edu/academics/graduate-program/admissions-grad/848-ph-d-applying',
    statements: [
      required(
        'Statement of Purpose',
        'The Mathematics PhD checklist requires a statement of purpose. Check the application for the prompt and length.',
      ),
    ],
    materials: [
      'Provide three recommendation letters and transcripts. Unofficial transcripts are accepted for initial review.',
    ],
  }),
  published({
    programIds: ['ams-229'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Houston Mathematics department degree application FAQ',
    source: 'https://www.uh.edu/nsm/math/graduate/admissions/faqs/',
    statements: [
      required(
        'Statement of Interests and Goals',
        'Describe your interests and goals for graduate study.',
        '1 page.',
      ),
    ],
    materials: [
      'Upload transcripts and a CV or résumé that includes mathematical work, teaching and awards as applicable.',
      'Provide three recommendation letters. At least one must come from a professional mathematician.',
    ],
  }),
  published({
    programIds: ['ams-422'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of North Texas Mathematics MS and PhD application',
    source: 'https://cos.unt.edu/math/graduate/graduate_applications.html',
    statements: [
      required(
        'Statement of Purpose',
        'Upload a statement of purpose through the Office of Graduate Admissions application.',
      ),
    ],
    materials: [
      'Provide transcripts from previous universities, a CV and three recommendation letters. Check the department page for materials that depend on your degree.',
    ],
  }),
  published({
    programIds: ['ams-318'],
    degrees: ['Doctoral'],
    scope: 'Rutgers School of Public Health PhD checklist',
    source: 'https://sph.rutgers.edu/admissions/apply/application-requirements/phd',
    statements: [
      required(
        'Essay on Statement of Goals',
        'The School of Public Health PhD checklist requires a statement-of-goals essay. The public checklist does not state a prompt or length.',
      ),
    ],
    materials: ['Arrange three recommendation letters.'],
  }),
  published({
    programIds: ['ams-892'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'SMU Computational and Applied Mathematics MS and PhD checklists',
    source: 'https://grad.smu.edu/graduate-studies-in-computational-and-applied-mathematics',
    statements: [
      required(
        'Statement of Purpose',
        'Submit a statement of purpose. The published materials list does not give a prompt or length limit.',
      ),
    ],
    materials: [
      'Upload transcripts for postsecondary study and a résumé. Arrange three recommendation letters.',
    ],
  }),
  published({
    programIds: ['ams-6251'],
    degrees: ['Masters', 'Doctoral', 'Certificate'],
    scope: 'Northeastern College of Science application materials, including Mathematics',
    source: 'https://cos.northeastern.edu/admissions/graduate-programs/how-to-apply/',
    statements: [
      required(
        'Personal Statement',
        'The College of Science lists this for master’s, PhD and graduate certificate applications. Check the Mathematics application for the current prompt.',
      ),
    ],
  }),
  published({
    programIds: ['ams-6729'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'Tulane School of Science and Engineering graduate application instructions',
    source: 'https://sse.tulane.edu/graduate/admissions',
    statements: [
      required(
        'Personal Statement',
        'The school directs applicants to read the personal statement prompt in the application before writing it.',
      ),
    ],
    materials: [
      'Provide recommender contact information. Recommenders upload their own letters using their application links.',
    ],
    supplementalStatus:
      'The university directs applicants to the online application for the prompt.',
  }),
  published({
    programIds: ['ams-7906'],
    degrees: ['Masters'],
    scope: 'Acadia University Mathematics and Statistics MSc instructions',
    source: 'https://www2.acadiau.ca/admissions/graduate-application.html',
    statements: [
      required(
        'Statement of Research Interests',
        'Summarize related research experience, describe the area and topics you want to study, and identify faculty with matching interests. Indicate whether you are seeking an internship.',
      ),
    ],
    materials: [
      'Get an expression of interest from a prospective Acadia supervisor before applying.',
    ],
  }),
  published({
    programIds: ['ams-362'],
    degrees: ['Masters'],
    scope:
      'University of Northern British Columbia Mathematics and Statistics department pre-application instructions',
    source: 'https://www.unbc.ca/mathematics-and-statistics/graduate-student-opportunities',
    statements: [
      {
        title: 'Short Statement of Interests',
        requirement: 'Before Applying',
        summary:
          'The department asks prospective students to send a short statement of interests, CV and transcript to potential supervisors before applying through Graduate Admissions.',
        length: 'Brief; the department does not specify a number of words or pages.',
      },
    ],
  }),
  published({
    programIds: ['ams-8461'],
    degrees: ['Masters', 'Doctoral'],
    scope: 'University of Washington Biostatistics general degree requirements',
    source: 'https://www.biostat.washington.edu/apply/requirements',
    materials: [
      'The general admissions checklist requires three recommendation letters for a complete application. Applicants transitioning internally from the master’s program should follow the separate instructions on the department page.',
    ],
  }),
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
