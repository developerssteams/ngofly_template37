import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { submitForm } from './api';
import campaigns from '../data/campaigns';

/** Show a message at the top of a form. type: "notice" (neutral) or "alert" (error). */
function showNote(form, text, type = 'notice') {
  let box = form.querySelector('[data-form-note]');
  if (!box) {
    box = document.createElement('p');
    box.setAttribute('data-form-note', '');
    box.setAttribute('role', 'status');
    form.insertBefore(box, form.firstChild);
  }
  box.className = type;
  box.textContent = text;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

const SUCCESS = {
  contact: 'Thank you. Your message has been sent and our team will get back to you.',
  membership: 'Thank you. Your membership request has been received.',
  newsletter: 'Thank you for subscribing.',
  profile: 'Your details have been saved.',
};

/**
 * One submit handler for every form on the site: <form onSubmit={onSubmit}>.
 * It looks at the form to decide what to do (login steps, logout, donation, or a plain form).
 */
export function useFormHandler() {
  const navigate = useNavigate();
  const auth = useAuth();

  return useCallback(
    async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const actionField = form.querySelector('input[name="action"]');
      const action = actionField ? actionField.value : '';

      /* ---- Donor login, step 1: email or mobile ---- */
      if (action === 'send') {
        const contact = form.querySelector('input[name="contact"]').value.trim();
        const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact) || /^[6-9][0-9]{9}$/.test(contact);
        if (!valid) {
          showNote(form, 'Enter a valid email address or 10-digit mobile number.', 'alert');
          return;
        }
        // TODO: ask your API to send the 6-digit code to this contact.
        auth.sendCode(contact);
        navigate('/login/verify');
        return;
      }

      /* ---- Donor login, step 2: the 6-digit code ---- */
      if (action === 'verify') {
        const code = Array.from(form.querySelectorAll('[data-otp] input')).map((input) => input.value).join('');
        if (!/^[0-9]{6}$/.test(code)) {
          showNote(form, 'Enter the 6-digit code.', 'alert');
          return;
        }
        // TODO: check the code with your API. Until then any 6 digits are accepted.
        auth.verifyCode();
        navigate('/dashboard');
        return;
      }

      if (action === 'change') {
        auth.changeContact();
        navigate('/login');
        return;
      }

      if (form.hasAttribute('data-logout')) {
        auth.logout();
        navigate('/login');
        return;
      }

      /* ---- Campaign page: "Your gift" -> donation summary ---- */
      if (form.hasAttribute('data-checkout')) {
        const root = form.closest('[data-campaign]');
        const field = (name) => (form.querySelector('[name="' + name + '"]') || { value: '' }).value.trim();
        const slugField = form.querySelector('input[name="campaign"]');
        const slug = slugField ? slugField.value : window.location.pathname.split('/').pop();
        const campaign = campaigns.find((item) => item.slug === slug);
        const quantities = JSON.parse(root.querySelector('[data-field-items]').value || '{}');
        const extra = Math.max(0, Math.floor(Number(root.querySelector('[data-field-amount]').value) || 0));
        const lines = [];
        let total = 0;

        root.querySelectorAll('[data-kit]').forEach((kit) => {
          const qty = quantities[kit.dataset.id] || 0;
          if (qty > 0) {
            lines.push({ label: qty + ' × ' + kit.dataset.name, value: qty * Number(kit.dataset.price) });
            total += qty * Number(kit.dataset.price);
          }
        });
        if (extra > 0) {
          lines.push({ label: 'Donation amount', value: extra });
          total += extra;
        }

        const name = field('name');
        const email = field('email');
        const phone = field('phone');
        const anonymousBox = form.querySelector('[name="anonymous"]');

        if (!name) return showNote(form, 'Please enter your name.', 'alert');
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return showNote(form, 'Please enter a valid email address.', 'alert');
        if (!/^[0-9+\-\s]{10,15}$/.test(phone)) return showNote(form, 'Please enter a valid mobile number.', 'alert');
        if (total <= 0) return showNote(form, 'Please add a kit or an amount to donate.', 'alert');

        // TODO (payment gateway): create the order with your gateway here instead of opening the summary page.
        navigate('/donate', {
          state: { slug, title: campaign ? campaign.title : '', lines, total, name, email, phone, anonymous: !!(anonymousBox && anonymousBox.checked) },
        });
        return;
      }

      /* ---- Every other form: contact, membership, newsletter, profile ---- */
      const kind = form.dataset.form || 'form';

      if (kind === 'membership') {
        const photo = form.querySelector('input[type="file"]');
        const file = photo && photo.files[0];
        if (file && (!/^image\/(jpeg|png)$/.test(file.type) || file.size > 2 * 1024 * 1024)) {
          showNote(form, 'Please upload a JPG or PNG photo of up to 2 MB.', 'alert');
          return;
        }
      }

      try {
        const result = await submitForm(kind, form);
        if (result.demo) {
          showNote(form, 'Demo mode: nothing was sent. Connect this form in src/lib/api.js to receive it.');
        } else {
          showNote(form, SUCCESS[kind] || 'Thank you. Your details have been sent.');
          form.reset();
        }
      } catch (error) {
        showNote(form, 'Something went wrong. Please try again.', 'alert');
      }
    },
    [navigate, auth]
  );
}
