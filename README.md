# Horizon Travels Website — Phase 3 (CLO-2 / CLO-3)

Responsive multi-page travel agency website built with HTML5, CSS3 and vanilla JavaScript.

## Pages
- `index.html` — Home and destination highlights
- `about.html` — Agency information
- `packages.html` — Tour packages and comparison table
- `gallery.html` — Destination gallery
- `faq.html` — Expand/collapse FAQ
- `contact.html` — Validated booking enquiry form

## Run locally
1. Extract the ZIP.
2. Open `horizon-travels/index.html` in a modern browser.
3. Open Contact to test form validation and live enquiry preview.
4. Open FAQ to test expand/collapse. Use the Dark/Light mode control on any page.

No build tools or dependencies are required. Google Fonts and destination photos use external URLs and need an internet connection; layout and core functionality work locally.

## JavaScript features
- `js/main.js`: dark/light theme toggle (browser local storage) and accessible FAQ accordion.
- `js/contact.js`: required-field checks, email format, name/message limits, traveller range (1–20), future-date check, inline error messages, character counter and live booking preview.

## Form and privacy note
The booking form is client-side demonstration only. It does not send, transmit or persist submitted personal information. A real booking workflow requires a secure backend/API, server-side validation, access controls, privacy notice and retention policy.

## Testing
See `docs/test-cases.md` for 21 test cases and `docs/manual-test-record.md` for the browser/device execution record. Browser and phone-size checks must be completed on the actual target devices before claiming cross-browser acceptance.

## Deployment (GitHub Pages)
1. Create a GitHub repository and upload the contents of this folder to its root.
2. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
3. Wait for the Pages build. The published URL appears in Settings → Pages and usually follows `https://USERNAME.github.io/REPOSITORY/`.
4. Test all page links and form interactions on the published URL.

## Team
Add the actual team members and their verified work in `docs/team-contributions.md`. Do not claim contributions that did not occur.
