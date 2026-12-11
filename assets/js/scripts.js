// Landing page (index.html)

// "Updated" shows the day the site was last deployed. GitHub Pages sends that time
// as every file's Last-Modified header, and the browser exposes it as
// document.lastModified, so it needs no extra request.
const updated = document.querySelector('.updated');
const time = updated.querySelector('time');
const deployed = new Date(document.lastModified);

time.dateTime = deployed.toISOString();
time.textContent = deployed.toLocaleDateString('en-GB', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'Europe/London',
});
updated.hidden = false;

// Clicking the address copies it and shows "Copied to clipboard" for six seconds.
// If the browser can't copy, the link opens the mail app instead (mailto:).
const email = document.querySelector('.email');
const announcer = document.querySelector('[role="status"]');
let resetTimer;

email.addEventListener('click', async (event) => {
  if (!navigator.clipboard) return;
  event.preventDefault();

  try {
    await navigator.clipboard.writeText(email.href.replace('mailto:', ''));
  } catch {
    location.href = email.href;
    return;
  }

  email.classList.add('is-copied');
  announcer.textContent = 'Email address copied to clipboard';

  clearTimeout(resetTimer);
  resetTimer = setTimeout(() => {
    email.classList.remove('is-copied');
    announcer.textContent = '';
  }, 6000);
});
