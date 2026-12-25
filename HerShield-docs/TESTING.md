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

## Browser tests
| ID | Test case | Expected | Actual | Result |
|---|---|---|---|---|
| U01 | SOS history with location | Location link shown | Seen in screenshot | Pass |
| U02 | SOS history without location | "No location" | Seen in screenshot | Pass |
| U03 | Submit empty contact form | Browser blocks it | "Please fill out this field" seen in screenshot | Pass |
| U04 | Deny location permission, then SOS | Alert saved without location | | Not run |
| U05 | SOS email reaches a contact | Email received | | Not run |
| U06 | Let the countdown expire on screen | Missed warning shown | | Not run |
| U07 | Refresh during a check-in | Timer does not reset | | Not run |
| U08 | Log out, then open `/` | Login page | | Not run |
