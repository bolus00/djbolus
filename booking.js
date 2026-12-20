const bookingForm = document.querySelector('#trillium-booking-form');
const bookingButton = bookingForm.querySelector('button[type="submit"]');
const bookingLabel = bookingButton.querySelector('.booking-button-label');
const bookingStatus = bookingForm.querySelector('.form-status');
const bookingFallback = bookingForm.querySelector('.booking-fallback');
let bookingInFlight = false;

function setBookingStatus(state, message) {
  bookingStatus.dataset.state = state;
  bookingStatus.textContent = message;
  bookingFallback.hidden = state !== 'error';
}

bookingForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (bookingInFlight || !bookingForm.reportValidity()) return;

  bookingInFlight = true;
  bookingButton.disabled = true;
  bookingButton.setAttribute('aria-busy', 'true');
  bookingLabel.textContent = 'SENDING…';
  setBookingStatus('sending', 'Sending your booking request. Please wait…');

  const data = Object.fromEntries(new FormData(bookingForm));
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const endpoint = new URL(bookingForm.action);
    endpoint.pathname = `/ajax${endpoint.pathname}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone || 'Not provided',
        'event date': data.date || 'Not specified',
        location: data.location || 'Not specified',
        'event type': data.event || 'Not specified',
        details: data.details,
        _subject: `New Trillium booking inquiry — ${data.name}`,
        _cc: data._cc,
        _template: data._template,
        _honey: data._honey
      })
    });

    if (!response.ok) throw new Error(`Booking service HTTP ${response.status}`);
    const result = await response.json();
    if (result.success !== true && result.success !== 'true') {
      console.warn('Booking service declined the submission.');
      const needsActivation = /activat/i.test(String(result.message || ''));
      setBookingStatus('error', needsActivation
        ? 'The booking service is temporarily unavailable. Your details have been preserved.'
        : 'Your request could not be submitted. Your details have been preserved. Please try again or contact us directly.');
      return;
    }

    bookingForm.reset();
    setBookingStatus('success', 'Thank you. Your booking request has been submitted successfully.');
  } catch (error) {
    console.warn('Booking submission could not be confirmed:', error.name);
    setBookingStatus('error', controller.signal.aborted
      ? 'The booking service took too long to respond. Delivery could not be confirmed. Your details are still here. Please contact us before retrying.'
      : 'We could not confirm your booking request. Your details are still here. Please contact us or try again.');
  } finally {
    clearTimeout(timeout);
    bookingInFlight = false;
    bookingButton.disabled = false;
    bookingButton.removeAttribute('aria-busy');
    bookingLabel.textContent = 'SEND BOOKING REQUEST';
  }
});
