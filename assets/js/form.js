function validateAndDisplay(e) {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const topic = document.getElementById('topic').value.trim();
  const priority = document.getElementById('priority').value.trim();
  const product = document.getElementById('product').value.trim();
  const country = document.getElementById('country').value.trim();
  const message = document.getElementById('message').value.trim();
  const subscribe = document.getElementById('subscribe').checked;
  const agreement = document.getElementById('agreement').checked;
  const contactMethods = [...document.querySelectorAll('input[name="contactMethod"]:checked')].map(i => i.value);

  if (!fullName) { alert('Please enter your Full Name.'); return; }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) { alert('Please enter a valid Email address.'); return; }
  if (!topic) { alert('Please select a Topic.'); return; }
  if (!priority) { alert('Please select a Priority.'); return; }
  if (contactMethods.length === 0) { alert('Please choose at least one Preferred Contact Method.'); return; }
  if (!message) { alert('Please enter your Message.'); return; }
  if (!agreement) { alert('You must agree to the privacy notice to proceed.'); return; }

  const output = document.getElementById('output');
  const lines = [
    `<h3>Enquiry Submitted</h3>`,
    `<p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
    `<p><strong>Topic:</strong> ${escapeHtml(topic)}</p>`,
    `<p><strong>Priority:</strong> ${escapeHtml(priority)}</p>`,
    `<p><strong>Product / Service:</strong> ${escapeHtml(product)}</p>`,
    `<p><strong>Country:</strong> ${escapeHtml(country)}</p>`,
    `<p><strong>Preferred Contact:</strong> ${escapeHtml(contactMethods.join(', '))}</p>`,
    `<p><strong>Subscribe:</strong> ${subscribe ? 'Yes' : 'No'}</p>`,
    `<div class="card mt-1"><p><strong>Message:</strong><br>${escapeHtml(message)}</p></div>`
  ];
  output.innerHTML = lines.join('');
  output.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetForm() {
  document.getElementById('enquiryForm').reset();
  document.getElementById('output').innerHTML = '';
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, m => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[m]));
}
