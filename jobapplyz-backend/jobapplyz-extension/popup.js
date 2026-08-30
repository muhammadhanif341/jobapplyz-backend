const syncBtn = document.getElementById('syncBtn');
const fillBtn = document.getElementById('fillBtn');
const statusDiv = document.getElementById('status');
const profileDiv = document.getElementById('profile');

function showStatus(message, isError) {
  statusDiv.textContent = message;
  statusDiv.className = isError ? 'err' : 'ok';
}

function showProfile(data) {
  profileDiv.style.display = 'block';
  profileDiv.innerHTML = `
    <div><strong>${data.full_name || '(no name found)'}</strong></div>
    <div>${data.email || ''}</div>
    <div>${data.phone || ''}</div>
  `;
}

// On popup open, show whatever resume is already synced
chrome.storage.local.get(['jobapplyz_resume'], (result) => {
  if (result.jobapplyz_resume) {
    showProfile(result.jobapplyz_resume);
  }
});

syncBtn.addEventListener('click', async () => {
  syncBtn.disabled = true;
  syncBtn.textContent = 'Syncing...';
  try {
    const res = await fetch('http://localhost:5000/api/resume');
    const data = await res.json();
    if (data.success) {
      await chrome.storage.local.set({ jobapplyz_resume: data.data });
      showStatus('Resume synced successfully.', false);
      showProfile(data.data);
    } else {
      showStatus(data.error || 'No resume found. Upload one on JobApplyz first.', true);
    }
  } catch (err) {
    showStatus('Could not reach JobApplyz. Is app.py running on localhost:5000?', true);
  }
  syncBtn.disabled = false;
  syncBtn.textContent = 'Sync resume from JobApplyz';
});

fillBtn.addEventListener('click', async () => {
  const result = await chrome.storage.local.get(['jobapplyz_resume']);
  if (!result.jobapplyz_resume) {
    showStatus('Sync your resume first.', true);
    return;
  }
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, { action: 'FILL_FORM', resume: result.jobapplyz_resume }, (response) => {
    if (chrome.runtime.lastError) {
      showStatus('Could not fill this page. Try refreshing it first.', true);
      return;
    }
    if (response && response.filledCount !== undefined) {
      showStatus(`Filled ${response.filledCount} field(s) on this page.`, false);
    }
  });
});
