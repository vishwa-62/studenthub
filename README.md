# EduTrack – Student Registration & Management System

EduTrack is a modern, responsive student registration and management web application built with React and Vite. It helps educational teams register students, manage records, track enrollment status, and view real-time analytics from a clean dashboard interface.

This project was built as a **Week 2 internship assignment** to demonstrate practical front-end development skills including component-based architecture, form validation, CRUD operations, routing, state management, persistent storage, and UI/UX design.

## Project Overview

EduTrack provides a complete workflow for managing student records in one place:

- Register new students with validated details
- View and manage student records in a searchable directory
- Edit and delete existing records with confirmation safeguards
- Monitor key metrics and trends through dashboard cards and charts
- Persist all data locally using browser LocalStorage
- Switch between light and dark themes

The application is designed to feel like a professional educational SaaS product rather than a basic demo.

## Features

### Core Features
- **Student registration** with a structured, responsive form
- **Automatic Student ID generation** (format: `STU-YYYY-001`)
- **Complete CRUD operations** (Create, Read, Update, Delete)
- **Student directory table** with action controls (view, edit, delete)
- **Detailed student profile modal**
- **Edit student modal** with pre-filled data
- **Delete confirmation modal** to prevent accidental removal
- **Real-time dashboard updates** after every data change

### Search, Filter & Sort
- Search students by **name, student ID, or email**
- Filter by **department**, **academic year**, and **status**
- Sort by **name** and **registration date**
- Pagination for easier record browsing
- Clear empty-state messages when no records match

### Validation
- Required field validation
- Full name validation (letters and common name characters)
- Valid email format validation
- Valid 10-digit Indian mobile number validation (starts with 6–9)
- Date of birth validation (no future dates, realistic age range)
- Duplicate prevention for **Student ID**, **email**, and **phone number**
- Field-specific inline error messages
- Submission blocked until the form is valid

### Dashboard & Analytics
- Dynamic statistics cards:
  - Total students
  - Active students
  - Inactive students
  - Total departments represented
- Charts (Recharts):
  - Department-wise student distribution
  - Active vs inactive student breakdown
  - Gender distribution
  - Academic year distribution
  - Monthly registration trend
- Recent registrations table
- Quick action buttons for common tasks

### Data & Settings
- **LocalStorage persistence** for student records
- Safe storage initialization and graceful handling of invalid/corrupted stored data
- **Export student records as CSV** (from Manage Students)
- **Export all data as JSON** (from Settings)
- **Import student data from JSON** (with validation and merge by Student ID)
- **Load demo data** button for quick testing
- **Clear all data** with confirmation
- **Light/Dark mode toggle** with persisted preference

### UI/UX
- Professional blue/navy/white visual theme
- Collapsible sidebar navigation
- Top navigation bar with theme toggle and context
- Responsive layout for desktop, tablet, and mobile
- Smooth hover states and transitions
- Toast notifications for actions
- Accessible labels, keyboard-focus styles, and readable contrast

## Technologies Used

- **React.js** (Vite)
- **JavaScript (ES6+)**
- **HTML5**
- **CSS3**
- **React Hooks** (`useState`, `useEffect`, `useMemo`, `useContext`, `useCallback`, `useRef`)
- **React Router DOM** (client-side routing)
- **Lucide React** (icons)
- **Recharts** (charts and analytics visualizations)
- **LocalStorage API** (data persistence)

## Project Folder Structure

```text
edutrack/
  public/
    favicon.svg
  src/
    assets/
    components/
      DeleteConfirmationModal.jsx
      EditStudentModal.jsx
      EmptyState.jsx
      Layout.jsx
      Pagination.jsx
      StatsCard.jsx
      StudentDetailsModal.jsx
      StudentForm.jsx
    context/
      StudentContext.jsx
      ThemeContext.jsx
      ToastContext.jsx
    hooks/
    pages/
      Analytics.jsx
      Dashboard.jsx
      ManageStudents.jsx
      RegisterStudent.jsx
      Settings.jsx
    styles/
    utils/
      constants.js
      helpers.js
      storage.js
      validation.js
    App.css
    App.jsx
    index.css
    main.jsx
  .gitignore
  index.html
  package.json
  README.md
  vite.config.js
```

## Installation Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd student-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## How to Run the Project

### Start the development server
```bash
npm run dev
```
Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### Create a production build
```bash
npm run build
```

### Preview the production build (optional)
```bash
npm run preview
```

## Application Workflow

1. **Open the Dashboard** to view overall student statistics and recent registrations.
2. **Register a student** from the "Register Student" page by filling in the form.
3. The app validates the input and prevents duplicate/invalid records.
4. On successful registration, the student is saved to **LocalStorage** and appears immediately in the system.
5. Go to **Manage Students** to:
   - search, filter, and sort records
   - view full student details
   - edit student information
   - delete records (with confirmation)
   - export filtered records as CSV
6. Visit **Analytics** to explore charts based on real stored student data.
7. Use **Settings** to:
   - switch between light and dark mode
   - export/import JSON data
   - load demo data for testing
   - clear all stored records

## Internship Assignment Objectives

This project demonstrates the following learning objectives:

- Building a complete React application from scratch
- Using reusable components and clean project structure
- Applying React hooks for state and side effects
- Implementing client-side routing with React Router
- Managing shared state with Context API
- Creating controlled forms with robust validation
- Implementing CRUD functionality
- Persisting and synchronizing data with LocalStorage
- Designing a professional, responsive UI
- Visualizing data with charts
- Handling edge cases (empty states, invalid imports, duplicate records)

## Future Enhancements

- Backend integration (Node.js/Express + database)
- Authentication and role-based access (admin/staff)
- Student profile photo upload
- Attendance and grade management modules
- Server-side pagination and advanced filtering
- Email/SMS notifications
- PDF report generation
- Bulk import/export with column mapping
- Audit log for record changes
- Unit and integration tests (Vitest/React Testing Library)

## Notes

- Student data is stored in the browser's **LocalStorage** on the current device.
- Clearing browser storage or switching devices/browsers will affect locally stored records.
- Use the **Export JSON** option in Settings to back up your data.

---

**EduTrack** — Student Registration & Management System  
Built for Week 2 Internship Assignment.
