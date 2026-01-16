# Login / Register Page

A minimal, client-side Login/Register UI built with vanilla HTML, CSS, and JavaScript. It provides tabbed navigation between authentication forms and simple in-memory registration/login feedback without a backend.

## Demo Overview

- Two tabs: Login and Register, with active/inactive visual states
- Responsive card layout with modern styling and subtle shadows
- Form validation feedback messages (success and error states) rendered inline
- In-memory demo flow: register a user, then login using the same credentials within the same page session

## Tech Stack

- HTML5 for structure
- Modern CSS (custom properties, responsive layout) for styling
- Vanilla JavaScript for tab switching and form interactions

## Project Structure

```
├── index.html   # Markup for the login/register card UI
├── style.css    # Styling with CSS variables and responsive layout
├── script.js    # Tab logic and in-memory register/login handling
└── README.md    # Project documentation
```

## How It Works

- Tab switching: Clicking Login or Register toggles visibility of the corresponding form and updates the tab styles.
- Register flow: Captures full name, username/email, and password. On submit, shows a success message and stores the values in memory (JavaScript variables) for the current session.
- Login flow: Compares entered credentials with the last registered values. If they match, shows a personalized greeting; otherwise, shows an error message.

Note: This is a purely front‑end demo. Data is stored only in memory (not persisted), and there is no server-side authentication.

## Getting Started

1. Download or clone this folder.
2. Open index.html in your browser.

No build steps or dependencies are required.

## UI/UX Highlights

- Clean, card-centric layout with a gradient app background
- Clear active/inactive tab states via background color
- Accessible color contrasts and larger tap targets
- Inline feedback messages with success/error styling

## Extending the Project

Ideas for evolving this into a production-ready auth flow:

- Add form validation (min length, email format, password strength)
- Persist data using localStorage for demo, or integrate a real backend/API for auth
- Replace in-memory vars with a proper state model
- Improve accessibility: labels, aria-live regions for messages, and keyboard navigation
- Enhance security on a real backend: hashing, sessions/JWT, CSRF protection, rate limiting

## Product link
<https://a-alqershi.github.io/Login-page-HW/>
