/* ===========================================================
   Leoruss Water Treatment and Supply Services — js/contact.js
   Contact page: validation and mailto fallback for the contact
   form. No backend: submitting opens the user's email client
   with a pre-filled message to leorussbuilders2022@gmail.com.
   =========================================================== */

const CONTACT_EMAIL = 'leorussbuilders2022@gmail.com';

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = (data.get('name') || '').trim();
    const email = (data.get('email') || '').trim();
    const phone = (data.get('phone') || '').trim();
    const subject = (data.get('subject') || '').trim();
    const message = (data.get('message') || '').trim();

    if (!name) {
      alert('Please enter your name.');
      form.querySelector('[name="name"]').focus();
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      form.querySelector('[name="email"]').focus();
      return;
    }

    const subjectText = 'Leoruss Water Treatment and Supply Services – Inquiry' + (subject ? ': ' + subject : '');
    const body = [
      'Name: ' + name,
      'Phone: ' + (phone || '(not provided)'),
      'Email: ' + email,
      'Subject: ' + (subject || '(no subject)'),
      '',
      message,
      '',
      '—',
      'Message sent via the Leoruss Water Treatment and Supply Services website.'
    ].join('\n');

    const mailto = 'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent(subjectText) +
      '&body=' + encodeURIComponent(body);
    window.location.href = mailto;

    const status = document.getElementById('contact-status');
    if (status) status.textContent = 'Your message has been prepared in your email client. Please review and send it.';
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});
