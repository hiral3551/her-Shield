# 🛡️ HerShield Lite

*Your safety, just one step away.*

HerShield Lite is a MERN stack safety-assistance application designed to help users stay connected with trusted contacts during emergencies. It brings SOS alerts, location sharing and timed safety check-ins together in one place.

> **Disclaimer:** HerShield Lite is a student project and is not a replacement for emergency services. SOS email delivery depends on the configured email service and is not guaranteed. In an emergency in India, call 112.

## Screenshots

### Dashboard
![HerShield Dashboard](screenshots/dashboard.png)

### Emergency History
![Emergency History](screenshots/history.png)

### Trusted Contacts
![Trusted Contacts](screenshots/contacts.png)

## Features

- **User Authentication:** Register and log in securely using password hashing and JWT authentication.
- **Trusted Contacts:** Add, edit and delete emergency contacts.
- **SOS Alerts:** Send an SOS alert and save the emergency record.
- **Location Sharing:** Attach the user's location to an SOS alert when browser location permission is available.
- **Emergency Notifications:** Send SOS email notifications to configured trusted contacts.
- **Quick Emergency Actions:** Access WhatsApp, SMS and emergency calling options after triggering SOS.
- **Safety Check-ins:** Start 5, 10 or 15-minute check-ins and track their status.
- **Dashboard:** View safety status, recent activity and alert information.
- **Emergency History:** Review previous SOS alerts and check-in records.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, React Router, Axios, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Email | Nodemailer, Gmail SMTP |
| Development | Nodemon, dotenv, CORS |
| Testing | Node.js built-in test runner |

## Application Architecture

The application follows a simple client-server architecture.

```text
           React Frontend
                 |
                 | Axios API requests
                 |
           Express Backend
                 |
          Authentication
             Middleware
                 |
             Controllers
                 |
              Mongoose
                 |
              MongoDB
                 
        Nodemailer → Gmail SMTP
```

The frontend communicates with the backend through REST APIs. Protected routes use JWT authentication, and Mongoose handles communication with MongoDB.

## Project Structure

```text
her-Shield/
│
├── HerShield-Lite/
│   ├── client/
│   │   └── src/
│   │       ├── components/
│   │       ├── pages/
│   │       ├── App.jsx
│   │       └── api.js
│   │
│   └── server/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── utils/
│       └── server.js
│
├── HerShield-docs/
│   ├── TESTING.md
│   └── CODE0_REPORT.md
│
├── screenshots/
│   ├── dashboard.png
│   ├── history.png
│   └── contacts.png
│
├── .github/
│   └── workflows/
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js 18 or later
- MongoDB (local installation or MongoDB Atlas)
- Gmail account with an app password (required for email notifications)

### 1. Clone the repository

```bash
git clone https://github.com/hiral3551/her-Shield.git
cd her-Shield
```

### 2. Configure the backend

```bash
cd HerShield-Lite/server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
```

Use your own credentials. Do not upload the `.env` file to GitHub.

### 3. Start the backend

```bash
npm run dev
```

### 4. Start the frontend

Open another terminal:

```bash
cd HerShield-Lite/client
npm install
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

The Vite development server forwards `/api` requests to the backend running on port 5000.

## API Overview

All protected endpoints require a valid JWT in the Authorization header.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get current user |
| GET, POST | `/api/contacts` | View and add contacts |
| PUT, DELETE | `/api/contacts/:id` | Update or delete contacts |
| GET, POST | `/api/alerts` | View alerts or trigger SOS |
| POST | `/api/safety/start` | Start a safety check-in |
| GET | `/api/safety` | View check-in history |
| GET | `/api/safety/active` | View active check-in |
| PUT | `/api/safety/:id/complete` | Complete a check-in |
| PUT | `/api/safety/:id/missed` | Update check-in status |
| GET | `/api/dashboard` | View dashboard information |

## Testing

The backend includes automated tests using Node.js's built-in test runner.

Run the tests from the server directory:

```bash
npm test
```

The test suite covers authentication, contact operations, SOS validation and safety check-in behaviour.

GitHub Actions is configured to run the backend test suite on pushes and pull requests.

For detailed test cases, results and known testing limitations, see:

[HerShield Testing Documentation](HerShield-docs/TESTING.md)

## Use of Code0

Code0 VS Code Extension was used during development as an AI-assisted coding and debugging tool.

Some of the activities included:

1. **Project Understanding:** Helped review the project structure, frontend components, backend routes, controllers and database models.
2. **Authentication Review:** Assisted in examining JWT authentication and handling requests from deleted user accounts.
3. **Backend Debugging:** Helped identify and address issues involving SOS alert handling, contact validation and safety check-in expiry.
4. **Testing Assistance:** Helped review API behaviour, identify edge cases and check test results.
5. **Code Review:** Assisted in reviewing error handling, validation and overall code organisation.

I reviewed the suggested changes and used code inspection and testing to understand their effect on the application.

For a more detailed record of Code0's involvement and verification, see:

[Code0 Usage Report](HerShield-docs/CODE0_REPORT.md)

## Known Limitations

- SOS email delivery depends on valid Gmail SMTP credentials and network availability.
- Live email delivery and the complete MongoDB Atlas workflow have not been established by the automated backend tests.
- Full browser end-to-end testing has not been completed.
- Browser location access requires localhost or HTTPS and user permission.
- JWT tokens are stored in browser localStorage, so protection against cross-site scripting is important.
- The application does not provide continuous background location tracking.

## Future Improvements

- Add automated frontend and browser end-to-end tests.
- Improve session and token security.
- Add rate limiting to authentication endpoints.
- Improve emergency notification reliability.
- Deploy the application for wider testing.

## Author

**Hiral Dhar**

Built as a MERN stack project to practise full-stack development, REST API design, authentication, database integration, debugging and testing.
