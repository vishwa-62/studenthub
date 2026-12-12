# StudentHub — Smart Student Management System

StudentHub is a responsive student registration and management dashboard built for the Codomax Digital Solutions Week 2 Full Stack Web Development Internship. It is an original, client-side project by **Vishwa S**. All included demonstration records are fictional.

## Features

- Dashboard statistics, department distribution, and recent registrations.
- Register, view, edit, and delete student records.
- Inline required-field, email, phone, date, and duplicate ID/email validation.
- Automatic student ID suggestions with duplicate-safe registration.
- Search by name, ID, or email; filter by department, academic year, and status.
- Sortable student list, pagination, and reset filters.
- CSV export, responsive layouts, and mobile navigation.
- Light/dark theme preference and student data saved in browser LocalStorage.
- Safe recovery from unavailable or malformed stored data.

## Technology

React 18, Vite, JavaScript, HTML5, CSS3, Lucide React, and browser LocalStorage.

## Run locally

1. Install Node.js 18 or newer.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open the local URL printed by Vite.

Create a production build with `npm run build`, or inspect it locally with `npm run preview`.

## GitHub Pages deployment

The Vite base path is configured as `/studenthub/`. If your GitHub repository uses a different name, update `base` in `vite.config.js` to `/<repository-name>/` before deploying.

1. Push this project to a GitHub repository named `studenthub` (or update the base path).
2. Install dependencies with `npm install`.
3. Deploy with `npm run deploy`. This builds the site and publishes `dist` to the `gh-pages` branch.
4. In GitHub, open **Settings → Pages** and choose the `gh-pages` branch as the deployment source.

The deployment command uses the included `gh-pages` development dependency and requires Git credentials with permission to push to the repository.

## Screenshots

To add screenshots for a submission, run the app locally, capture the dashboard at desktop and mobile widths, and place the images in a `screenshots/` folder. Reference them here with Markdown image links.

## Data and privacy

Student records stay in the current browser's LocalStorage; this demo has no backend or external database. Use fictional information for demonstrations and clear the browser storage when you no longer need the sample data.
