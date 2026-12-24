const form = document.querySelector('#signupForm');
const message = document.querySelector('#formMessage');
const button = form.querySelector('button');
const endpoint = 'https://docs.google.com/forms/d/e/1FAIpQLSd6oyy8swz7cLTewl9iVNpk1yG1xSHt3cBfw6bLjwq0yVHOMQ/formResponse';

form.addEventListener('submit', async event => {
  event.preventDefault();
  const first = form.querySelector('#firstName').value.trim();
  const last = form.querySelector('#lastName').value.trim();
  const email = form.querySelector('#email').value.trim();
  if (!first && !last) {
    message.textContent = 'Please enter a first or last name.';
    form.querySelector('#firstName').focus();
    return;
  }
  const data = new FormData();
  data.append('entry.466219312', first);
  data.append('entry.281612430', last);
  data.append('entry.331818840', email);
  button.disabled = true;
  message.textContent = 'Sending…';
  try {
    // Google Forms returns an opaque response. Receipt cannot be verified here.
    await fetch(endpoint, {method: 'POST', mode: 'no-cors', body: data});
    form.reset();
    message.textContent = 'Thanks! Your request was sent to Google Forms.';
  } catch {
    message.textContent = 'Unable to send. Check your connection and try again.';
  } finally {
    button.disabled = false;
  }
});
