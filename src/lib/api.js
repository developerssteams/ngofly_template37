/**
 * The one place where forms leave the browser.
 *
 * With VITE_FORM_ENDPOINT empty (see .env.example) nothing is sent and the form shows a demo message.
 * Set it to your own API / form service URL to receive the contact, membership and newsletter forms.
 */
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';

export async function submitForm(kind, form) {
  if (!ENDPOINT) return { demo: true };

  const data = new FormData(form);
  data.append('form', kind);

  const response = await fetch(ENDPOINT, { method: 'POST', body: data });
  if (!response.ok) throw new Error('The form could not be sent.');
  return { demo: false };
}
