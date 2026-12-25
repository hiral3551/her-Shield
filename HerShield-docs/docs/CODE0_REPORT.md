# Code0 Usage Report

## Project: HerShield Lite

HerShield Lite is a MERN stack safety-assistance application designed to help users manage trusted contacts, send emergency SOS alerts and maintain safety check-ins.

I used Code0 during development to understand parts of the application, review existing code, identify bugs, improve backend functionality and assist with testing.

The original application was developed by me. Code0 was used as a development assistant, not to generate the entire project.

## 1. Development Activities Using Code0

| No. | Development Activity | How Code0 Helped | Changes / Outcome |
|---|---|---|---|
| 1 | JWT Authentication | Helped identify an authentication issue where a user with a deleted account could potentially continue using an existing JWT. | Added a user-existence check in the authentication middleware so deleted accounts cannot continue accessing protected routes. |
| 2 | SOS Alert Handling | Helped review the SOS controller and identify an issue with the order of user lookup and alert creation. | Reviewed the request flow and identified the need to validate the user before creating an alert. The controller-level change was not independently confirmed; deleted-account access is covered by authentication middleware. |
| 3 | Safety Check-in Expiry | Helped investigate problems with expired safety sessions and status transitions. | Reviewed the expiry logic and implemented the missed-session timestamp correction. The latest test documentation records the regression fix. |
| 4 | Backend Validation | Helped review contact API validation and identify cases where empty updates could return misleading success responses. | Updated the contact update logic to reject requests containing no supported, non-empty fields with HTTP 400. |
| 5 | Code Quality and Testing | Helped review backend dependencies, test coverage and potential edge cases. | Identified dependency and testing improvements, reviewed the backend test suite and documented the remaining testing limitations. |

## 2. Verification and Testing

After making the changes, the implementation was checked against the backend test suite.

The latest documented test run recorded:

- **Total tests:** 20
- **Passed:** 20
- **Failed:** 0
- **Node.js version:** 22.16.0

The following areas were covered:

| Area | Verification |
|---|---|
| Authentication | Registration, login, password hashing, JWT creation and deleted-account handling. |
| Contact Management | Schema validation, invalid updates and user-specific contact updates. |
| SOS Alerts | Latitude validation, coordinate validation and deleted-account handling. |
| Safety Check-ins | Allowed durations, session creation, duplicate active sessions and missed-session timestamps. |

The test suite uses Node.js's built-in test runner and controlled database test doubles for controller testing.

# Screenshot

- TESTS USING CODEZERO (screenshots/test.png)

## 3. Independent Verification and Understanding

I reviewed the application changes and the available test results to understand how the fixes affect the existing functionality.

The main areas checked were:

1. **Authentication:** Verified through the authentication test coverage that protected requests reject deleted accounts.
2. **Contact Management:** Checked that empty or unsupported contact updates are rejected instead of returning a misleading success response.
3. **Safety Check-ins:** Reviewed the expiry logic to understand how overdue sessions transition to the missed status and record their completion timestamp.
4. **SOS Functionality:** Reviewed the validation flow to understand how user authentication and location validation protect the alert functionality.
5. **Backend Testing:** Reviewed the test output and confirmed that the documented latest run completed with 20 passing tests and no failures.

These checks helped me understand the changes rather than relying only on the code suggested by the AI assistant.

## 4. Testing Limitations

Although the backend tests cover important application logic, some areas still have limitations:

- The tests do not connect to the actual MongoDB Atlas database.
- Real SOS email delivery is not tested.
- The React frontend and browser workflows are not covered by the backend automated tests.
- Full end-to-end testing against a live database has not been performed.

These limitations are documented so that the current testing coverage is clear.

## 5. Conclusion

Using Code0 helped me approach debugging and code review more systematically. It was useful for identifying issues, understanding existing backend logic and improving the implementation.

I also reviewed the suggested changes and their corresponding test coverage to understand what was changed and why.

This experience helped me improve my understanding of authentication, API validation, database operations, error handling and backend testing while developing HerShield Lite.

