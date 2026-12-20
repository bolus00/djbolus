document.querySelector('#year').textContent = new Date().getFullYear();

// Build each release from the shared card template and the release catalog.
const releaseGallery = document.querySelector('#original-productions');
const releaseTemplate = document.querySelector('#release-card-template');

function renderRelease(release) {
  const card = releaseTemplate.content.cloneNode(true);
  const cover = card.querySelector('.release-cover');
  const image = cover.querySelector('img');
  const links = Object.entries(release.links || {}).filter(([, url]) => url);

  if (links.length) {
    const [platform, url] = links[0];
    cover.href = url;
    cover.setAttribute('aria-label', `Listen to ${release.title} on ${platform}`);
  }
  image.src = release.artwork;
  image.alt = `${release.title} cover artwork`;
  card.querySelector('h3').textContent = release.title;

  for (const field of ['artists', 'label', 'genre']) {
    const element = card.querySelector(`.release-${field}`);
    element.textContent = release[field] || '';
    element.hidden = !release[field];
  }

  const linkList = card.querySelector('.release-links');
  for (const [platform, url] of links) {
    const link = document.createElement('a');
    link.className = 'arrow-link';
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', `Listen to ${release.title} on ${platform}`);
    link.textContent = platform;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    link.append(arrow);
    linkList.append(link);
  }
  return card;
}

if (releaseGallery && releaseTemplate && typeof originalProductions !== 'undefined') {
  for (const release of originalProductions) {
    releaseGallery.append(renderRelease(release));
  }
}

const heroVideo = document.querySelector('.hero-video');
const soundToggle = document.querySelector('.hero-sound');
const motionToggle = document.querySelector('.hero-motion');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateControls() {
  const soundEnabled = !heroVideo.muted;
  soundToggle.querySelector('span').textContent = soundEnabled ? 'Sound on' : 'Sound off';
  soundToggle.setAttribute('aria-pressed', String(soundEnabled));
  soundToggle.setAttribute('aria-label', soundEnabled ? 'Mute performance audio' : 'Turn performance audio on');
  motionToggle.textContent = heroVideo.paused ? 'Play video' : 'Pause video';
  motionToggle.setAttribute('aria-pressed', String(!heroVideo.paused));
  motionToggle.setAttribute('aria-label', heroVideo.paused ? 'Play performance video' : 'Pause performance video');
}

heroVideo.muted = true;
heroVideo.volume = .8;
if (!reducedMotion.matches) {
  heroVideo.play().catch(() => {});
}
heroVideo.addEventListener('play', updateControls);
heroVideo.addEventListener('pause', updateControls);
heroVideo.addEventListener('volumechange', updateControls);
updateControls();

motionToggle.addEventListener('click', async () => {
  if (heroVideo.paused) {
    await heroVideo.play().catch(() => {});
  } else {
    heroVideo.pause();
  }
  updateControls();
});

soundToggle.addEventListener('click', async () => {
  heroVideo.muted = !heroVideo.muted;
  if (!heroVideo.muted) {
    try {
      await heroVideo.play();
    } catch {
      heroVideo.muted = true;
    }
  }
  updateControls();
});

const bookingForm = document.querySelector('#trillium-booking-form');
bookingForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = bookingForm.querySelector('button[type="submit"]');
  const status = bookingForm.querySelector('.form-status');
  const data = Object.fromEntries(new FormData(bookingForm));
  button.disabled = true;
  button.firstChild.textContent = 'SENDING… ';
  status.textContent = '';

  try {
    const response = await fetch('https://formsubmit.co/ajax/pauleyc@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone || 'Not provided',
        'event date': data.date || 'Not specified',
        location: data.location || 'Not specified',
        'event type': data.event || 'Not specified',
        details: data.details,
        _subject: `New Trillium booking inquiry — ${data.name}`,
        _cc: 'chriscbolus@gmail.com',
        _template: 'table',
        _honey: data._honey
      })
    });
    if (!response.ok) throw new Error('Submission failed');
    bookingForm.reset();
    status.textContent = 'Booking request sent. We will be in touch.';
  } catch {
    status.textContent = 'Something went wrong. Please try again in a moment.';
  } finally {
    button.disabled = false;
    button.firstChild.textContent = 'SEND BOOKING REQUEST ';
  }
});
