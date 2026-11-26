/* Separate Clarity / legacy iPhone launch lists. No storage or auto-retry. */
(() => {
  'use strict';
  const form = document.querySelector('#waitlist');
  if (!form) return;
  // Missing data attribute preserves the original iPhone form contract.
  const source = form.dataset.waitlistSource || 'iphone';
  const legacy = source === 'iphone';
  const email = form.elements.email;
  const consent = form.elements.consent;
  const submit = form.querySelector('button[type=submit]');
  const status = document.querySelector('#form-status');
  const availability = document.querySelector('#availability-note');
  const emailHelp = document.querySelector('#email-help');
  const consentHelp = document.querySelector('#consent-help');
  let pending = false;
  let complete = false;
  const touched = new Set();
  const timeoutMs = 12000;

  function endpoint() {
    if (!['clarity', 'iphone'].includes(source) || (legacy && !consent)) return null;
    const base = legacy ? window.CLARITY_CONFIG?.waitlistApiBase : window.CLARITY_CONFIG?.launchWaitlistApiBase;
    if (typeof base !== 'string' || !base.trim()) return null;
    try {
      const url = new URL(base.trim());
      const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
      if (url.protocol !== 'https:' && !(url.protocol === 'http:' && local)) return null;
      if (url.username || url.password || url.search || url.hash) return null;
      return url.href.replace(/\/+$/, '') + '/v1/waitlist';
    } catch { return null; }
  }
  if (availability) {
    availability.textContent = endpoint()
      ? 'Your email is used only for Clarity’s iPhone launch notifications.'
      : 'The waitlist is unavailable. Please check back later.';
  }

  function show(kind, heading, message = '') {
    status.dataset.kind = kind;
    status.replaceChildren();
    if (legacy) {
      const title = document.createElement('strong');
      title.textContent = heading;
      status.append(title, document.createTextNode(message));
    } else {
      status.textContent = heading + (message ? ' ' + message : '');
    }
    status.hidden = false;
  }
  function validateEmail() {
    const value = email.value.trim();
    const valid = value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && email.validity.valid;
    email.setAttribute('aria-invalid', String(!valid));
    emailHelp.classList.toggle('error', !valid);
    emailHelp.hidden = !legacy && valid;
    emailHelp.textContent = valid
      ? (legacy ? 'Only iPhone launch notifications. No general newsletter.' : '')
      : 'Enter a valid email address, such as you@example.com.';
    return valid;
  }
  function validateConsent() {
    if (!legacy) return true; // Intentional root submit accepts its adjacent statement.
    const valid = consent.checked;
    consent.setAttribute('aria-invalid', String(!valid));
    consentHelp.classList.toggle('error', !valid);
    consentHelp.textContent = valid ? 'You can ask us to remove your email at any time.' : 'Tick the box to agree to iPhone launch notifications.';
    return valid;
  }
  const fields = [[email, validateEmail]];
  if (legacy) fields.push([consent, validateConsent]);
  for (const [field, validate] of fields) {
    field.addEventListener('blur', () => { if (pending || complete) return; touched.add(field); validate(); });
    field.addEventListener('input', () => {
      if (pending || complete) return;
      if (touched.has(field)) validate();
      status.replaceChildren();
    });
  }
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (pending || complete) return;
    touched.add(email);
    if (legacy) touched.add(consent);
    const validEmail = validateEmail();
    const validConsent = validateConsent();
    if (!validEmail || !validConsent) {
      // Root field error is sufficient; do not repeat it in a second status box.
      if (legacy) show('error', 'Check the form', 'Correct the highlighted field before joining.');
      else status.replaceChildren();
      (validEmail ? consent : email).focus();
      return;
    }
    const target = endpoint();
    if (!target) {
      show('error', 'Waitlist unavailable.', 'Your email has not been sent. Try again later.');
      return;
    }
    const payload = { email: email.value.trim(), source, consent: true, website: form.elements.website.value };
    pending = true;
    submit.disabled = true;
    email.readOnly = true;
    if (legacy) consent.disabled = true;
    submit.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.replaceChildren();
    const controller = new AbortController();
    let timer;
    try {
      const request = (async () => {
        const response = await fetch(target, {
          method: 'POST', mode: 'cors', credentials: 'omit', cache: 'no-store', redirect: 'error',
          referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload), signal: controller.signal
        });
        if (response.status === 429) throw new Error('rate-limit');
        if (response.status !== 200) throw new Error('not-accepted');
        const body = await response.json();
        if (!body || body.accepted !== true) throw new Error('not-accepted');
      })();
      const timeout = new Promise((_, reject) => {
        // Race bounds headers AND body, even if a fetch implementation ignores abort.
        timer = setTimeout(() => { controller.abort(); reject(new Error('timeout')); }, timeoutMs);
      });
      await Promise.race([request, timeout]);
      complete = true;
      // Never echo or persist an address. New and existing entries look identical.
      email.value = '';
      form.elements.website.value = '';
      email.disabled = true;
      if (legacy) consent.disabled = true;
      submit.textContent = 'Joined';
      show('success', 'You’re on the list', legacy ? 'We’ll email only about Clarity’s iPhone launch.' : '');
    } catch (error) {
      if (error.message === 'rate-limit') {
        show('error', 'Please try again later.', 'Your signup is not confirmed.');
      } else {
        show('error', 'Signup not confirmed.', 'Try again; you won’t join twice.');
      }
    } finally {
      clearTimeout(timer);
      pending = false;
      form.removeAttribute('aria-busy');
      if (!complete) {
        email.readOnly = false;
        if (legacy) consent.disabled = false;
        submit.disabled = false;
        submit.textContent = 'Try again';
      }
    }
  });
  // Native submission stays disabled if this script cannot initialize.
  submit.disabled = false;
})();
