# 🛡️ HerShield Lite

*Your safety, just one step away.*

HerShield Lite is a MERN stack safety-assistance prototype that keeps trusted contacts, SOS alerts and timed check-ins in one place.

> **This is not an emergency service.** SOS tries to email your trusted contacts, but delivery is not guaranteed. In danger, call your local emergency number (112 in India).

## Screenshots

### Dashboard
![Dashboard with SOS button, contact and alert counts, and safety status](screenshots/dashboard.png)

### Emergency history
![SOS alert history with status and location links (coordinates blurred)](screenshots/history.png)

### Trusted contacts
![Trusted contacts form and contact cards](screenshots/contacts.png)

## Features
- Registration and login with bcryptjs password hashing and one-day JWTs
- Add, edit and delete trusted contacts
- SOS button that records an alert, attaches your location if allowed and emails your contacts
- WhatsApp, SMS and call-112 links after an SOS
- 5, 10 and 15-minute safety check-ins
- Dashboard and history of alerts and check-ins

## Tech stack
| Layer | Tools |
|---|---|
| Frontend | React 18, React Router, Axios, Vite |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Auth and email | JWT, bcryptjs, Nodemailer (Gmail) |

## Getting started
You need Node.js 18 or later, MongoDB (local or Atlas) and, for SOS emails, a Gmail account with an app password.

Create `HerShield-Lite/server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
EMAIL_USER=your_address@gmail.com
EMAIL_PASS=your_gmail_app_password
```

Start the backend:

```bash
cd HerShield-Lite/server
npm install
npm run dev
```

Start the frontend in a second terminal:

```bash
cd HerShield-Lite/client
npm install
npm run dev
```

Open http://localhost:5173. Vite forwards `/api` requests to port 5000. With Atlas, add your IP address to the network access list.

## Project structure
```
HerShield-Lite/client/src/
  components/SosButton.jsx
  pages/          Auth, Dashboard, Contacts, CheckIn, History
  App.jsx         routes and protected layout
  api.js          Axios client and useFetch hook
HerShield-Lite/server/
  config/         database connection
  controllers/    request logic
  middleware/     JWT and account check
  models/         User, Contact, Alert, SafetySession
  routes/         Express routers
  utils/mail.js   SOS email
  server.js
```

## How it works
React → Axios (with Bearer token) → Express route → auth middleware → controller → Mongoose → MongoDB

## API
All routes except register and login need `Authorization: Bearer <token>`.

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | Create an account or log in |
| GET | `/api/auth/me` | Current user |
| GET, POST | `/api/contacts` | List or add contacts |
| PUT, DELETE | `/api/contacts/:id` | Edit or delete a contact |
| GET, POST | `/api/alerts` | List alerts or send an SOS |
| POST | `/api/safety/start` | Start a check-in |
| GET | `/api/safety`, `/api/safety/active` | History or active check-in |
| PUT | `/api/safety/:id/complete`, `/api/safety/:id/missed` | Close a check-in |
| GET | `/api/dashboard` | Counts and recent activity |

## Use of Code-Zero
Code-Zero was used as an AI coding assistant to review and improve this project.

| Task | What Code-Zero did |
|---|---|
| Project analysis | Explained the folders, components, routes, models and data flow |
| Backend review | Checked validation, status codes and error handling |
| Authentication analysis | Traced password hashing, JWT creation and protected routes |
| Bug review | Listed frontend, database, location and communication problems |
| Code quality review | Suggested refactoring, missing validations and manual test cases |
| JWT fix | Made the middleware reject tokens for accounts that no longer exist |
| SOS and check-in fixes | Reported changes to the SOS controller and missed-session handling (not present in this copy of the code) |
| Verification | Reported a successful frontend build; the backend could not connect to MongoDB Atlas |

The project's earlier README also notes that the first version was generated with Claude.

## Automated backend tests

The backend includes 20 automated tests using Node.js's built-in test runner. They cover authentication, contact validation and updates, SOS input validation, and safety check-in behavior.

Run them with:

```bash
cd HerShield-Lite/server
npm install
npm test
```

GitHub Actions runs the same test suite on pushes and pull requests. See [TESTING.md](TESTING.md) for coverage, the latest result, and testing limitations. These are controller/unit tests with database methods isolated by test doubles; they do not replace live-database integration or browser end-to-end testing.

## Known limitations
- `nodemailer` is not listed in `server/package.json`, hence the extra install step.
- The SOS controller saves the alert before looking up the user (the middleware checks the account first).
- Overdue check-ins are marked missed only when the app next reads them, without setting `completedAt`.
- No full live-database integration tests, browser end-to-end tests, login rate limiting or background tracking.
- The token is stored in `localStorage`, which is exposed if the site has an XSS flaw.
- Location needs localhost or HTTPS.
