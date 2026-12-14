/**
 * Conquer 360 — Lead Form Validation & Submission
 * Supports both static staging preview (action="#") and PHP API endpoint.
 */

(() => {
  'use strict';

  const form = document.getElementById('conquer-lead-form');
  if (!form) return;

  const submitBtn = document.getElementById('lead-submit-btn');
  const statusEl = document.getElementById('lead-form-status');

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
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const service = (data.get('service') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    if (name.length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid work email address.';
    }
    if (!service) {
      errors.service = 'Please select a primary area of interest.';
    }
    if (message.length < 10) {
      errors.message = 'Please share a brief overview of your project (at least 10 characters).';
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

    // Honeypot check
    if ((formData.get('website_url') || '').toString().trim() !== '') {
      showStatus('success', 'Thank you! Your proposal request has been received.');
      form.reset();
      return;
    }

    const actionUrl = (form.getAttribute('action') || '').trim();
    const name = (formData.get('name') || '').toString().trim();
    const service = (formData.get('service') || '').toString().trim();

    // Static staging mode (no backend endpoint configured)
    if (!actionUrl || actionUrl === '#') {
      showStatus(
        'success',
        `Thanks, ${name}! Your proposal request for ${service} is validated (staging preview).`
      );
      form.reset();
      return;
    }

    const originalLabel = submitBtn ? submitBtn.textContent : 'Send Proposal Request';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const response = await fetch(actionUrl, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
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
      showStatus('error', 'Network error while submitting. Please try again or email hello@conquer-360.com.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });
})();
