# JobApplyz Autofill — Chrome Extension (Phase 4)

This extension reads your parsed resume from the JobApplyz backend (running
locally on your computer) and fills in matching fields on any job
application form — name, email, phone, cover letter, LinkedIn.

## Important: this only fills fields, it does NOT submit anything

You stay in control. The extension fills in what it can find, highlights
each field green briefly, and then YOU review and click submit yourself.
This is intentional — full auto-submit is unsafe and risks account bans on
job sites, so this MVP stops one step before that.

## How to load this extension in Chrome

1. Make sure your JobApplyz backend (`app.py`) is running on
   `http://localhost:5000` (same as before — with MOCK_MODE=true or your
   real API key set).

2. Open Chrome and go to: `chrome://extensions`

3. Turn on **Developer mode** (toggle in the top-right corner).

4. Click **Load unpacked**.

5. Select this `jobapplyz-extension` folder.

6. The JobApplyz Autofill icon should now appear in your Chrome toolbar
   (you may need to click the puzzle-piece icon and pin it).

## How to use it

1. On the JobApplyz website (localhost:5000), upload and parse a resume
   as usual.

2. Click the JobApplyz Autofill icon in Chrome's toolbar.

3. Click **"Sync resume from JobApplyz"** — this pulls your latest parsed
   resume into the extension.

4. Go to any job application form (try a real one, or a simple test form).

5. Click the JobApplyz Autofill icon again, then click **"Fill this page"**.

6. Matching fields will be filled in and briefly highlighted green.
   Review everything, then submit the form yourself.

## What it can currently detect

- First name / last name / full name
- Email
- Phone number
- LinkedIn URL
- Cover letter / "why are you interested" text areas (uses your resume
  summary as a starting point — not a fully tailored letter yet)

## Known limitations (expected at this stage)

- Works best on simple forms. Complex multi-step ATS forms (Workday,
  Greenhouse with dynamic steps) may need more field patterns added later.
- Does not handle dropdowns, file uploads (resume PDF attachment), or
  multi-page forms yet.
- Only fills empty fields — it won't overwrite anything you've already
  typed.
- Requires your local JobApplyz backend to be running to sync data.
