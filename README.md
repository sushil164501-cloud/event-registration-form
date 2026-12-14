# Campus Connect — Event Registration Form

An accessible, responsive college event registration form built with semantic HTML, CSS, and vanilla JavaScript.

## Features

- Name, email, 10-digit phone, year of study, workshop choice, and terms checkbox.
- Required-field, email-format, and phone-number validation.
- All validation errors appear together on an invalid submission and clear as fields are corrected.
- Inline error messages, `aria-describedby`, `aria-invalid`, and an `aria-live` status region for assistive technology.
- Confirmation summary replaces the form without reloading the page.
- Keyboard-friendly native controls and a visible `:focus-visible` outline.
- Mobile-first layout with a wider-screen breakpoint.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser.

No build tools or dependencies are required.

## Publish with GitHub Pages

1. Create a **public** repository on GitHub (for example, `event-registration-form`).
2. Upload `index.html`, `styles.css`, `script.js`, and this `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for the deployment to finish. Your site URL will look like:
   `https://YOUR-USERNAME.github.io/event-registration-form/`
7. Replace the placeholder below with your actual published URL.

## Live demo

**GitHub Pages:** `https://YOUR-USERNAME.github.io/event-registration-form/`

## Validation checklist

- [ ] Submit the empty form: every required field shows an error.
- [ ] Correct each field: its inline error disappears.
- [ ] Enter an invalid email: email format error appears.
- [ ] Enter fewer or more than 10 phone digits: phone error appears.
- [ ] Select a workshop and agree to terms.
- [ ] Submit valid data: confirmation summary appears without a page reload.
- [ ] Complete the form using only Tab, Shift+Tab, Space, and Enter.
- [ ] Check that focus is visibly outlined and errors are announced by a screen reader.

> This is a front-end demonstration. It validates the form in the browser but does not send or store registrations on a server.
