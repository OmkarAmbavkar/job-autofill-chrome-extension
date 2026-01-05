# Job Application Autofill – Chrome Extension (Manifest V3)

## Overview
This Chrome extension helps users save time by automatically filling common job application form fields with a single click.  
It is designed to work on standard HTML job application forms using simple and reliable DOM manipulation.

The extension autofills:
- Full Name
- Email Address
- Phone Number
- Skills / Experience

---

## Tech Stack
- JavaScript (ES6+)
- Chrome Extension (Manifest V3)
- No external libraries or frameworks

---

## Architecture Decisions
- The extension uses a popup UI only to trigger the autofill action.
- All DOM interaction and form manipulation is handled inside a content script.
- No persistent background scripts are used, following Manifest V3 best practices.
- The architecture is kept minimal to ensure performance and reliability on third-party websites.

---

## Setup & Installation
1. Clone or download this repository.
2. Open Google Chrome and go to `chrome://extensions`.
3. Enable **Developer Mode** (top-right corner).
4. Click **Load Unpacked**.
5. Select the project folder.

The extension will now be available in your browser.

---

## How to Use
1. Open a job application page that uses standard HTML input fields.
2. Click the extension icon in the Chrome toolbar.
3. Click **“Autofill Form”**.
4. Supported fields will be filled automatically.

---

## Known Limitations
- Some platforms (e.g., Google Forms) use custom-rendered components instead of standard HTML inputs.
- Such forms limit direct DOM access from content scripts.
- Unsupported fields are safely skipped to avoid breaking page functionality.

---

## Future Improvements
- Store user data using `chrome.storage`.
- Improve field detection heuristics.
- Add site-specific handling for popular job portals.
