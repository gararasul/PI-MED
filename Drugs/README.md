# PI MED

Prepared by GARA

A dependency-free web app for pharmacist drug support. Open `index.html` in a browser.

## What is included

- Drug directory with names, common uses, dosage forms, adult dose notes, pediatric notes, pregnancy/breastfeeding notes, interactions, contraindications, counseling, red flags, and reference links.
- Pediatric dose calculator for records that include verified calculator data.
- Interaction checker for the app's seed data plus patient-entered medicines.
- Direct pharmacist supply triage guide.
- Custom drug record form with local browser storage.
- Export and import of custom JSON records for future expansion.
- Tablet-friendly install files: `manifest.webmanifest`, `service-worker.js`, and `icon.svg`.
- Remembers the last selected view, filter, search, selected drug, and interaction list.

## Open on Redmi Pad Pro

The app cannot force-open on your Redmi Pad Pro from this Windows folder by itself. To open it every time like an app, use one of these:

1. Host the folder on an HTTPS site such as GitHub Pages, Netlify, or your pharmacy intranet, then open the URL in Chrome on the Redmi Pad Pro and choose Add to Home screen or Install app.
2. For simple local use, copy this whole folder to the tablet and open `index.html` from a file manager or browser. This may work as a shortcut, but full offline PWA caching usually needs HTTPS.
3. If you run a local web server on this computer, open the computer's LAN URL from the tablet while both devices are on the same Wi-Fi, then add it to the home screen.

After installation or shortcut creation, launch PI MED from the tablet home screen. The app will reopen to the last view and selected drug stored in that tablet browser.

## Added medicine groups

The current seed dataset includes pain/fever medicines, allergy medicines, heartburn/acid medicines, diarrhea/ORS support, constipation medicines, cough/cold/congestion medicines, topical antifungals/steroids, and vaginal antifungal triage.

## Clinical note

This app is a clinical support tool, not a prescribing authority or full interaction database. Always verify against the current product label, local formulary, local pharmacist-supply law, and patient-specific clinical context before supplying or recommending a medicine.

## Seed data references

The app links to official sources such as DailyMed, FDA safety communications, MedlinePlus, and MSF medical guidelines from the Sources tab.
