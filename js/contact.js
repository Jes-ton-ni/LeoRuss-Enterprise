/* ===========================================================
   Leoruss Water Treatment and Supply Services — js/contact.js
   Contact page: accessible validation and a mailto fallback for
   the inquiry form. There is no backend: submitting prepares an
   email to leorussbuilders2022@gmail.com in the visitor's email
   app, and the visitor must review and send it.
   =========================================================== */

const CONTACT_EMAIL = 'leorussbuilders2022@gmail.com';

function buildInquiryEmail(data) {
  const name = String(data.name || '').trim();
  const email = String(data.email || '').trim();
  const phone = String(data.phone || '').trim();
  const subject = String(data.subject || '').trim();
  const message = String(data.message || '').trim();

  const subjectText = 'Leoruss Water Treatment and Supply Services – Inquiry: ' + (subject || 'Website Inquiry');
  const body = [
    'Hello Leoruss Water Treatment and Supply Services,',
    '',
    'Name: ' + name,
    'Email: ' + email,
    'Phone: ' + (phone || '(not provided)'),
    'Subject: ' + (subject || '(no subject)'),
    '',
    'Message:',
    message,
    '',
    '—',
    'Sent from the Leoruss Water Treatment and Supply Services website inquiry form.'
  ].join('\n');

  const mailto = 'mailto:' + CONTACT_EMAIL +
    '?subject=' + encodeURIComponent(subjectText) +
    '&body=' + encodeURIComponent(body);

  return { mailto, subjectText, body };
}

function buildInquiryMailto(data) {
  return buildInquiryEmail(data).mailto;
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('contact-status');

  const fields = {
    name: { input: document.getElementById('contact-name'), error: document.getElementById('contact-name-error') },
    email: { input: document.getElementById('contact-email'), error: document.getElementById('contact-email-error') },
    phone: { input: document.getElementById('contact-phone'), error: document.getElementById('contact-phone-error') },
    subject: { input: document.getElementById('contact-subject'), error: document.getElementById('contact-subject-error') },
    message: { input: document.getElementById('contact-message'), error: document.getElementById('contact-message-error') }
  };

  // Allow service links such as contact?subject=Pool%20Equipment%20Advice
  // to pre-fill the subject field with a suggested topic.
  try {
    const presetSubject = new URLSearchParams(window.location.search).get('subject');
    if (presetSubject && fields.subject.input && !fields.subject.input.value) {
      fields.subject.input.value = presetSubject.trim().slice(0, 120);
    }
  } catch (error) {
    /* Ignore URL parsing errors. */
  }

  function validateField(key) {
    const value = fields[key].input.value.trim();
    if (key === 'name') {
      if (!value) return 'Enter your full name.';
      if (value.length < 2) return 'Enter at least 2 characters for your name.';
    }
    if (key === 'email') {
      if (!value) return 'Enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address, such as name@example.com.';
    }
    if (key === 'phone' && value) {
      const digits = value.replace(/\D/g, '');
      const validCharacters = /^[0-9+().\-\s]+$/.test(value);
      if (!validCharacters || digits.length < 7 || digits.length > 15) {
        return 'Enter a valid phone number, or leave this field blank.';
      }
    }
    if (key === 'subject') {
      if (!value) return 'Enter a subject for your inquiry.';
    }
    if (key === 'message') {
      if (!value) return 'Enter your message.';
      if (value.length < 10) return 'Please include a little more detail (at least 10 characters).';
    }
    return '';
  }

  function setFieldError(key, message) {
    const field = fields[key];
    field.input.setAttribute('aria-invalid', 'true');
    field.error.textContent = message;
    const wrapper = field.input.closest('.contact-form-field');
    if (wrapper) wrapper.classList.add('has-error');
  }

  function clearFieldError(key) {
    const field = fields[key];
    field.input.removeAttribute('aria-invalid');
    field.error.textContent = '';
    const wrapper = field.input.closest('.contact-form-field');
    if (wrapper) wrapper.classList.remove('has-error');
  }

  function clearStatus() {
    if (!status) return;
    status.replaceChildren();
    status.classList.remove('is-visible');
  }

  function showPreparedStatus(mailto) {
    if (!status) return;
    clearStatus();
    const first = document.createElement('p');
    first.textContent = 'Your email app should now open with your inquiry filled in. Please review the message and press Send in your email app.';

    const second = document.createElement('p');
    second.className = 'contact-status-fallback';
    second.append('If your email app did not open, ');
    const link = document.createElement('a');
    link.href = mailto;
    link.textContent = 'open the prepared email';
    second.append(link, ' or email us directly at ');
    const direct = document.createElement('a');
    direct.href = 'mailto:' + CONTACT_EMAIL;
    direct.textContent = CONTACT_EMAIL;
    second.append(direct, '.');

    status.append(first, second);
    status.classList.add('is-visible');
    status.focus({ preventScroll: true });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    let firstInvalid = null;

    Object.keys(fields).forEach(key => {
      const message = validateField(key);
      if (message) {
        setFieldError(key, message);
        if (!firstInvalid) firstInvalid = fields[key].input;
      } else {
        clearFieldError(key);
      }
    });

    if (firstInvalid) {
      clearStatus();
      firstInvalid.focus();
      return;
    }

    const data = {
      name: fields.name.input.value,
      email: fields.email.input.value,
      phone: fields.phone.input.value,
      subject: fields.subject.input.value,
      message: fields.message.input.value
    };
    const { mailto } = buildInquiryEmail(data);
    showPreparedStatus(mailto);
    window.location.href = mailto;
  });

  Object.keys(fields).forEach(key => {
    fields[key].input.addEventListener('input', () => {
      if (fields[key].input.getAttribute('aria-invalid') === 'true') {
        const message = validateField(key);
        if (message) setFieldError(key, message);
        else clearFieldError(key);
      }
      clearStatus();
    });
  });

  form.addEventListener('reset', () => {
    Object.keys(fields).forEach(clearFieldError);
    clearStatus();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});
