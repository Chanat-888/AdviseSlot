# AdviseSlot: Requirements Traceability

| Item | Value |
|---|---|
| Course | CPE 334, Semester 1/2026, Group Project |
| Owner of this document | Chanat Dachkhumhang (reviewer: Jeerasak Phisawong) |
| Related documents | `docs/srs.md` (v1.0), `docs/features.md`, `docs/decisions.md` |

## Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-10-28 | Chanat (drafted with an AI agent) | First matrix covering all FR, BR and NFR of SRS v0.2. Awaiting team review. |
| 0.2 | 2026-10-28 | Chanat (drafted with an AI agent) | Aligned with SRS v0.3 after review on PR #2: added AC-F04-07 (late slot 2 h or less rejected, D-23) and AC-F05-03 (Closed status, D-24), D-24 status names in AC-F05-01, v0.2 to v0.3 changes in section 6, findings in section 7 marked resolved. |
| 0.3 | 2026-11-04 | Chanat (drafted with an AI agent) | Sprint 1 contracts F-01 to F-03: added AC-F01-05 (login validation, 400) and AC-F02-02 (logout ends only the current session), with TEST-F01-05 and TEST-F02-02. Added section 6.2 (D-26, D-27). No change to requirement text. |
| 0.4 | 2026-11-04 | Chanat (drafted with an AI agent) | Review fix (PR #18): added AC-F01-06 (the database rejects an uppercase `User` email, D-26) with TEST-F01-06 to the FR-01 row, the Sprint 1 AC list and section 6.2. No change to requirement text. |
| 0.5 | 2026-11-05 | Chanat (drafted with an AI agent) | Release of Sprint 1: statuses of the Sprint 1 rows changed from Planned to Verified. No change to requirement text, AC or test IDs. Issue #14. |
| 0.6 | 2026-11-23 | Chanat (drafted with an AI agent) | Lab 7 change request #67, approved by TA Supachok Deetaweesukh on 2026-11-22 (D-31): BR-07 and AC-F07-06 rows revised, TEST-F07-08 added (parallel requests by one student), section 6.3 records the baseline change. |
| 0.7 | 2026-11-23 | Chanat (drafted with an AI agent) | Review of PR #80: red-test base and merge order in section 6.3; F-14 check 6 can fail only with `SAME_ADVISOR_BOOKING`. |
| 0.8 | 2026-11-23 | Chanat (drafted with an AI agent) | Release of Sprint 2: FR-10 to FR-15 and BR-11 to BR-15 filled with the AC and test IDs of the Sprint 2 contracts and set to Verified (Sprint 2); the Sprint 2 parts of BR-01 to BR-08, BR-16, NFR-02 and NFR-03 added and verified. NFR-06 (GCP part) and NFR-09 wait for the post-deploy check. Tested on `sprint-2` at `209af9a`. |
| 0.9 | 2026-11-23 | Chanat (drafted with an AI agent) | Sections 4 and 5 recounted against SRS v0.5 (same 45 requirements; BR-07 text changed by #67, D-31). The coverage check now counts requirements with AC/test IDs or evidence from Sprint 1 or 2 (40) and those allocated to Sprint 3 and not yet implemented (5). Review of PR #96: NFR-09 and the GCP part of NFR-06 set to Verified from the Sprint 2 deploy and post-deploy evidence (#91). |
| 0.10 | 2026-11-23 | Chanat (drafted with an AI agent) | Release candidate `v0.3.0-rc`: FR-16 filled with the AC and test IDs of the F-16 contract and set to Verified (Sprint 3); section 4 recounted (41 with AC/test or evidence, 4 allocated). Tested on `sprint-2` at `90dae53` (`evidence/release-rc-tests.txt`). |
| 0.11 | 2026-12-07 | Chanat (drafted with an AI agent) | Final matrix for `v1.0.0` (plan task P4, #143): new column "Result on `v1.0.0`"; FR-17 to FR-19 filled with the AC and test IDs of the F-17 to F-19 contracts; the Sprint 3 parts of BR-08, BR-09, BR-16, NFR-02, NFR-03, NFR-05 and NFR-07 added; NFR-10 verified by TEST-NFR10-01 on the deployed service (#137); NFR-06 and NFR-09 point to the `v1.0.0` deploy. NFR-07 is partly verified (section 8). Sections 4 and 5 recounted against SRS v1.0; section 8 added. |

## 1. How to read this matrix

- Feature (F-xx) and responsibility (R-xx) IDs are defined in `docs/features.md`.
- Sprint 1 rows list the planned AC and test IDs. They are elaborated in the Sprint 1
  feature contracts (Part E). `TEST-Fxx-nn` verifies `AC-Fxx-nn`.
- Sprint 2 and 3 rows already have a feature and a sprint. Their AC and tests are written
  in that sprint's contract.
- A requirement that spans sprints lists the Sprint 1 part with IDs and the later part as
  "defined in Sprint N contract".
- Final commit: `v1.0.0` = `main` `2bd9229` (release PR #135), the deployed version. Its CI run ("Deploy demo" 46904750998) passed 404 tests, 0 failed, 0 skipped (`evidence/final-ci-v1.txt`). Later commits on `sprint-3` change only docs, evidence and the NFR-10 script.
- **Result on `v1.0.0`:** **PASS** = every test in the row passed in that run (manual and deployed checks: the evidence file named in the row). No test failed or was skipped, so no row is FAIL or SKIPPED.
- Status: **Verified (all parts)** = every sprint's part of the requirement is implemented and tested. **Partly verified** = some of the verification the SRS asks for is missing (named in the row and in section 8). **Verified (Sprint 1)** = implemented and its Sprint 1 tests pass (release evidence in `evidence/`). **Verified (Sprint 2)** = implemented and its Sprint 2 contract tests pass on the release commit (`evidence/release-sprint-2-tests.txt`). **Verified (Sprint 3)** = implemented and its Sprint 3 contract tests pass on the release commit (`evidence/release-v1-tests.txt`, and `evidence/final-ci-v1.txt` on `v1.0.0`). **Verified (Sprint 1 and 2 parts)** = both sprints' parts pass (in this final version these requirements have no Sprint 3 part). **Verified (Sprint 1 part)** = the same for the Sprint 1 part of a requirement that continues in Sprint 2 or 3. **Planned** = AC and test IDs assigned, not yet implemented. **Allocated** =
  feature and sprint assigned, AC not yet written. Status is updated at each sprint review. In this final version no row is Planned or Allocated.

## 2. Matrix

### 2.1 Functional requirements

| Req | Feature / responsibility | Sprint | AC | Test | Status | Result on `v1.0.0` |
|---|---|---|---|---|---|---|
| FR-01 | F-01 Log in | 1 | AC-F01-01, AC-F01-02, AC-F01-05, AC-F01-06 | TEST-F01-01, TEST-F01-02, TEST-F01-05, TEST-F01-06 | Verified (Sprint 1) | PASS |
| FR-02 | F-02 Log out | 1 | AC-F02-01, AC-F02-02 | TEST-F02-01, TEST-F02-02 | Verified (Sprint 1) | PASS |
| FR-03 | F-03 Current user | 1 | AC-F03-01 | TEST-F03-01 | Verified (Sprint 1) | PASS |
| FR-04 | F-04 Create slot | 1 | AC-F04-01 | TEST-F04-01 | Verified (Sprint 1) | PASS |
| FR-05 | F-05 View own slots | 1 | AC-F05-01, AC-F05-03 | TEST-F05-01, TEST-F05-03 | Verified (Sprint 1) | PASS |
| FR-06 | F-06 View bookable slots | 1 | AC-F06-01 | TEST-F06-01 | Verified (Sprint 1) | PASS |
| FR-07 | F-07 Book slot | 1 | AC-F07-01 | TEST-F07-01 | Verified (Sprint 1) | PASS |
| FR-08 | F-08 View own bookings, F-09 Booking detail | 1 | AC-F08-01, AC-F09-01 | TEST-F08-01, TEST-F09-01 | Verified (Sprint 1) | PASS |
| FR-09 | F-09 Booking detail | 1 | AC-F09-02 | TEST-F09-02 | Verified (Sprint 1) | PASS |
| FR-10 | F-10 Student cancels booking | 2 | AC-F10-01, AC-F10-02, AC-F10-03, AC-F10-04, AC-F10-05 | TEST-F10-01, TEST-F10-02, TEST-F10-03, TEST-F10-04, TEST-F10-05 | Verified (Sprint 2) | PASS |
| FR-11 | F-11 Advisor cancels booking | 2 | AC-F11-01, AC-F11-02, AC-F11-03, AC-F11-04, AC-F11-05 | TEST-F11-01, TEST-F11-02, TEST-F11-03, TEST-F11-04, TEST-F11-05 | Verified (Sprint 2) | PASS |
| FR-12 | F-12 Edit slot | 2 | AC-F12-01, AC-F12-02, AC-F12-03, AC-F12-04, AC-F12-05, AC-F12-06, AC-F12-07 | TEST-F12-01, TEST-F12-02, TEST-F12-03, TEST-F12-04, TEST-F12-05, TEST-F12-06, TEST-F12-07 | Verified (Sprint 2) | PASS |
| FR-13 | F-13 Delete slot | 2 | AC-F13-01, AC-F13-02, AC-F13-03, AC-F13-04, AC-F13-05, AC-F13-06, AC-F13-07 | TEST-F13-01, TEST-F13-02, TEST-F13-03, TEST-F13-04, TEST-F13-05, TEST-F13-06, TEST-F13-07, TEST-F13-08 | Verified (Sprint 2) | PASS |
| FR-14 | F-14 Reschedule booking | 2 | AC-F14-01, AC-F14-02, AC-F14-03, AC-F14-04, AC-F14-05, AC-F14-06, AC-F14-07 | TEST-F14-01, TEST-F14-02, TEST-F14-03, TEST-F14-04, TEST-F14-05, TEST-F14-06, TEST-F14-07, TEST-F14-08 | Verified (Sprint 2) | PASS |
| FR-15 | F-15 Batch create slots | 2 | AC-F15-01, AC-F15-02, AC-F15-03, AC-F15-04, AC-F15-05, AC-F15-06 | TEST-F15-01, TEST-F15-02, TEST-F15-03, TEST-F15-04, TEST-F15-05, TEST-F15-06, TEST-F15-07 | Verified (Sprint 2) | PASS |
| FR-16 | F-16 Filter bookable slots | 3 | AC-F16-01, AC-F16-02, AC-F16-03, AC-F16-04, AC-F16-05, AC-F16-06 | TEST-F16-01, TEST-F16-02, TEST-F16-03, TEST-F16-04, TEST-F16-05, TEST-F16-06 | Verified (Sprint 3) | PASS |
| FR-17 | F-17 Appointment summary | 3 | AC-F17-01, AC-F17-02, AC-F17-03, AC-F17-04, AC-F17-05, AC-F17-06 | TEST-F17-01, TEST-F17-02, TEST-F17-03, TEST-F17-04, TEST-F17-05, TEST-F17-06 | Verified (Sprint 3) | PASS |
| FR-18 | F-18 Cancellation history | 3 | AC-F18-01, AC-F18-02, AC-F18-03, AC-F18-04, AC-F18-05, AC-F18-06 | TEST-F18-01, TEST-F18-02, TEST-F18-03, TEST-F18-04, TEST-F18-05, TEST-F18-06 (TEST-F18-06 E2E) | Verified (Sprint 3) | PASS |
| FR-19 | F-19 Late-slot notification | 3 | AC-F19-01, AC-F19-02, AC-F19-03, AC-F19-04, AC-F19-05, AC-F19-06, AC-F19-07 | TEST-F19-01, TEST-F19-02, TEST-F19-03, TEST-F19-04, TEST-F19-05, TEST-F19-06, TEST-F19-07 | Verified (Sprint 3) | PASS |

### 2.2 Business rules

| Req | Feature / responsibility | Sprint | AC | Test | Status | Result on `v1.0.0` |
|---|---|---|---|---|---|---|
| BR-01 | F-04; later F-12, F-15 | 1; 2 | AC-F04-01, AC-F12-01, AC-F15-01 | TEST-F04-01, TEST-F12-01, TEST-F15-01, TEST-F15-07 | Verified (Sprint 1 and 2 parts) | PASS |
| BR-02 | F-04; later F-12, F-15 | 1; 2 | AC-F04-02, AC-F12-02, AC-F15-02 | TEST-F04-02, TEST-F12-02, TEST-F15-02 | Verified (Sprint 1 and 2 parts) | PASS |
| BR-03 | F-04; later F-12, F-15 | 1; 2 | AC-F04-03, AC-F12-02, AC-F15-02 | TEST-F04-03, TEST-F12-02, TEST-F15-02 | Verified (Sprint 1 and 2 parts) | PASS |
| BR-04 | F-04; later F-12, F-15 | 1; 2 | AC-F04-04, AC-F12-03, AC-F15-03 | TEST-F04-04, TEST-F12-03, TEST-F15-03 | Verified (Sprint 1 and 2 parts) | PASS |
| BR-05 | F-07; later F-14 | 1; 2 | AC-F07-02, AC-F07-03, AC-F14-04, AC-F14-06 | TEST-F07-02, TEST-F07-03, TEST-F14-04, TEST-F14-06, TEST-F14-08 | Verified (Sprint 1 and 2 parts) | PASS |
| BR-06 | F-06, F-07; later F-14 | 1; 2 | AC-F06-02, AC-F07-04, AC-F14-03 | TEST-F06-02, TEST-F07-04, TEST-F14-03 | Verified (Sprint 1 and 2 parts) | PASS |
| BR-07 | F-07, F-08; later F-14 | 1; 2 | AC-F07-06, AC-F08-01, AC-F14-05 | TEST-F07-06, TEST-F07-08, TEST-F08-01, TEST-F14-05 | Verified (Sprint 1 and 2 parts); rule revised by #67 (D-31), red then green in PR #82 | PASS |
| BR-08 | R-01, F-04, F-05; later F-12, F-13, F-15, F-17 | 1; 2, 3 | AC-F04-05, AC-F05-02; AC-F12-07, AC-F13-05, AC-F15-06; AC-F17-04, AC-F17-06 | TEST-F04-05, TEST-F05-02, TEST-F12-07, TEST-F13-05, TEST-F15-06, TEST-F17-04, TEST-F17-06 | Verified (all parts) | PASS |
| BR-09 | R-01, F-05, F-06, F-07, F-08, F-09; later F-16, F-17, F-18, F-19 | 1; 3 | AC-F05-01, AC-F06-03, AC-F07-07, AC-F08-01, AC-F09-03; AC-F16-05, AC-F17-04, AC-F18-03, AC-F19-07 | TEST-F05-01, TEST-F06-03, TEST-F07-07, TEST-F08-01, TEST-F09-03, TEST-F16-05, TEST-F17-04, TEST-F18-03, TEST-F19-07 | Verified (all parts) | PASS |
| BR-10 | R-01, F-01, F-02 | 1 | AC-F01-04, AC-F02-01, AC-F02-02 | TEST-F01-04, TEST-F02-01, TEST-F02-02 | Verified (Sprint 1) | PASS |
| BR-11 | F-10, F-14 | 2 | AC-F10-02, AC-F14-02 | TEST-F10-02, TEST-F14-02 | Verified (Sprint 2) | PASS |
| BR-12 | F-11 | 2 | AC-F11-02, AC-F11-03 | TEST-F11-02, TEST-F11-03 | Verified (Sprint 2) | PASS |
| BR-13 | F-10, F-11 | 2 | AC-F10-04, AC-F12-04, AC-F13-03, AC-F14-01 | TEST-F10-04, TEST-F12-04, TEST-F13-03, TEST-F14-01 | Verified (Sprint 2) | PASS |
| BR-14 | F-12, F-13 | 2 | AC-F12-04, AC-F13-02, AC-F13-07 | TEST-F12-04, TEST-F13-02, TEST-F13-07 | Verified (Sprint 2) | PASS |
| BR-15 | F-14 | 2 | AC-F14-01, AC-F14-02, AC-F14-03, AC-F14-04, AC-F14-05, AC-F14-06 | TEST-F14-01, TEST-F14-02, TEST-F14-03, TEST-F14-04, TEST-F14-05, TEST-F14-06, TEST-F14-08 | Verified (Sprint 2) | PASS |
| BR-16 | Rule: F-04, F-06, F-07; later F-15, F-16. Notification: F-19 | 1 (rule); 2 (batch); 3 (notification) | AC-F04-06, AC-F04-07, AC-F06-02, AC-F07-05; AC-F12-05, AC-F15-04; AC-F16-03; notification: AC-F19-01, AC-F19-02, AC-F19-03, AC-F19-04 | TEST-F04-06, TEST-F04-07, TEST-F06-02, TEST-F07-05, TEST-F12-05, TEST-F15-04, TEST-F16-03, TEST-F19-01, TEST-F19-02, TEST-F19-03, TEST-F19-04 | Verified (all parts) | PASS |

### 2.3 Non-functional requirements

| Req | Feature / responsibility | Sprint | AC | Test | Status | Result on `v1.0.0` |
|---|---|---|---|---|---|---|
| NFR-01 | R-01, F-01 | 1 | AC-F01-03 | TEST-F01-03 | Verified (Sprint 1) | PASS |
| NFR-02 | R-01 (all protected endpoints) | 1; extended in 2, 3 | AC-R01-01; Sprint 2 and 3 routes added to the route inventory (F-16 `GET /api/advisors`, F-17 `GET /api/summary`, F-18 `GET /api/bookings/history`, F-19 `GET /api/notifications` and `POST /api/notifications/:id/read`) | TEST-R01-01 (route inventory covers every protected route of `v1.0.0`) | Verified (all parts) | PASS |
| NFR-03 | R-01, F-04, F-05, F-06, F-07, F-09; later F-10 to F-19 | 1; extended in 2, 3 | AC-F04-05, AC-F05-02, AC-F06-04, AC-F07-07, AC-F09-03; AC-F10-05, AC-F11-05, AC-F12-07, AC-F13-05, AC-F14-07, AC-F15-06; AC-F16-06, AC-F17-06, AC-F18-03, AC-F19-07 | TEST-F04-05, TEST-F05-02, TEST-F06-04, TEST-F07-07, TEST-F09-03, TEST-F10-05, TEST-F11-05, TEST-F12-07, TEST-F13-05, TEST-F14-07, TEST-F15-06, TEST-F16-06, TEST-F17-06, TEST-F18-03, TEST-F19-07 | Verified (all parts) | PASS |
| NFR-04 | F-07 | 1 | AC-F07-03 | TEST-F07-03 | Verified (Sprint 1) | PASS |
| NFR-05 | F-04, F-06, F-07; later F-16, F-17 | 1; 3 | AC-F04-02, AC-F06-02, AC-F07-04, AC-F07-05; AC-F16-02, AC-F17-02 | TEST-F04-02, TEST-F06-02, TEST-F07-04, TEST-F07-05, TEST-F16-02, TEST-F17-02 | Verified (all parts) | PASS |
| NFR-06 | R-04 | 1 (local); 2 (GCP) | AC-R04-01; GCP part: DoD R8 post-deploy check | TEST-R04-01 (manual restart check, last run `evidence/r04-restart-v1.txt`); GCP: `evidence/post-deploy-sprint-2.txt`, and for `v1.0.0` `evidence/post-deploy-v1.txt` (bookings and notifications from before the deploy still there) | Verified (all parts) | PASS |
| NFR-07 | R-02; later F-16, F-17 | 1; 3 | AC-F01-02, AC-F01-05, AC-R02-01, AC-R02-02; Sprint 3: AC-F16-04, AC-F17-05 (400 message shown on the page) | TEST-F01-02, TEST-F01-05, TEST-R02-01, TEST-R02-02 (E2E); TEST-F16-04, TEST-F17-05 and their E2E steps (journey tests 9 and 11) | Partly verified: the Sprint 3 E2E checks for BR-11, BR-15 and BR-16 are not done (section 8) | PASS for the listed tests; 3 E2E checks missing |
| NFR-08 | R-03 | 1 | AC-R03-01 | TEST-R03-01 (PR checklist and secret scan) | Verified (Sprint 1) | PASS |
| NFR-09 | R-04 | 2 | Sprint 2 DoD R7: the app runs from the Docker image with configuration from environment variables (`docs/labs/lab-05/deployment.md` section 2) | CI "Verify production Dockerfile builds" (`.github/workflows/ci-docker.yml`); `v1.0.0` deploy run 46904750998 (image `2bd9229`, revision `adviseslot-00009-rzn`, smoke test passed) | Verified (Sprint 2) | PASS |
| NFR-10 | F-06, R-04 | 3 | TEST-NFR10-01 "Then": p95 of 50 requests under 500 ms with 1,000 extra slots, on the deployed service (`docs/sprints/sprint-3/nfr10-speed-test.md`) | TEST-NFR10-01 (script `scripts/nfr10/nfr10-browser.js`, `evidence/nfr10-v1.txt`: p95 186 ms, 1,010 slots in the list, on the deployed `2bd9229`) | Verified (Sprint 3) | PASS |

## 3. Planned Sprint 1 acceptance criteria

One-line intent of each planned AC. Part E elaborates them with preconditions, steps and
expected results.

| AC | Intent | Covers |
|---|---|---|
| AC-F01-01 | Valid email and password create a session cookie and return name and role. | FR-01 |
| AC-F01-02 | Wrong password or unknown email returns 401 with the same generic message and no session. | FR-01, NFR-07 |
| AC-F01-03 | The seeded user's stored password is a bcrypt hash (cost 12), never the plaintext. | NFR-01 |
| AC-F01-04 | A session is rejected (401) once 2 hours have passed since login. | BR-10 |
| AC-F01-05 | A login body that fails validation is rejected with 400 `VALIDATION_ERROR`, with no session. | FR-01, NFR-07 |
| AC-F01-06 | The database rejects a `User` whose email has uppercase letters, so two users cannot differ only by case (D-26). | FR-01 |
| AC-F02-01 | After logout, a request with the old session cookie returns 401. | FR-02, BR-10 |
| AC-F02-02 | Logout ends only the current session; other sessions of the same user stay valid. | FR-02, BR-10 |
| AC-F03-01 | A logged-in user gets their own id, name, email and role. | FR-03 |
| AC-F04-01 | Advisor creates a slot from a start time; end is start + 30 min, and any client-sent end is ignored. | FR-04, BR-01 |
| AC-F04-02 | Saturday/Sunday, a start not on :00/:30, a start before 08:00 or an end after 18:00 is rejected. | BR-02, NFR-05 |
| AC-F04-03 | A start time in the past is rejected. | BR-03 |
| AC-F04-04 | A slot overlapping another of the advisor's own slots is rejected. | BR-04 |
| AC-F04-05 | A student creating a slot gets 403. | BR-08, NFR-03 |
| AC-F04-06 | A slot created at or after its normal BR-06 deadline, starting more than 2 hours from now, is accepted (late slot). | BR-16 |
| AC-F04-07 | A late slot that starts 2 hours or less from now is rejected with 422 `SLOT_UNBOOKABLE` and no slot is stored. | BR-16 (D-23) |
| AC-F05-01 | Advisor sees only their own slots, each with a D-24 status (Open, Booked, Closed, Passed) and the student's name when Booked. | FR-05, BR-09 |
| AC-F05-02 | A student requesting the advisor slot list gets 403. | BR-08, NFR-03 |
| AC-F05-03 | An unbooked future slot whose booking deadline has passed shows as Closed, not Open. | FR-05 (D-24) |
| AC-F06-01 | Student sees bookable slots of all advisors with advisor name, start, end and deadline. | FR-06 |
| AC-F06-02 | Booked slots, past slots and slots past their deadline are excluded; a late slot stays listed until 2 h before start. | BR-06, BR-16, NFR-05 |
| AC-F06-03 | The bookable-slot response contains no booker identity. | BR-09 |
| AC-F06-04 | An advisor requesting the bookable-slot list gets 403. | NFR-03 |
| AC-F07-01 | Student books a bookable slot and gets an ACTIVE booking. | FR-07 |
| AC-F07-02 | Booking an already booked slot returns 409 `SLOT_TAKEN`. | BR-05 |
| AC-F07-03 | 10 concurrent requests for one open slot create exactly 1 active booking. | BR-05, NFR-04 |
| AC-F07-04 | Deadline boundaries: morning slot 17:59 previous day accepted, 18:00 rejected; afternoon slot 2 h 01 min before accepted, exactly 2 h rejected. | BR-06, NFR-05 |
| AC-F07-05 | A late slot is bookable until 2 h before start and rejected from then on. | BR-16, NFR-05 |
| AC-F07-06 | A student holds at most two active bookings and at most one with the same advisor; ended and cancelled bookings do not count; this also holds for parallel requests by the same student (revised by #67). | BR-07 |
| AC-F07-07 | An advisor booking gets 403; the student id is taken from the session, not the request. | BR-09, NFR-03 |
| AC-F08-01 | Student sees only their own bookings, upcoming and past; an ended ACTIVE booking shows as "Passed". | FR-08, BR-07, BR-09 |
| AC-F09-01 | The booking's student opens its detail. | FR-08 |
| AC-F09-02 | The slot's advisor opens the booking's detail. | FR-09 |
| AC-F09-03 | Another student or another advisor gets 404 with no booking data. | BR-09, NFR-03 |
| AC-R01-01 | Every protected Sprint 1 endpoint returns 401 to an unauthenticated request, with no private data. | NFR-02 |
| AC-R02-01 | Rejected requests return 4xx with `code` and `message`; no stack trace or SQL error in the body. | NFR-07 |
| AC-R02-02 | The UI shows the server's error message (E2E, for example a rejected booking). | NFR-07 |
| AC-R03-01 | No secret in Git or the client bundle; all configuration from environment variables. | NFR-08 |
| AC-R04-01 | A booking created before a server restart is still retrievable after it. | NFR-06 |

## 4. Coverage check

| Type | In SRS v1.0 | Mapped to a feature or responsibility | With AC and test IDs or evidence | PASS on `v1.0.0` | Partly verified | Uncovered |
|---|---|---|---|---|---|---|
| FR | 19 (FR-01 to FR-19) | 19 | 19 | 19 | 0 | 0 |
| BR | 16 (BR-01 to BR-16) | 16 | 16 | 16 | 0 | 0 |
| NFR | 10 (NFR-01 to NFR-10) | 10 | 10 | 9 | 1 (NFR-07) | 0 |
| **Total** | **45** | **45** | **45** | **44** | **1** | **0** |

SRS v1.0 has the same 45 requirements as v0.5. Every feature F-01 to F-19 and responsibility
R-01 to R-04 traces back to at least one requirement, so no feature exists without a requirement.

## 5. Uncovered requirements

None. Every FR, BR and NFR in SRS v1.0 is mapped to a feature or responsibility, has AC and test
IDs or evidence, and was checked on `v1.0.0`.

## 6. Approved changes (SRS v0.1 to v0.2)

Approved by the team on 2026-10-28 and recorded in `docs/decisions.md`. Questions Q-01 to Q-03 were closed by these decisions.

| Change | Decision | Effect on requirements | Effect on features |
|---|---|---|---|
| Weekdays only | D-14 | BR-02 extended; A-02 replaced | F-04, F-12, F-15 |
| Start times on :00 or :30 | D-15 | BR-02 extended | F-04, F-12, F-15 |
| Late slots allowed, bookable until 2 h before, in-app notification | D-16 | BR-16 added; BR-06 gets an exception; FR-19 added; A-03 replaced | F-04, F-06, F-07, F-15 (rule); F-19 (new, Sprint 3) |
| Ended bookings shown as "Passed", not counted toward the limit | D-17 | BR-07 extended; A-04 "Completed" renamed "Passed" | F-07, F-08 |
| Advisor cancels until the slot starts; student sees the reason | D-18 | BR-12 changed from "before the slot ends" to "until the slot starts", student sees the reason | F-11 |
| Reschedule and batch slot creation stay in scope | D-19 | FR-14, FR-15 kept | F-14, F-15 |
| Summary shows counts plus upcoming appointments | D-20 | No SRS text change in v0.2 (see finding 1) | F-17 |
| Session lasts 2 hours, no renewal | D-21 | BR-10 changed from 12 hours to 2 hours | F-01, F-02, R-01 |
| 12-hour cancel limit plus deadline rule answer "cancellation limits" | D-22 | Q-03 closed; no requirement change | none |
| Public holidays not blocked | none (team note) | A-06 added | none |

### 6.1 SRS v0.2 to v0.3

Approved on 2026-10-28 in the review of PR #1.

| Change | Decision | Effect on requirements | Effect on features |
|---|---|---|---|
| Late slot starting 2 h or less from now is rejected | D-23 | BR-16 extended with `SLOT_UNBOOKABLE`; FR-19 notifies only for created late slots | F-04 (AC-F04-07), F-19 |
| One status vocabulary | D-24 | FR-05, BR-07, A-04 use Open/Booked/Closed/Passed and Upcoming/Passed/Cancelled | F-05 (AC-F05-03), F-08 |
| Summary includes the open count | D-20 | FR-17 updated | F-17 |
| Reschedule checks BR-07 as if the old booking were released | none (clarification) | BR-15 | F-14 |
| Freed slot uses the BR-06 or BR-16 deadline | none (clarification) | BR-13 | F-10, F-11 |
| NFR-07 Sprint 3 check defined | none (clarification) | NFR-07 | R-02 |
| PostgreSQL runs in Docker for local development | D-25 | No requirement change | R-04 |

### 6.2 Contract-time decisions (2026-11-04)

Recorded while writing the Sprint 1 contracts.

| Change | Decision | Effect on requirements | Effect on features |
|---|---|---|---|
| Login email is trimmed and lowercased | D-26 | No requirement change | F-01 (AC-F01-01, AC-F01-06) |
| Cut line if the Sprint 1 release is at risk | D-27 | No requirement change | F-08, F-09 (UI screens only) |

### 6.3 Lab 7 change request #67 (SRS v0.4 to v0.5)

Approved by TA Supachok Deetaweesukh on 2026-11-22, on two conditions: the teammate reviews the revised contract before the code change, and parallel booking requests by the same student are tested. Old baseline: tag `v0.1.0-sprint-1`; deployed pre-change version: `main` = `c4dc3b4`. The red tests run on the `sprint-2` commit right before the Lab 7 implementation commit (same BR-07 code as `c4dc3b4`); #67 merges before the F-13 code PR (F-07 section 8.1).

| Change | Decision | Effect on requirements | Effect on features |
|---|---|---|---|
| At most two active bookings per student, at most one with the same advisor (was one in total) | D-31 (replaces D-10) | BR-07 changed; FR-07 unchanged | F-07 (check 4a/4b, new 409 `SAME_ADVISOR_BOOKING`, AC-F07-06, TEST-F07-06 revised, TEST-F07-08 new, E2E second-booking step); F-08 regression only; F-14 check 6 (`SAME_ADVISOR_BOOKING` only, AC-F14-05) |

## 7. Findings for SRS owner

All eight findings from v0.1 of this matrix are resolved.

| # | Finding | Resolution |
|---|---|---|
| 1 | FR-17 omitted the open count from D-20. | Fixed in SRS v0.3: FR-17 lists slots, booked, cancelled and open. |
| 2 | BR-15 did not say how BR-07 applies to a reschedule. | Fixed in SRS v0.3: BR-07 is checked as if the old booking were released. |
| 3 | BR-13 did not cover the late-slot deadline. | Fixed in SRS v0.3: the BR-06 or BR-16 deadline applies. |
| 4 | NFR-07 Sprint 3 scope was undefined. | Fixed in SRS v0.3: E2E checks of error messages for Sprint 2 and 3 rejections. |
| 5 | FR-05 status for a future slot past its deadline was unclear. | Fixed in SRS v0.3 (D-24): new Closed status, covered by AC-F05-03. |
| 6 | SRS "Passed" vs SDS "completed". | Fixed in SRS v0.3 and SDS v0.3 (D-24). |
| 7 | SDS lacked the Notification design (FR-19) and a history endpoint (FR-18). | Fixed in SDS v0.3 by the SDS owner. |
| 8 | A-06 listed before A-05. | Fixed in SRS v0.3. |

## 8. Final results and known gaps (`v1.0.0`)

| Check | Result | Evidence |
|---|---|---|
| Automated tests on `2bd9229` | 404 passed, 0 failed, 0 skipped: server 377 (27 files), E2E 13, deploy scripts 5 + 9 | `evidence/final-ci-v1.txt` |
| Deploy and post-deploy check (DoD R5 to R8) | PASS | `evidence/post-deploy-v1.txt` |
| Restart check (TEST-R04-01) | PASS | `evidence/r04-restart-v1.txt` |
| NFR-10 speed test (TEST-NFR10-01) | PASS, p95 186 ms | `evidence/nfr10-v1.txt` |

Known gaps (not failures; none of them changes a test result):

- **NFR-07, Sprint 3 E2E part.** The SRS asks for E2E checks that the UI shows the server's message
  for the cancel window (BR-11), a failed reschedule (BR-15) and an unbookable late slot (BR-16).
  The journey has no such step. These rejections are covered by API tests (for example TEST-F10-02,
  TEST-F14-04, TEST-F04-07), and the pages show server messages in the same way as the F-16 and
  F-17 E2E steps, but the three E2E checks were not written. A BR-16 E2E step cannot be timed on the
  real clock (F-19 contract v0.3).
- F-11 (advisor cancel) and F-14 (reschedule) have no E2E step; their test plans had none.
- The client has no unit tests; the UI is covered by the Playwright journey only.
- DEF-03 (UAT #129 item 4, Minor, `docs/final/part-d-defects-debt-dod.md`): a student who opens `/schedule` sees the advisor's create form. The server
  refuses the create (403), so no requirement fails; it is left for a later version.
