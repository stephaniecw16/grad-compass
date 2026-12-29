import { html, sourceLink } from '../markup.js';

const profiles = [
  {
    name: 'Katherine Johnson',
    field: 'Spaceflight',
    summary:
      'At NASA, Johnson calculated flight trajectories and checked the orbital calculations for John Glenn’s first trip around Earth.',
    biography: 'https://www.nasa.gov/centers-and-facilities/langley/katherine-johnson-biography/',
    image: new URL('./katherine-johnson.webp', import.meta.url).href,
    imageSource: 'https://commons.wikimedia.org/wiki/File:Katherine_Johnson_1983.jpg',
    credit: 'NASA',
    license: 'U.S. public domain',
  },
  {
    name: 'Ingrid Daubechies',
    field: 'Imaging and Signals',
    summary:
      'Daubechies developed wavelets that help represent fine details at different scales. Her work has applications in image compression and digital imaging.',
    biography: 'https://today.duke.edu/2025/01/ingrid-daubechies-awarded-national-medal-science',
    image: new URL('./ingrid-daubechies.webp', import.meta.url).href,
    imageSource:
      'https://commons.wikimedia.org/wiki/File:Ingrid_Daubechies_ICM_2018_(42687401960)_(cropped).jpg',
    credit: 'Rodrigo Leão / R2 / ICM 2018',
    license: 'Public Domain Mark 1.0',
  },
  {
    name: 'Cathy O’Neil',
    field: 'Data and Society',
    summary:
      'O’Neil moved from mathematics research to finance and data science. Her work on algorithm audits examines how models can affect people’s lives.',
    biography: 'https://mathbabe.org/about/',
    image: new URL('./cathy-oneil.webp', import.meta.url).href,
    imageSource: 'https://commons.wikimedia.org/wiki/File:Cathy_O%27Neil_at_Google_Cambridge.jpg',
    credit: 'GRuban',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
];

export function careerProfiles(siamUrl) {
  return `<section id="outcome-stories" class="outcome-section outcome-profiles" aria-labelledby="outcome-profiles-title">
    <div class="outcome-section-heading"><h3 id="outcome-profiles-title">Mathematics at Work</h3></div>
    <div class="outcome-profile-grid">
      ${profiles
        .map(
          (profile) => `<article class="outcome-profile">
        <img src="${html(profile.image)}" alt="" width="600" height="540" loading="lazy" decoding="async">
        <div class="outcome-profile-copy">
          <p class="outcome-profile-field">${html(profile.field)}</p>
          <h4>${html(profile.name)}</h4>
          <p>${html(profile.summary)}</p>
          <p>${sourceLink(profile.biography, 'Read About ' + profile.name)}</p>
          <p class="outcome-photo-credit">${sourceLink(profile.imageSource, 'Photo by ' + profile.credit)} · ${profile.licenseUrl ? sourceLink(profile.licenseUrl, profile.license) : html(profile.license)} · Cropped</p>
        </div>
      </article>`,
        )
        .join('')}
    </div>
    <div class="outcome-more-profiles">${sourceLink(siamUrl, 'Browse More Career Profiles from SIAM')}</div>
  </section>`;
}
