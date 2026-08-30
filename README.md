# JobApplyz Backend

JobApplyz is a Flask backend for resume parsing, job matching, cover-letter generation, resume tailoring, and resume-builder utilities. The repository also contains the Chrome autofill extension and the public site.

## Project structure

```text
jobapplyz-backend/
├── app.py
├── cover_letter.py
├── jobs_data.py
├── matcher.py
├── resume_builder.py
├── resume_tailor.py
├── requirements.txt
├── Procfile
├── sample_resume.txt
├── templates/
│   └── index.html
├── jobapplyz-extension/
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.js
│   ├── content.js
│   ├── content.css
│   ├── test-form.html
│   └── README.md
└── jobapplyz-site/
    ├── index.html
    ├── privacy-policy.html
    └── terms-of-service.html
```

## Run locally

### 1. Create a virtual environment

```bash
python -m venv venv
```

Windows:

```powershell
venv\Scripts\activate
```

macOS/Linux:

```bash
source venv/bin/activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Choose parsing mode

For free local testing, use mock mode:

Windows PowerShell:

```powershell
$env:MOCK_MODE="true"
```

Windows CMD:

```cmd
set MOCK_MODE=true
```

macOS/Linux:

```bash
export MOCK_MODE=true
```

For real Anthropic AI parsing, set `ANTHROPIC_API_KEY` and leave `MOCK_MODE` unset or set it to `false`.

### 4. Start the backend

```bash
python app.py
```

Then open:

```text
http://localhost:5000
```

## Sample resume

`sample_resume.txt` is a synthetic test resume and does not contain real personal contact information.

## Chrome extension

The `jobapplyz-extension/` directory contains the Phase 4 autofill extension. Its setup and usage instructions are in that directory's README.

The extension reads the parsed resume from the running backend and fills matching fields on job forms. It does **not** automatically submit applications.

## Runtime data

The backend may create `uploads/` and `last_resume.json` while running. These are runtime data and are intentionally ignored by Git. Do not commit resumes, parsed personal information, API keys, or other user data.

## Deployment

The included `Procfile` uses Gunicorn:

```text
web: gunicorn app:app
```

## Current scope

The backend currently provides resume parsing plus matching, cover-letter, resume-tailoring, and resume-builder endpoints. The Chrome extension provides assisted form filling and leaves final submission under the user's control.
