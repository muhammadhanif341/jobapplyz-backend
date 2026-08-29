// JobApplyz Autofill — content script
// Runs on every page. Waits for a message from the popup, then scans the
// page's form fields and fills in matching ones using the synced resume data.

function getFieldSignature(el) {
  const parts = [
    el.name || '',
    el.id || '',
    el.placeholder || '',
    el.getAttribute('aria-label') || '',
  ];

  // Try to find an associated <label> element
  if (el.id) {
    const label = document.querySelector(`label[for="${el.id}"]`);
    if (label) parts.push(label.innerText || '');
  }
  const parentLabel = el.closest('label');
  if (parentLabel) parts.push(parentLabel.innerText || '');

  return parts.join(' ').toLowerCase();
}

function setValue(el, value) {
  if (!value) return false;
  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype,
    'value'
  ).set;
  nativeInputValueSetter.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

const FIELD_RULES = [
  { test: /first[\s_-]?name/, key: 'first_name' },
  { test: /last[\s_-]?name|surname/, key: 'last_name' },
  { test: /full[\s_-]?name|your[\s_-]?name|^name$/, key: 'full_name' },
  { test: /e-?mail/, key: 'email' },
  { test: /phone|mobile|contact[\s_-]?number/, key: 'phone' },
  { test: /cover[\s_-]?letter|why (are you|do you)|message to (hiring|recruiter)/, key: 'cover_letter' },
  { test: /linkedin/, key: 'linkedin' },
];

function fillForm(resume) {
  const fields = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input:not([type]), textarea');
  let filledCount = 0;

  // Derive first/last name if we only have full_name
  let firstName = '', lastName = '';
  if (resume.full_name) {
    const parts = resume.full_name.trim().split(/\s+/);
    firstName = parts[0] || '';
    lastName = parts.slice(1).join(' ') || '';
  }

  fields.forEach((el) => {
    if (el.value && el.value.trim() !== '') return; // don't overwrite filled fields
    if (el.offsetParent === null) return; // skip hidden fields

    const sig = getFieldSignature(el);

    for (const rule of FIELD_RULES) {
      if (rule.test.test(sig)) {
        let value = null;
        if (rule.key === 'first_name') value = firstName;
        else if (rule.key === 'last_name') value = lastName;
        else if (rule.key === 'full_name') value = resume.full_name;
        else if (rule.key === 'email') value = resume.email;
        else if (rule.key === 'phone') value = resume.phone;
        else if (rule.key === 'cover_letter') value = resume.cover_letter_text || resume.summary;
        else if (rule.key === 'linkedin') value = resume.linkedin_url;

        if (value && setValue(el, value)) {
          filledCount++;
          el.style.outline = '2px solid #0e9f6e';
          setTimeout(() => { el.style.outline = ''; }, 1500);
        }
        break;
      }
    }
  });

  return filledCount;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'FILL_FORM') {
    const filledCount = fillForm(message.resume);
    sendResponse({ filledCount });
  }
  return true;
});
