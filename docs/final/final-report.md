# AdviseSlot: CPE 334 Final Project Delivery

Source of the one PDF we submit on LEB2 (plan task P7). Each heading is a handout requirement.
Content that already has its own file is not copied: a line `<!-- include: path -->` marks where the
PDF build puts that whole file, and the line above it names the file so it can be read here too.
`<!-- excerpt: path lines -->` puts those lines of the file at `v1.0.0` into the PDF. Page numbers
are filled in by the PDF build, and so is `(PDF commit)`, the commit the PDF is built from.

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-29 | Chanat (drafted with an AI agent) | Outline only: cover, navigation, Parts A–E, appendices, open items. Awaiting team review. |
| 0.2 | 2026-12-08 | Chanat (drafted with an AI agent) | (#152) Filled after `v1.0.0` and the final docs (#136 to #151): cover facts, A1 completion table, the two D2 test excerpts, D3 red/green table, D4 UAT results, D7 deploy evidence, includes for Parts A, B, C, D and the appendices. Left: Part E video (B2) and, if it happens, the docs-only release. Review of #153: D4 names DEF-03, the real defect the re-test found. Awaiting team review. |
| 0.3 | 2026-12-10 | Chanat (drafted with an AI agent) | Part E filled from the recorded video (B2): title, link, release and timestamp index; cover video link. Awaiting team review. |
| 1.0 | 2026-12-10 | Chanat (drafted with an AI agent) | (#159) Final: cover names the `sprint-3` commit of the submitted documents (no docs-only release, so the deployed version stays `2bd9229`), Part E points to the known limitations (review of #158), open items removed. |

## Cover

| Item | Value |
|---|---|
| Course | CPE 334, Semester 1/2026, Final Project Delivery (100 points) |
| Students | Chanat Dachkhumhang, 67070503409 (@Chanat-888); Jeerasak Phisawong, 67070503461 (@ShitheadQuin) |
| Group | EN-017_P1, section 131 |
| Theme / context | 1. Appointment and Scheduling System: office-hour advising appointments between students and advisors |
| Repository | https://github.com/Chanat-888/AdviseSlot |
| Submitted release | Tag `v1.0.0` = `main` `2bd9229` (release PR #135, merged 2 Dec 2026, tagged 5 Dec 2026) |
| Final documents | `sprint-3` at `(PDF commit)`: the documents and evidence added after `v1.0.0`, with no code change. No docs-only release was made, because a release into `main` would redeploy the app and change the deployed version shown in the demos |
| Deployed URL | https://adviseslot-nfnam6jppq-as.a.run.app |
| Deployed version | `GET /api/version` = `2bd922947ddce561020705338de3c6126bc6c912`; Cloud Run revision `adviseslot-00009-rzn`, deploy run 46904750998 |
| Demo video | https://youtu.be/a8E4-EZ1IUs (unlisted, anyone with the link can view; Part E) |

Sources: names and IDs from `docs/srs.md`; release and deploy facts from `evidence/post-deploy-v1.txt`.

## Navigation

| Part | Points | Content | Pages | Main IDs |
|---|---|---|---|---|
| A Final working product | 35 | Completion table, 18 demonstrations on `v1.0.0` | (PDF) | F-01 to F-19 |
| B Process and team evidence | 15 | Release history, two chains, contributions, AI use | (PDF) | PRs, Issues, tags |
| C Requirements and traceability | 20 | Matrix with final results, NFR-10, approved changes | (PDF) | FR, BR, NFR |
| D Final QA and Definition of Done | 20 | CI, test excerpts, TDD, UAT, defects, debt, DoD, deploy, setup | (PDF) | UAT-01 to UAT-10, DEF, TD |
| E Demo video | 10 | Title, link, release, timestamps | (PDF) | B2 |
| Appendices | | SRS, features, SDS, decisions, contracts, release notes, UAT sheet | (PDF) | A1 to A7 |

Known limitations are listed once, in D5 (Part D register, section 3), and other parts refer to it.

## Part A: Final working product (35)

### A1. Feature completion table

All 19 features are done and in `v1.0.0`. "First release" is the first tag that contained the feature;
every later tag keeps it. Contracts are in Appendix A4; the tests per acceptance criterion are in C1.

| Feature | Name | Sprint | Role | First release | Status in `v1.0.0` |
|---|---|---|---|---|---|
| F-01 | Log in | 1 | Anyone | `v0.1.0-sprint-1` | Done |
| F-02 | Log out | 1 | Any | `v0.1.0-sprint-1` (Logout fix #58 in `c4dc3b4`) | Done |
| F-03 | Current user | 1 | Any | `v0.1.0-sprint-1` | Done |
| F-04 | Create slot | 1 | Advisor | `v0.1.0-sprint-1` | Done |
| F-05 | View own slots | 1 | Advisor | `v0.1.0-sprint-1` | Done |
| F-06 | View bookable slots | 1 | Student | `v0.1.0-sprint-1` | Done |
| F-07 | Book slot | 1 | Student | `v0.1.0-sprint-1` (BR-07 change #67 in `v0.2.0-sprint-2`) | Done |
| F-08 | View own bookings | 1 | Student | `v0.1.0-sprint-1` | Done |
| F-09 | Booking detail | 1 | Student, Advisor | `v0.1.0-sprint-1` | Done |
| F-10 | Student cancels booking | 2 | Student | `v0.2.0-sprint-2` | Done |
| F-11 | Advisor cancels booking | 2 | Advisor | `v0.2.0-sprint-2` | Done |
| F-12 | Edit slot | 2 | Advisor | `v0.2.0-sprint-2` | Done |
| F-13 | Delete slot | 2 | Advisor | `v0.2.0-sprint-2` | Done |
| F-14 | Reschedule booking | 2 | Student | `v0.2.0-sprint-2` | Done |
| F-15 | Batch create slots | 2 | Advisor | `v0.2.0-sprint-2` | Done |
| F-16 | Filter bookable slots | 3 | Student | `v0.3.0-rc` | Done |
| F-17 | Appointment summary | 3 | Advisor | `v1.0.0-rc` | Done |
| F-18 | Cancellation history | 3 | Student, Advisor | `v1.0.0-rc` | Done |
| F-19 | Late-slot notification | 3 | Student | `v1.0.0-rc` | Done |

Sources: `docs/features.md` (Appendix A2), release notes of each tag (`docs/sprints/*/release-notes*.md`).

### A2. Program demonstrations

`docs/final/part-a-demos.md` (S8): 18 captioned demos on the deployed `v1.0.0`, covering the major
journeys of all three sprints, saved data read again (9, 12, 16, 17), rule rejections (2, 7) and
backend refusals for a wrong role, someone else's record and no session (10, 11, 18).

<!-- include: docs/final/part-a-demos.md -->

## Part B: Process and team evidence (15)

`docs/final/part-b-process.md` (P6): B1 release and history table (section 1), B2 two Issue/PR chains
(section 2), B3 contribution table (section 3), B4 AI-use declaration (section 4).

<!-- include: docs/final/part-b-process.md -->

## Part C: Requirements and traceability (20)

### C1. Requirement-to-verification matrix

`docs/traceability.md` (P4): every FR, BR and NFR with its acceptance criteria, test IDs and files,
the result on `v1.0.0` and the final commit. Section 8 lists the final results and known gaps:
45 of 45 requirements have an AC and a test, 44 PASS, NFR-07 partly verified (the BR-11, BR-15 and
BR-16 messages are checked by API tests, not by E2E).

<!-- include: docs/traceability.md -->

### C2. NFR results against targets

NFR-10 (bookable list p95 under 500 ms with 1,000 slots, 50 requests): measured on the deployed
`v1.0.0`, p95 186 ms, PASS (`evidence/nfr10-v1.txt`). Method and script:

<!-- include: docs/sprints/sprint-3/nfr10-speed-test.md -->

The other NFRs (access control, error format, secrets, persistence, deployability) are rows of C1.

### C3. Approved changes

The Lab 7 change request #67 changed BR-07 to "at most two active bookings, at most one per advisor"
(D-31); C1 section 6 lists the changes and the decisions that came from them. All decisions D-01 to
D-33 are in Appendix A4 (`docs/decisions.md`).

## Part D: Final QA and Definition of Done (20)

### D1. Final build, test and CI output

CI job `test-and-docker` on the release commit `v1.0.0` = `2bd9229` (run 46904750998): server 377
tests in 27 files, E2E 13, deploy-script tests 5 + 9, client and Docker builds OK. **404 passed,
0 failed, 0 skipped.**

<!-- include: evidence/final-ci-v1.txt -->

### D2. Two test excerpts

**Domain rule across features: BR-07 (D-31), `TEST-F07-06`.** A student may have at most two active
bookings, and at most one with the same advisor. The test inserts the bookings directly with Prisma,
logs in as the student, calls `POST /api/bookings`, and checks the status, the error body and that no
row was added. Result on `v1.0.0`: PASS (file `bookings.create.test.ts`, part of the 27 files / 377
tests in D1).

<!-- excerpt: server/tests/bookings.create.test.ts 223-269 -->

**Access restriction: every protected endpoint needs a session, `TEST-R01-01`.** The list of
protected endpoints includes the routes added in Sprints 2 and 3. The first test compares the list
with the routes the Express app really registers, so a new route that is not in the list fails the
test. Each endpoint is then called with no cookie, an unknown token, an empty token and an expired
session, and must answer 401 `UNAUTHENTICATED` with no private data. Result on `v1.0.0`: PASS (file
`r01.auth.test.ts`, part of D1).

<!-- excerpt: server/tests/r01.auth.test.ts 15-38 -->
<!-- excerpt: server/tests/r01.auth.test.ts 90-120 -->

Wrong role and someone else's record are shown on the deployed app in Part A demos 10 and 11.

### D3. TDD red/green evidence

Every feature's tests were written and run red before the code. Each file's header names the branch,
commit and command.

| Feature | Red run | Failed / total | Green run | Passed / total |
|---|---|---|---|---|
| F-01 | `evidence/f01-red.txt` | 12 / 14 | `f01-green.txt` | 14 / 14 |
| F-02, F-03 | `f02-f03-red.txt` | 4 / 19 | `f02-f03-green.txt` | 19 / 19 |
| F-04, F-05 | `f04-f05-red.txt` | 21 / 43 | `f04-f05-green.txt` | 60 / 61 (1 todo) |
| F-06, F-07 | `f06-f07-red.txt` | 32 / 95 | `f06-f07-green.txt` | 96 / 96 |
| F-08, F-09 | `f08-f09-red.txt` | 20 / 116 | `f08-f09-green.txt` | 116 / 116 |
| R-01 to R-03 | `r01-r03-red.txt` | 1 / 44 | `r01-r03-green.txt` | 165 / 165 |
| Logout fix #58 (E2E) | `lab6-logout-red.txt` | 1 E2E step | `lab6-logout-green.txt` | 174 / 174 |
| F-10 | `f10-red.txt` | 20 / 213 | `f10-green.txt` | 213 / 213 |
| F-11 | `f11-red.txt` | 11 / 224 | `f11-green.txt` | 224 / 224 |
| F-12 | `f12-red.txt` | 13 / 13 | `f12-green.txt` | 211 / 211 |
| F-13 | `f13-red.txt` | 7 / 7 | `f13-green.txt` | 187 / 187 |
| F-14 | `f14-red.txt` | 25 / 247 | `f14-green.txt` | 247 / 247 |
| F-15 | `f15-red.txt` | 18 / 42 | `f15-green.txt` | 200 / 200 |
| F-16 | `f16-red.txt` | 31 / 330 | `f16-green.txt` | 330 / 330 |
| F-17 | `f17-red.txt`, `f17-e2e-red.txt` | 22 / 360; 1 E2E step | `f17-green.txt`, `f17-e2e.txt` | 360 / 360; E2E 12 / 12 |
| F-18 | `f18-red.txt`, `f18-e2e-red.txt` | 6 / 340; 1 E2E step | `f18-green.txt`, `f18-e2e.txt` | 340 / 340; E2E 11 / 11 |
| F-19 | `f19-red.txt`, `f19-e2e-red.txt` | 19 / 357; 1 E2E step | `f19-green.txt`, `f19-e2e.txt` | 357 / 357; E2E 12 / 12 |

The totals grow because each run is the whole server suite on that branch.

### D4. UAT and re-test records

- **Lab 6 (Sprint 1):** Team Top 2 ran UAT-01 to UAT-05 on `cbcb783` (20 Nov); one Major defect
  (#58, Logout) was fixed test-first in PR #59 and re-tested PASS on `c4dc3b4` (22 Nov). Decision:
  **Accepted** (#63). Files: `docs/labs/lab-06/`.
- **Final re-test (`v1.0.0-rc` = `f567fb7`, the same code as `v1.0.0`):** Moe Thauk Ko (Team Top 2)
  ran UAT-01 to UAT-10 on the deployed revision `adviseslot-00008-8cj`. 27 Nov: UAT-01, 04, 05, 06, 08,
  09 PASS; UAT-03, 07 PASS with notes; UAT-02 FAIL (low, the sheet's expected text was wrong, #129);
  UAT-10 blocked by the time of day. 2 Dec: UAT-10 PASS. Decision: **Accepted with conditions**
  (#129 triaged), and the condition is met (#118, closed 2 Dec).
- **Defect found by the re-test:** one real Minor defect, DEF-03 (#129 item 4): a student on
  `/schedule` sees the advisor's "Create a slot" form; the server refuses the create, so no data
  changes. It is open in `v1.0.0` and tracked in D5. The other three #129 items were wrong expected
  results in our sheet (corrected in #127).
- The sheet is Appendix A6; every finding and its outcome is in D5 section 2.

### D5. Defect and technical-debt register, D6. Product Definition of Done review

`docs/final/part-d-defects-debt-dod.md` (S7): defect register (section 2), known limitations
(section 3), technical debt (section 4), Product DoD review on `v1.0.0` (section 5).

<!-- include: docs/final/part-d-defects-debt-dod.md -->

### D7. Deployment evidence and durable data

Release `v1.0.0`: R5 fresh clone, R6 review, merge and tag, R7 GCP deploy (revision
`adviseslot-00009-rzn`, smoke test PASS, `/api/version` = `2bd9229`) and R8 post-deploy checks.
The data check (R4) restarts the server on a migrated database and reads the same bookings,
cancellations and notifications back.

<!-- include: evidence/post-deploy-v1.txt -->
<!-- include: evidence/r04-restart-v1.txt -->

### D8. Setup summary

`docs/final/part-d-setup.md` (S9): dependencies, environment variable names, local run, build and
test, migrate and seed, deploy. No secret values.

<!-- include: docs/final/part-d-setup.md -->

## Part E: Demo video (10)

Both students on camera together for the whole video, recorded on 10 Dec 2026 on the live site
(B2). Length 4:08.

| Item | Value |
|---|---|
| Title | Software Engineer Final Project Video Submission |
| YouTube link (unlisted) | https://youtu.be/a8E4-EZ1IUs |
| Release shown | `v1.0.0` = `2bd9229` on https://adviseslot-nfnam6jppq-as.a.run.app (version in the page footer) |

| Time | Segment | Shows |
|---|---|---|
| 0:00 | Introduction | Team, theme, final version |
| 0:28 | Advisor: create slots | F-15 batch of three slots; a second 09:00 slot rejected as an overlap (BR-04) |
| 1:28 | Student: book | F-16 filter, F-07 booking; a second booking with the same advisor rejected (BR-07, D-31); the booking still there after a reload |
| 2:29 | Advisor: cancel | The booked slot seen by the advisor (F-05); F-11 cancel with a reason |
| 3:06 | Student and advisor: results | The student sees who cancelled and why (F-18); the advisor's appointment summary (F-17) at 3:15 |
| 3:39 | Access restriction | A student calls `GET /api/summary` directly: 403 `FORBIDDEN_ROLE` |
| 4:03 | Closing | Completion |

The known limitations are listed in D5 (Part D register, section 3), with DEF-03 in section 2.

## Appendices

| ID | Document | File |
|---|---|---|
| A1 | Final SRS | `docs/srs.md` |
| A2 | Feature inventory | `docs/features.md` |
| A3 | System-Level SDS | `docs/system-sds.md` |
| A4 | Decisions and feature contracts F-01 to F-19 with AC and tests | `docs/decisions.md`, `docs/sprints/sprint-1/`, `sprint-2/`, `sprint-3/` |
| A5 | Release notes `v1.0.0` | `docs/sprints/sprint-3/release-notes.md` |
| A6 | UAT re-test sheet | `docs/sprints/sprint-3/uat-retest-v1-rc.md` |
| A7 | Workflow | `docs/workflow.md` |

<!-- include: docs/srs.md -->
<!-- include: docs/features.md -->
<!-- include: docs/system-sds.md -->
<!-- include: docs/decisions.md -->
<!-- include: docs/sprints/sprint-1/F-*.md -->
<!-- include: docs/sprints/sprint-2/F-*.md -->
<!-- include: docs/sprints/sprint-3/F-*.md -->
<!-- include: docs/sprints/sprint-3/release-notes.md -->
<!-- include: docs/sprints/sprint-3/uat-retest-v1-rc.md -->
<!-- include: docs/workflow.md -->
