# AdviseSlot: Defects, technical debt and Product DoD review (Final Delivery Part D)

| Item | Value |
|---|---|
| Course | CPE 334, Semester 1/2026, Group Project |
| Owner of this document | Jeerasak Phisawong (reviewer: Chanat Dachkhumhang) |
| Assessed release | `v1.0.0` = `main` `2bd9229` (release PR #135), deployed as Cloud Run revision `adviseslot-00009-rzn`. `sprint-3` after it adds only docs, evidence and the NFR-10 script (no change in `server`, `client`, `e2e`, `deploy`, `.github` or the Dockerfile). |
| Plan task | S7 (`docs/sprints/sprint-3/final-delivery-plan.md`) |
| Related documents | `docs/sprints/sprint-2/definition-of-done.md` (the Product DoD this review uses), `docs/sprints/sprint-3/release-notes.md` (section 5, known issues), `docs/labs/lab-06/part-c-defects-triage.md` (severity scale), `docs/sprints/sprint-3/uat-retest-v1-rc.md`, `evidence/` |

## Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-12-07 | Jeerasak (drafted with an AI agent) | First version: defect register, known limitations, technical debt register and Product DoD review on `v1.0.0`. Awaiting team review. |
| 0.2 | 2026-12-07 | Jeerasak (drafted with an AI agent) | Follow-up to the review of #142: traceability matrix done (#144), so DoD row 13, section 1 and section 6 point to `docs/traceability.md` section 8; row 7 records NFR-07 as partly verified. |
| 0.3 | 2026-12-07 | Jeerasak (drafted with an AI agent) | DoD row 12 updated to the board count after #141 (review of #145). |
| 0.4 | 2026-12-08 | Jeerasak (drafted with an AI agent) | DoD rows 10, 11 and 18 recounted up to #149, the same cut-off as Part B v0.2 (#151): 88 merged PRs, all approved by the other student, 87 merged by the reviewer, 67 with a green `test-and-docker` run (the same 21 without one). |
| 0.5 | 2026-12-10 | Jeerasak (drafted with an AI agent) | Section 6: the docs-only release row marked as decided, not made (#159, #160): the deployed version stays `2bd9229`. |

## 1. Summary

- **No open Critical or Major defect, and no blocker.** The one Major defect (#58, Logout) was fixed in
  Sprint 1 and passed the UAT re-test.
- **One open Minor defect** (DEF-03): a student who opens `/schedule` sees the advisor's "Create a slot"
  form. The server refuses the create, so no data changes. It is left in `v1.0.0` on purpose, so the
  release stays the code the UAT Team accepted.
- **Independent acceptance:** Team Top 2 re-tested `v1.0.0-rc` (`f567fb7`, the same code as `v1.0.0`)
  and accepted it with conditions that are met (#118).
- **Product DoD:** every row is met on `v1.0.0` except one, listed in section 5: one PR (#94, a contract) was
  merged by its author after the teammate's approval. The final verification results and known gaps,
  including NFR-07 "partly verified", are in `docs/traceability.md` section 8.

## 2. Defect register

Severity scale from Lab 6 (`docs/labs/lab-06/part-c-defects-triage.md`): **Critical** = data loss,
security or privacy breach, or the main journey cannot be done; **Major** = a feature fails in normal use;
**Minor** = wrong or unclear behaviour that does not stop the user. The UAT Team's "Low" is our Minor.

Every finding from our own dry-runs and from both UAT rounds is listed, including the ones that turned
out not to be defects.

| ID | Issue | Found by, version, date | Affected behaviour | Classification | Severity | Status | Fix and version | Re-test (tester, version, result) |
|---|---|---|---|---|---|---|---|---|
| DEF-01 | #58 | Product Team dry-run, `cbcb783`, 18 Nov | **Logout** stays disabled after a second user logs in in the same tab, so that user cannot log out without a reload (F-02, FR-02) | Accepted defect | Major | **Fixed, closed** | PR #59 (`0eb6a52`, test first: `evidence/lab6-logout-red.txt` → `lab6-logout-green.txt`), released in `c4dc3b4` (#65), deployed 20 Nov | Team Top 2 (Grittapob Chutitas, Moe Thauk Ko), UAT-01 on `c4dc3b4`, 22 Nov: **PASS** (#63). Regression: E2E step 3 "a second user who logs in in the same tab can log out (F-02)" passes on `v1.0.0` (`evidence/final-ci-v1.txt`); UAT-01 step 3 re-checked on `f567fb7`: PASS (#118) |
| DEF-02 | #63 | Team Top 2, `cbcb783`, 20 Nov | Same symptom as DEF-01 | Duplicate of #58 | Major (as #58) | Closed | As DEF-01 | As DEF-01 |
| DEF-03 | #129 item 4 | Team Top 2 (Moe Thauk Ko), `f567fb7`, 27 Nov | A student on `/schedule` sees the advisor's "Create a slot" form next to "Only advisors can view their schedule." `client/src/Schedule.tsx:342` renders the form for every role. Clicking **Create** returns "Only advisors can create slots." and creates nothing | Accepted defect (UI only) | Minor | **Open, not fixed in `v1.0.0`** (#129 closed after triage; tracked here) | None. Next action: render `CreateSlotForm` only when the signed-in user is an Advisor; add an E2E check that a student sees no form | Access control holds: the server refuses the create (R-01 and F-04 role tests on `v1.0.0`) |
| — | #129 items 1–3, #128 | Team Top 2, `f567fb7`, 27 Nov | UAT-02 step 4 expected the 2-booking message; UAT-03 step 6 expected the `/api/slots` 403 text; UAT-07 step 5 expected a Delete button on a Booked slot | Not-defect: the sheet's expected results were wrong, the app follows D-31, `GET /api/advisors` and the F-13 UI | — | Closed | Sheet corrected in #127 (`b70ed05`, v0.2). #128 was the tester's first report of item 1, closed by the tester when #129 was filed | Recorded against the corrected sheet; decision "Accepted with conditions", conditions met (#118) |

**Blockers:** none. **Open Critical or Major defects:** none.

## 3. Known limitations (scope, by design)

These are agreed limits of the released features, not defects. They are in the `v1.0.0` release notes,
section 5, and in section 9 of each contract.

- F-16 filters one advisor and one day at a time; no date range.
- F-17 has no export; a range is at most 90 days (D-33).
- F-18: a rescheduled booking's old row reads "Cancelled by you" with no link to the new booking.
- F-19: moving a normal slot to a late time with F-12 sends no notification (D-28, D-32); students
  created after a late slot get none for it; no delete and no "mark all as read"; the badge updates
  after login and after a change on `/notifications`, not live.

## 4. Technical debt register

Technical debt here means a design or implementation shortcut that makes future work harder. Every
required feature F-01 to F-19 is implemented; none of these items is an unfinished feature.

| ID | Debt | Where | Impact | Next action |
|---|---|---|---|---|
| TD-01 | Pages render role-specific parts before they know the role (the cause of DEF-03) | `client/src/Schedule.tsx:342` | Wrong-role users see controls that the server then refuses; confusing, and each new page can repeat it | Gate role-specific components on the session role in one place (route guard), then fix DEF-03 with it |
| TD-02 | No paging: F-18 history reads every booking on the advisor's slots and drops the Upcoming ones in code; F-19 lists all notifications | `server/src/routes/bookings.ts` (history), `server/src/routes/notifications.ts` (list) | Response time and size grow with data; fine at course size (NFR-10 p95 186 ms with 1,010 slots, `evidence/nfr10-v1.txt`) | Filter in the database query, add `limit`/cursor paging |
| TD-03 | The top-bar badge loads the whole notification list to count the unread ones | `client/src/App.tsx` (top bar), `GET /api/notifications` | Every page load downloads the full list | Add an unread-count endpoint |
| TD-04 | No client unit tests; the UI is covered only by the 13-step Playwright journey | `client/` | UI logic (forms, filters, badges) has no fast tests; regressions show late, in E2E | Add Vitest + Testing Library for the form and filter components |
| TD-05 | E2E gaps: F-11 (advisor cancel) and F-14 (reschedule) have no E2E step; the NFR-07 messages for BR-11, BR-15 and BR-16 are checked by API tests only; a late slot (BR-16) cannot be made on the real clock in E2E | `e2e/tests/journey.spec.ts` | These UI paths rely on API tests and manual UAT (UAT-06, UAT-07, UAT-10) | A test-only clock override on the server for E2E, then add the steps |
| TD-06 | F-17 count labels use `aria-labelledby` on a plain `div` | `client/src/Summary.tsx:96` | Screen readers may not read the label with the number | Use `dl`/`dt`/`dd` or `role="group"` |
| TD-07 | Outdated test dependencies: CI warns that `supertest@7.0.0` and `superagent@9.0.2` are deprecated; Prisma is 5.22 | `server/package.json` | Security and bug fixes are missed; a later upgrade gets bigger | Upgrade `supertest` to 7.1.3 or later; plan a Prisma upgrade |
| TD-08 | Stale repo settings: `docs/workflow.md` line 31 says `sprint-1` is protected (no sprint branch has protection, only `main`); `.github/dependabot.yml` still targets `sprint-1` | `docs/workflow.md`, `.github/dependabot.yml` | Misleads a new contributor; Dependabot PRs go to an old branch | Fix both lines (Chanat's note on #111) |

## 5. Product Definition of Done review

The latest Product DoD is the Sprint 2 DoD (`docs/sprints/sprint-2/definition-of-done.md`): 19 feature
rows and 10 release rows (R1 to R10). Sprint 3 used it unchanged. Below, each row is checked for the
whole product at `v1.0.0`.

### 5.1 Feature rows

| # | Criterion | Result on `v1.0.0` | Evidence |
|---|---|---|---|
| 1 | Contract first | Met. Every feature has a reviewed contract merged before its code; Sprint 3 examples: F-16 contract #94 before code #98, F-17 #100 before #115, F-18/F-19 #93 before #113/#117 | `docs/sprints/sprint-1..3/`, PR order |
| 2 | Required behavior implemented | Met: F-01 to F-19 all implemented and released | Release notes section 1; UAT-01 to UAT-10 (#118) |
| 3 | Planned verification executed | Met: every planned TEST in the contracts exists and runs | AC-to-test tables in the contracts |
| 4 | Meaningful tests pass | Met: 404 passed, 0 failed, 0 skipped on `2bd9229` | `evidence/final-ci-v1.txt` |
| 5 | TDD evidence for rule work | Met: red and green runs for each feature and for the #58 fix | `evidence/fNN-red.txt`, `fNN-green.txt`, `lab6-logout-*.txt` |
| 6 | Access control on the server | Met: 401/403/404 tests; live 403 checks after the deploy | TEST-R01-01; `evidence/post-deploy-v1.txt` (403 `FORBIDDEN_ROLE`) |
| 7 | Errors use the SDS format | Met for the API (TEST-R02-01). UI message check: see TD-05 for the Sprint 3 messages covered by API tests only, so NFR-07 is partly verified (`docs/traceability.md` section 8) | `server/tests/r02.errors.test.ts` |
| 8 | No secrets | Met: secret scan passes; demo password only in env and GCP Secret Manager | TEST-R03-01 |
| 9 | Build passes | Met: server, client and Docker image build | `evidence/final-ci-v1.txt` |
| 10 | Reviewed by the teammate | Met: all 88 merged PRs up to #149 have an approving review by the other student | GitHub PR list |
| 11 | Integrated by the reviewer | **Met with one exception:** 87 of the 88 merged PRs up to #149 were merged by the reviewer. #94 (F-16 contract, docs only) was merged by its author after Chanat's approval, 23 Nov | GitHub PR list (merged-by) |
| 12 | Issue and board current | Met: all 58 board items were in Done and no Issue was open on 7 Dec, after #141 closed (later Issues are final-delivery documents) | Project board |
| 13 | Setup and documents current | Met. README current (#131, checked by Chanat's fresh clone on #135); the traceability matrix has the final results (#144), with known gaps in its section 8. TD-08 lists two stale lines | `README.md`, `docs/traceability.md` section 8 |
| 14 | Incomplete work disclosed | Met: this document and release notes section 5 | — |
| 15 | Migration checked | Met: 6 migrations apply cleanly on a new database and on the deployed one | `evidence/f19-migrate-clean.txt`, `evidence/final-ci-v1.txt` |
| 16 | R-01 route inventory updated | Met: all four Sprint 3 endpoints answer 401 without a session | TEST-R01-01 |
| 17 | Lock order student then slot | Met: race tests for booking, cancel, reschedule, create and delete | `server/tests/bookings.*.test.ts`, `slots.create.test.ts`, `slots.delete.test.ts` (TEST-F13-07) |
| 18 | CI green on the PR | Met since CI was added in Lab 5 (#38, 12 Nov): 67 of the 88 merged PRs up to #149 have a green `test-and-docker` run. The 21 without one are #1 to #36 (before CI existed) and #47, a Lab 5 deploy-script PR stacked on another feature branch, which CI did not run on; its scripts were then tested in that branch's PR | GitHub checks |
| 19 | E2E kept current | Met for every step the contracts plan (13 steps); see TD-05 for the paths with no step | `e2e/tests/journey.spec.ts` |

### 5.2 Release rows (`v1.0.0`)

| # | Criterion | Result | Evidence |
|---|---|---|---|
| R1 | All features Done | Met (F-01 to F-19); exception in section 5.1 row 11 | This section |
| R2 | E2E passes on the release commit | Met: 13 passed | `evidence/final-ci-v1.txt` |
| R3 | Build and tests on the release commit | Met: 404 passed, 0 failed, 0 skipped on `2bd9229` | `evidence/final-ci-v1.txt`, `evidence/release-v1-tests.txt` |
| R4 | Data survives a restart | Met: a cancelled booking, history, summary, a read notification and a filtered list read the same after a server stop and a database restart | `evidence/r04-restart-v1.txt` |
| R5 | Fresh clone follows the README | Met: Chanat, on #135 | `evidence/post-deploy-v1.txt` |
| R6 | Reviewed, CI green, merged by the teammate, tagged | Met: #135 merged by Chanat, tag `v1.0.0` on `2bd9229` | `evidence/post-deploy-v1.txt` |
| R7 | GCP deploy | Met: run 46904750998, revision `adviseslot-00009-rzn`, smoke test PASS | `evidence/post-deploy-v1.txt` |
| R8 | Post-deploy check, data kept after the redeploy | Met: `/api/version` and footer show `2bd9229`; F-17/F-18/F-19 work live; data from before the deploy still there | `evidence/post-deploy-v1.txt`, `evidence/post-deploy-v1/` |
| R9 | Rollback if a deploy fails | Not needed (the deploy passed). Target if needed: the `v1.0.0-rc` image `f567fb7` | `docs/labs/lab-05/deployment.md` |
| R10 | Participation and AI use | Met | `docs/final/part-b-process.md` |

Also checked for the Final Delivery, beyond the Sprint 2 DoD:

| Check | Result | Evidence |
|---|---|---|
| Independent acceptance | Met: Team Top 2 re-tested `v1.0.0-rc` (same code as `v1.0.0`), all ten cases run, accepted with conditions that are met | #118, `docs/sprints/sprint-3/uat-retest-v1-rc.md` |
| NFR-10 performance | Met: p95 186 ms (target under 500 ms) with 1,010 slots, on the deployed `v1.0.0` | `evidence/nfr10-v1.txt` |

## 6. Open items before submission

| Item | Owner | Due |
|---|---|---|
| Done: traceability matrix has the final results (DoD row 13); see `docs/traceability.md` section 8 | Chanat (P4) | Merged 7 Dec (#144) |
| Decided, not made: a docs-only release (for example `v1.0.1`) for the documents added after `v1.0.0`. A push to `main` runs the deploy workflow, so the deployed version would move away from `2bd9229`, the version shown in the demos, the video and D7. The submitted documents are `sprint-3` at the commit named on the PDF cover. After `v1.0.0` only docs, evidence, the README and the NFR-10 script changed (no change in `server`, `client`, `e2e`, `deploy`, `.github` or the Dockerfile) | Jeerasak, Chanat | Decided 10 Dec (#159, #160) |
