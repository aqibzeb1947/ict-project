/* Horizon Travels - booking form validation and live preview (Phase 3) */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bookingForm');
  if (!form) return;
  const fields = ['name', 'email', 'destination', 'date', 'travellers', 'message'];
  const byId = (id) => document.getElementById(id);
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  byId('date').min = localToday;

  // Feature 3: live character counter and booking summary preview.
  const updatePreview = () => {
    const destination = byId('destination').value;
    const travellers = byId('travellers').value;
    byId('previewText').textContent = destination && travellers
      ? `${destination} for ${travellers} traveller(s). Choose a travel date to complete your preview.`
      : 'Select a destination and number of travellers to preview your trip.';
  };
  byId('message').addEventListener('input', () => {
    byId('messageCount').textContent = byId('message').value.length;
  });
  ['destination', 'travellers', 'date'].forEach(id => byId(id).addEventListener('input', updatePreview));

  const showError = (id, message) => {
    const input = byId(id);
    const error = byId(id + 'Error');
    if (error) error.textContent = message;
    if (input) {
      input.classList.toggle('invalid', Boolean(message));
      input.setAttribute('aria-invalid', String(Boolean(message)));
    }
    return !message;
  };
  const validate = () => {
    let valid = true;
    const name = byId('name').value.trim();
    const email = byId('email').value.trim();
    const destination = byId('destination').value;
    const date = byId('date').value;
    const travellersText = byId('travellers').value;
    const travellers = Number(travellersText);
    const message = byId('message').value;
    valid = showError('name', name.length < 2 ? 'Enter at least 2 characters.' : name.length > 60 ? 'Name must be 60 characters or fewer.' : '') && valid;
    // Practical email format check; browser type=email adds a second validation layer.
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
    valid = showError('email', !emailOK ? 'Enter a valid email address (maximum 254 characters).' : '') && valid;
    valid = showError('destination', !destination ? 'Please choose a destination.' : '') && valid;
    valid = showError('date', !date ? 'Please select a travel date.' : date < localToday ? 'Travel date cannot be in the past.' : '') && valid;
    valid = showError('travellers', !travellersText || !Number.isInteger(travellers) || travellers < 1 || travellers > 20 ? 'Enter a whole number from 1 to 20.' : '') && valid;
    valid = showError('message', message.length > 500 ? 'Message must be 500 characters or fewer.' : '') && valid;
    return valid;
  };

  fields.forEach(id => {
    byId(id).addEventListener('blur', validate);
    byId(id).addEventListener('input', () => {
      if (byId(id).classList.contains('invalid')) validate();
    });
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    byId('formStatus').textContent = '';
    if (!validate()) {
      byId('formStatus').textContent = 'Please correct the highlighted fields and submit again.';
      const firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    // No network request is made. This is a front-end demonstration only.
    byId('formStatus').textContent = 'Your enquiry passed validation. This demo does not send or store it; contact the agency directly to book.';
    form.reset();
    byId('messageCount').textContent = '0';
    updatePreview();
    fields.forEach(id => showError(id, ''));
  });
});
