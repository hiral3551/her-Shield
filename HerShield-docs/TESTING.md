# HerShield Lite: Testing

**Run:** API tests by Code0 on a copy of the uploaded code, using Node 22 and a temporary local MongoDB 8.0. The real `.env`, Atlas database and Gmail account were not used.

## API and build tests
| ID | Test case | Expected | Actual | Result |
|---|---|---|---|---|
| T01 | Register a valid user | 201 with token | 201 with token | Pass |
| T02 | Register the same email again | 409 | 409 "Email is already registered" | Pass |
| T03 | 7-character password | 400 | 400 | Pass |
| T04 | Login with correct password | 200 with token | 200 with token | Pass |
| T05 | Login with wrong password | 401 | 401 "Wrong email or password" | Pass |
| T06 | No token or invalid token | 401 | 401 "Please log in again" | Pass |
| T07 | Password stored as bcrypt hash | Hash, not plain text | Starts with `$2a$` | Pass |
| T08 | Add a contact | 201 | 201 | Pass |
| T09 | Invalid phone number | 400 | 400 "Enter a valid phone number" | Pass |
| T10 | Edit a contact | 200, updated | 200, updated | Pass |
| T11 | Update with empty body | 400 | 200, nothing changed | **Fail** |
| T12 | Another user deletes the contact | 404 | 404 | Pass |
| T13 | SOS with coordinates | 201, saved | 201, saved; email not sent (no email access in test) | Pass (saving only) |
| T14 | SOS without coordinates | 201, null location | 201, null location | Pass |
| T15 | Only one coordinate, or latitude 100 | 400 | 400 for both | Pass |
| T16 | 7-minute check-in | 400 | 400 | Pass |
| T17 | Start a 5-minute check-in | 201 | 201 | Pass |
| T18 | Start a second while one is active | 409 | 409 | Pass |
| T19 | Mark missed before the deadline | Rejected | 400 "Session is active" | Pass |
| T20 | Complete, then complete again | 200 both, unchanged | 200 both, unchanged | Pass |
| T21 | Mark a completed session missed | Rejected | 400 "Session is completed" | Pass |
| T22 | Complete after the deadline (start time moved back) | Rejected, status missed | 400 "Session is missed" | Pass |
| T23 | Missed session records `completedAt` (as Code-Zero described) | Timestamp | `null` | **Fail** |
| T24 | Deleted account opens dashboard | 401 | 401 "Account not found" | Pass |
| T25 | Deleted account sends SOS | 401, no alert saved | 401, alert count unchanged | Pass |
| T26 | Frontend production build | Succeeds | Succeeded | Pass |

**Summary:** 24 passed, 2 failed (T11, T23).

## Browser and Frontend Verification

The frontend was checked in a browser to verify basic user-interface behaviour and form validation. The following observations were recorded.

| ID | Test case | Expected result | Observed result | Status |
|---|---|---|---|---|
| B01 | View SOS history with location data | A location link should be displayed for alerts containing coordinates. | Location link was visible in the browser screenshot. | Pass |
| B02 | View SOS history without location data | The interface should display "No location" when coordinates are unavailable. | "No location" was visible in the browser screenshot. | Pass |
| B03 | Submit the contact form without filling required fields | Browser validation should prevent submission and display a required-field message. | Browser displayed "Please fill out this field." | Pass |
| B04 | Deny browser location permission and trigger SOS | SOS alert should be saved without location information. | Not verified. | Not tested |
| B05 | Verify SOS email notification | An SOS notification email should reach the configured trusted contact. | Not verified because the real Gmail account was not used. | Not tested |
| B06 | Allow a safety check-in countdown to expire | The interface should display the missed check-in status or warning. | Not verified. | Not tested |
| B07 | Refresh the page during an active check-in | The active session should retain its correct state after refreshing. | Not verified. | Not tested |
| B08 | Log out and access the application root route | The application should redirect the logged-out user to the login page. | Not verified. | Not tested |

**Note:** Browser verification was limited to the observations recorded above. Tests marked "Not tested" were not included in the completed browser checks and should not be considered passed.
