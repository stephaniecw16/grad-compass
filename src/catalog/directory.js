import { programs } from './catalog.js';

// AMS sometimes treats a school within a university, a campus suffix, or a spelling
// variant as an institution. Use reviewed names for those cases. Separate campuses
// keep separate cards even when they share a university system or a city.
const universityNames = {
  129: 'University of Cincinnati',
  210: 'Georgia Southern University',
  222: 'Harvard University',
  227: 'Lehman College, CUNY',
  240: 'University of Illinois Urbana-Champaign',
  241: 'University of Illinois Urbana-Champaign',
  247: 'Indiana University Bloomington',
  262: 'Johns Hopkins University',
  268: 'University of Kentucky',
  303: 'University of Maryland, College Park',
  307: 'University of Maryland Eastern Shore',
  318: 'Rutgers University–New Brunswick',
  325: 'Miami University, Oxford',
  347: 'University of Missouri',
  348: 'University of Missouri',
  379: 'New York University',
  385: 'University at Albany, State University of New York',
  386: 'New York University',
  427: 'Ohio State University',
  444: 'Penn State University, University Park',
  485: 'Rutgers University–New Brunswick',
  486: 'Rutgers University–New Brunswick',
  510: 'University of South Carolina',
  511: 'University of South Carolina',
  558: 'University of Tennessee, Knoxville',
  559: 'University of Tennessee, Knoxville',
  570: 'University of Texas Permian Basin',
  588: 'Vanderbilt University',
  592: 'Virginia Commonwealth University',
  607: 'Washington University in St. Louis',
  696: 'University of Arizona',
  782: 'Boston University',
  805: 'Vanderbilt University',
  830: 'Columbia University',
  913: 'University of Connecticut',
  980: 'University of North Carolina Wilmington',
  1047: 'University of Alabama',
  2550: 'Ohio State University',
  3836: 'University of California, Irvine',
  6206: 'University of Florida',
  6227: 'University of Kentucky',
  6235: 'Johns Hopkins University',
  6252: 'University of Connecticut',
  8511: 'Rutgers University–New Brunswick',
  8520: 'University at Buffalo–SUNY',
  8528: 'Miami University, Oxford',
  8608: 'University of Akron',
  8820: 'University of Illinois Urbana-Champaign',
  8848: 'University of Connecticut',
};

// These AMS records describe the same program. Keep a single directory entry
// and retain the other IDs for citations, requirements research, and old shortlists.
export const duplicateProgramIds = {
  'ams-53': 'ams-3093', // Bridgewater State Mathematics
  'ams-76': 'ams-719', // CSU Northridge Mathematics
  'ams-94': 'ams-8524', // UC Santa Barbara Statistics and Applied Probability
  'ams-95': 'ams-8571', // UC Merced Applied Mathematics
  'ams-107': 'ams-878', // Cal Poly San Luis Obispo Mathematics
  'ams-188': 'ams-875', // Florida Gulf Coast Mathematics
  'ams-206': 'ams-8499', // Georgia State Mathematics and Statistics
  'ams-220': 'ams-5507', // Hampton Mathematics
  'ams-227': 'ams-2918', // Lehman College Mathematics
  'ams-235': 'ams-6612', // Idaho Mathematics and Statistical Science
  'ams-263': 'ams-8471', // Johns Hopkins Applied Mathematics and Statistics
  'ams-322': 'ams-1002', // Miami Mathematics
  'ams-375': 'ams-941', // New Orleans Mathematics
  'ams-398': 'ams-8586', // UNC Charlotte Mathematics and Statistics
  'ams-436': 'ams-5508', // Oregon State Statistics
  'ams-506': 'ams-2612', // South Alabama Mathematics and Statistics
  'ams-585': 'ams-8616', // Utah State Mathematics and Statistics
  'ams-599': 'ams-8560', // Virginia State Mathematics and Economics
  'ams-604': 'ams-922', // Washington State Mathematics and Statistics
  'ams-614': 'ams-935', // Waterloo Combinatorics and Optimization
  'ams-666': 'ams-379', // NYU Mathematics at Courant
  'ams-894': 'ams-8477', // Waterloo Pure Mathematics
  'ams-934': 'ams-16', // American University Mathematics and Statistics
  'ams-943': 'ams-178', // Eastern Kentucky Mathematics and Statistics
  'ams-959': 'ams-1026', // Temple Mathematics
  'ams-974': 'ams-830', // Columbia Statistics
  'ams-1027': 'ams-2550', // Ohio State Statistics
  'ams-2507': 'ams-8574', // Windsor Mathematics and Statistics
  'ams-2525': 'ams-955', // New Mexico Mathematics and Statistics
  'ams-2528': 'ams-6270', // Stanford Mathematics PhD
  'ams-2920': 'ams-2612', // South Alabama Mathematics and Statistics
  'ams-3084': 'brown-applied', // Brown Applied Mathematics PhD
  'ams-3191': 'ams-1026', // Temple Mathematics
  'ams-6252': 'ams-913', // UConn Statistics at Storrs
  'ams-6265': 'ams-8611', // Queen's Mathematics and Statistics
  'ams-6273': 'ams-9001', // Kentucky Mathematics
  'ams-6319': 'ams-8630', // Fresno State Mathematics
  'ams-8582': 'ams-8580', // Queens College Mathematics MA
  'ams-8612': 'ams-6255', // Maryland College Park Mathematics
};

// The same department can post separate degrees with the same display label.
const programLabels = {
  'ams-1049': 'Applied Mathematics ScM · Current Brown Students',
  'ams-6217': 'Data Science and Statistics',
  'ams-6263': 'Mathematics',
};
const directoryDegrees = { 'ams-1049': ['Masters'] };

function universityKey(name) {
  return name
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/^the\s+/, '')
    .replaceAll('&', ' and ')
    .replace(/\buniv\b/g, 'university')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export const duplicatesByProgram = Map.groupBy(
  programs.filter((program) => Object.hasOwn(duplicateProgramIds, program.id)),
  (program) => duplicateProgramIds[program.id],
);
const schools = new Map();

for (const program of programs) {
  if (Object.hasOwn(duplicateProgramIds, program.id)) continue;
  const preferredName = universityNames[program.ams.amsId];
  const name = preferredName || program.ams.institution;
  const key = universityKey(name);
  if (!schools.has(key)) schools.set(key, { key, name, programs: [] });
  const school = schools.get(key);
  if (preferredName || /\bUniv\b/.test(school.name)) school.name = name;
  school.programs.push({
    program,
    title: programLabels[program.id] || program.title,
    degrees: directoryDegrees[program.id] || program.degrees,
    duplicates: duplicatesByProgram.get(program.id) || [],
  });
}

export const directorySchools = [...schools.values()];
