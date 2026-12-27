/**
 * Conquer 360 — Lead Form Validation & Submission
 * Supports First/Last Name underline fields on #DC72F9 Let's Talk section
 */

(() => {
  'use strict';

  const form = document.getElementById('conquer-lead-form') || document.querySelector('[data-lead-form]');
  if (!form) return;

  const submitBtn = document.getElementById('lead-submit-btn') || form.querySelector('button[type="submit"]');
  const statusEl = document.getElementById('lead-form-status') || form.querySelector('[data-form-status]');

  const clearErrors = () => {
    form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    form.querySelectorAll('.form-error').forEach((el) => {
      el.textContent = '';
    });
    if (statusEl) {
      statusEl.className = 'form-status';
      statusEl.textContent = '';
    }
  };

  const setFieldError = (fieldName, message) => {
    const input = form.querySelector(`[name="${fieldName}"]`);
    const errorSpan = form.querySelector(`[data-error-for="${fieldName}"]`);
    if (input) input.classList.add('is-invalid');
    if (errorSpan) errorSpan.textContent = message;
  };

  const showStatus = (type, message) => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = `form-status is-visible form-status--${type}`;
  };

  const validateClientSide = (data) => {
    const errors = {};
    const fullName = (data.get('full_name') || data.get('first_name') || data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const phone = (data.get('phone') || '').toString().trim();
    const goals = (data.get('goals') || data.get('message') || '').toString().trim();

    if (fullName.length < 2) {
      const nameKey = form.querySelector('[name="full_name"]') ? 'full_name' : (form.querySelector('[name="first_name"]') ? 'first_name' : 'name');
      errors[nameKey] = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid work email.';
    }
    if (form.querySelector('[name="phone"][required]') && phone.length < 7) {
      errors.phone = 'Please enter your phone number.';
    }
    if (goals.length < 5) {
      const goalKey = form.querySelector('[name="goals"]') ? 'goals' : 'message';
      errors[goalKey] = 'Please share your business goals.';
    }

    return errors;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();

    const formData = new FormData(form);
    const clientErrors = validateClientSide(formData);

    if (Object.keys(clientErrors).length > 0) {
      Object.entries(clientErrors).forEach(([key, msg]) => setFieldError(key, msg));
      showStatus('error', 'Please review the highlighted fields and try again.');
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if ((formData.get('website_url') || '').toString().trim() !== '') {
      showStatus('success', 'Thank you! Your proposal request has been received.');
      form.reset();
      return;
    }

    const actionUrl = (form.getAttribute('action') || '').trim();
    const firstName = (formData.get('full_name') || formData.get('first_name') || formData.get('name') || '').toString().trim();

    if (!actionUrl || actionUrl === '#') {
      showStatus(
        'success',
        `Thanks, ${firstName}! Your proposal request has been received. A senior strategist will reach out within 1 business day.`
      );
      form.reset();
      return;
    }

    const originalLabel = submitBtn ? submitBtn.textContent : 'Submit';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const response = await fetch(actionUrl, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        if (result.errors && typeof result.errors === 'object') {
          Object.entries(result.errors).forEach(([key, msg]) => setFieldError(key, msg));
        }
        showStatus('error', result.message || 'Unable to submit right now. Please try again.');
      } else {
        showStatus('success', result.message || 'Thank you! Your proposal request has been received.');
        form.reset();
      }
    } catch (_err) {
      showStatus('error', 'Network error while submitting. Please email hello@conquer-360.com.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });
})();
