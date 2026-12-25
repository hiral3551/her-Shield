# Code-Zero Usage Report

## Project

HerShield Lite is a MERN stack safety-assistance prototype. This report records Code-Zero's assistance with understanding, reviewing, fixing and checking the project. Code-Zero did not create the original application.

## Development and review assistance

| Area | Assistance provided |
|---|---|
| Project walkthrough | Explained the frontend and backend folder structures, React pages/components, Express routes, Mongoose models, and the React-to-API-to-MongoDB request flow. |
| Backend review | Reviewed route validation, HTTP status codes, async/database error handling, and user-scoped database queries. |
| Authentication | Traced bcrypt password hashing/comparison, JWT creation and verification, token storage, and protected routes. |
| Bug and quality reviews | Reviewed component behavior, API calls, location handling, MongoDB use, dependencies, project structure and missing tests. Produced a manual test checklist. |
| JWT middleware | Added a MongoDB user-existence check after JWT verification; protected requests for deleted or unknown accounts return 401. |
| SOS creation | Checked that the account exists before inserting an SOS alert, preventing alerts from being created for missing users. |
| Safety sessions | Ensured expiry records `status: missed` and `completedAt` together. Session transitions use an `active` status condition so completed or missed sessions are not overwritten. |
| Contact updates | Added HTTP 400 validation for empty, unsupported-only, and blank/non-string supported-field update bodies before any update is attempted. |
| Check-in refresh behavior | Made the missed-session notice derive from session history so it remains visible after a page refresh. |
| Email dependency and documentation | Declared Nodemailer in the server package and updated setup/known-limitations notes to match the code. |

## Verification performed

| Check | Result |
|---|---|
| Frontend production build | `npm run build` succeeded after the check-in refresh change. |
| Backend syntax | `node --check` succeeded for all 17 backend JavaScript source files. |
| T11 empty/invalid contact update | Focused controller checks returned 400 and confirmed no database update call was made. |
| T23 missed-session timestamp | Focused model/controller checks confirmed expiry and missed transitions set `completedAt`; already terminal sessions remained unchanged. |
| Additional backend edge checks | Mocked checks covered invalid/expired JWTs, user-scoped contact queries, missing-contact deletion, multiple SOS requests, completing a missed session, and starting a session after completion. |
| Dependency audit | Root package reported no advisories. Server reported two critical production advisories and two moderate development advisories; client reported one high and one moderate production advisory. Suggested production fixes are major upgrades requiring Node 20+, while the project documentation currently states Node 18+. No audit-driven upgrades were made. |

Focused checks used model stubs; they are not live MongoDB integration tests. The server package currently has no automated test script. Existing test results in `TESTING.md` describe a separate earlier run against a copy of the project and should not be read as a current end-to-end run.

## Still requires manual verification

- Connect the configured MongoDB instance and exercise the API against it.
- Send a real SOS email using configured Gmail credentials.
- In a browser, deny location permission and confirm the SOS is recorded without coordinates.
- Observe a check-in expire, refresh during an active check-in, and confirm the countdown/warning behavior.
- Log out and confirm navigation to login and blocked dashboard access.

