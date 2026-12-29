import { departmentInfo } from '../catalog/department-info.js';
import { html, sourceLink } from './markup.js';

const kinds = {
  department: 'Department Contact',
  program: 'Program Contact',
  college: 'College Office',
  'graduate-school': 'Graduate School',
  'ams-listed': 'AMS Contact',
};

export function contactSummary(program) {
  const info = departmentInfo(program);
  const contacts = info.contacts.map(
    (contact) => `<div class="department-contact">
      <p><strong>${html(contact.label)}</strong></p>
      <p><a href="mailto:${encodeURIComponent(contact.email)}">${html(contact.email)}</a></p>
      <p class="quiet">${html(kinds[contact.kind] || 'University Contact')} · ${sourceLink(contact.source, 'Contact Source')}</p>
      <p class="quiet">${contact.status === 'university' ? 'University Source' : 'AMS Reported'} · Checked ${html(contact.checkedOn)}</p>
    </div>`,
  );
  if (info.phones.length) {
    contacts.push(
      `<p>Phone · ${info.phones.map(html).join(' · ')}</p><p class="quiet">${sourceLink(info.source, 'AMS Contact Source')}</p>`,
    );
  }
  return contacts.length
    ? contacts.join('')
    : `<p class="quiet">No email or phone listed. ${sourceLink(info.source, 'Open the AMS Listing')}</p>`;
}

export function departmentPanel(program) {
  const info = departmentInfo(program);
  return `<section class="panel department-panel" aria-label="Department Websites and Contacts">
    <h3>Department Websites and Contacts</h3>
    <div class="research-columns">
      <section>
        <h4>Websites</h4>
        ${info.departmentWebsite ? `<p>${sourceLink(info.departmentWebsite, 'Department Website')}</p>` : ''}
        ${info.admissionsWebsite ? `<p>${sourceLink(info.admissionsWebsite, 'Admissions Website')}</p>` : ''}
        <p>${sourceLink(info.source, 'AMS Program Listing')}</p>
        <p class="quiet">Links checked ${html(info.checkedOn)}</p>
      </section>
      <section><h4>Whom to Contact</h4>${contactSummary(program)}</section>
    </div>
  </section>`;
}

export function departmentCardLinks(program) {
  const info = departmentInfo(program);
  return info.departmentWebsite
    ? `<p class="quiet">${sourceLink(info.departmentWebsite, 'Department Website')}</p>`
    : '';
}
