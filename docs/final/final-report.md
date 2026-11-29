# AdviseSlot: CPE 334 Final Project Delivery

Outline of the one PDF we submit on LEB2 (plan task P7). Each heading is a handout requirement.
The line under it says where the content comes from (plan row, file or evidence). Content that
already exists is linked, not copied. `TODO` marks what is not known yet.

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-29 | Chanat (drafted with an AI agent) | Outline only: cover, navigation, Parts A–E, appendices, open items. Awaiting team review. |

## Cover

| Item | Value |
|---|---|
| Course | CPE 334, Semester 1/2026, Final Project Delivery (100 points) |
| Students | Chanat Dachkhumhang, 67070503409 (@Chanat-888); Jeerasak Phisawong, 67070503461 (@ShitheadQuin) |
| Group | EN-017_P1, section 131 |
| Theme / context | 1. Appointment and Scheduling System: office-hour advising appointments between students and advisors |
| Repository | https://github.com/Chanat-888/AdviseSlot |
| Submitted tag / commit | `v1.0.0` / TODO(v1.0.0) |
| Deployed URL | https://adviseslot-nfnam6jppq-as.a.run.app |
| Deployed version | TODO(v1.0.0): `/api/version` output and Cloud Run revision |
| Demo video | TODO(B2): YouTube link (unlisted, anyone with the link can view) |

Source: names and IDs from `docs/srs.md`; URL from `docs/labs/lab-05/deployment.md`.

## Navigation

| Part | Points | Content | Pages | Main IDs |
|---|---|---|---|---|
| A Final working product | 35 | Completion table, demonstrations | TODO | F-01 to F-19 |
| B Process and team evidence | 15 | Release history, two chains, contributions, AI use | TODO | PRs, Issues, tags |
| C Requirements and traceability | 20 | Matrix; SRS, features, SDS, contracts in appendices | TODO | FR, BR, NFR |
| D Final QA and Definition of Done | 20 | Tests/CI, excerpts, TDD, UAT, defects, DoD, deploy, setup | TODO | UAT-01 to UAT-10 |
| E Demo video | 10 | Title, link, release, timestamps | TODO | B2 |
| Appendices | | Full documents | TODO | |

## Part A: Final working product (35)

### A1. Feature completion table
Every feature F-01 to F-19 with status, sprint and release. Source: `docs/features.md` section 4 (P3), final status after `v1.0.0`.

### A2. Program demonstrations
Captioned screenshots: feature/AC IDs, role, start state, steps, expected/actual, tested version. Source: S8 (Snooker).
- **A2.1 Major journeys across the three sprints** (book, cancel, reschedule, summary, history, notification). S8.
- **A2.2 Saved data retrieved again.** S8; supported by the restart check in D7.
- **A2.3 A rule rejection** (for example BR-07 / D-31 same-advisor limit). S8.
- **A2.4 Backend 403 for a wrong role or someone else's record**: API output, not only UI. S8. Existing example: `evidence/post-deploy-v1-rc/3-student-summary-403.png`, `4-student-history-403.png` (TODO: redo on `v1.0.0`).
- **A2.5 Validation/error feedback and recovery**, unauthenticated requests, endpoints added after Sprint 1. S8; route inventory in `server/tests/r01.auth.test.ts`.

## Part B: Process and team evidence (15)

Content: `docs/final/part-b-process.md` (P6). TODO(v1.0.0): fill its `v1.0.0-rc` and `v1.0.0` rows.

### B1. Release and history table
`part-b-process.md` section 1.

### B2. Two Issue/PR chains from different sprints
`part-b-process.md` section 2.

### B3. Contribution table
`part-b-process.md` section 3 (both students confirm their own statement).

### B4. AI-use declaration
`part-b-process.md` section 4.

## Part C: Requirements and traceability (20)

### C1. Requirement-to-verification matrix
Every FR, BR and important NFR: AC/target, test ID and file or measurement, PASS/FAIL/SKIPPED/INCOMPLETE, final commit. Source: `docs/traceability.md` final (P4). Waits for S4 (NFR-10) and S5 (final CI). Must disclose the NFR-07 gap (BR-11, BR-15, BR-16 messages not in E2E).

### C2. NFR results against targets
NFR-10 measurement from S4 (p95 under 500 ms, 50 requests, 1,000 slots), plus access checks. Source: S4 output, quoted in P4.

### C3. Approved changes
Lab 7 change #67 (BR-07, D-31) and other decisions. Source: `docs/decisions.md`, `traceability.md` section 6.

### C4. Full documents
Appendices A1–A4 below, referenced by page.

## Part D: Final QA and Definition of Done (20)

### D1. Final build, test and CI output
Commands, commit, pass/fail/skip counts on the final commit. Source: S5. TODO(v1.0.0).

### D2. Two test excerpts
One domain/cross-feature rule (for example `bookings.create.test.ts`, D-31) and one access restriction (for example `r01.auth.test.ts`), with setup, assertions and result. Owner: TODO (not in the plan rows; agree who).

### D3. TDD red/green evidence
`evidence/f1x-red.txt` / `-green.txt` pairs with commits (P1/P2 for F-18, F-19; S2 for F-17).

### D4. UAT and re-test records
Lab 6 (`docs/labs/lab-06/`) and the `v1.0.0-rc` re-test `docs/sprints/sprint-3/uat-retest-v1-rc.md` (S6), tester Moe Thauk Ko (Team Top 2), Issue #118, findings #129 (sheet corrected). TODO: UAT-10 result.

### D5. Defect and tech-debt register
Severity, affected behaviour, fix/re-test version, blockers; debt with impact and next action. Source: S7. Inputs: #129 extra point (student sees "Create a slot" form), known limitations in F-18/F-19 contracts.

### D6. Product Definition of Done review
Source: S7; criteria from `docs/sprints/sprint-2/definition-of-done.md`.

### D7. Deployment evidence and durable data
Deploy run, revision, post-deploy checks, data still there after a redeploy/restart. Source: S3. Earlier: `evidence/post-deploy-v1-rc.txt`, `evidence/r04-restart-v1-rc.txt`.

### D8. Setup summary
Dependencies, env names, Docker/build/run/test, migrate/seed, deploy. No secrets. Source: S9, from `README.md`.

## Part E: Demo video (10)

Source: B2 (both students on camera together, max 4 minutes).

| Item | Value |
|---|---|
| Title | TODO(B2) |
| YouTube link (unlisted) | TODO(B2) |
| Release shown | `v1.0.0`, TODO(v1.0.0) commit |

| Time | Segment |
|---|---|
| TODO | Introduction: team, theme, version |
| TODO | Product demo: major journeys, saved result, rule rejection |
| TODO | Closing: completion and known limitations |

## Appendices

| ID | Document | Source |
|---|---|---|
| A1 | Final SRS | `docs/srs.md` (P3) |
| A2 | Feature inventory | `docs/features.md` (P3) |
| A3 | System-Level SDS | `docs/system-sds.md` (P3) |
| A4 | Feature contracts F-01 to F-19 with AC/STS | `docs/sprints/sprint-1/`, `sprint-2/`, `sprint-3/` (P3) |
| A5 | Release notes `v1.0.0` | `docs/sprints/sprint-3/release-notes.md` (P5) |
| A6 | UAT re-test sheet | `docs/sprints/sprint-3/uat-retest-v1-rc.md` (S6) |
| A7 | Selected logs | `evidence/` (final CI, restart, post-deploy) |

Known limitations appear once (D5) and other parts refer to that page.

## Open items

| TODO | Owner row | Waits for |
|---|---|---|
| Submitted commit, deployed version on the cover | S3 | `v1.0.0` release |
| A2 screenshots and API 403 on `v1.0.0` | S8 | `v1.0.0` release |
| Part B `v1.0.0-rc` / `v1.0.0` rows | P6 | `v1.0.0` release |
| C1 matrix final | P4 | S4, S5 |
| C2 NFR-10 | S4 | `v1.0.0` release |
| D1 final CI output | S5 | `v1.0.0` release |
| D2 two test excerpts | not assigned | team decision |
| D4 UAT-10 result | S6 | UAT-10 run (#118) |
| D5, D6 register and DoD review | S7 | `v1.0.0` release |
| D7 deploy and restart evidence | S3 | `v1.0.0` release |
| D8 setup summary | S9 | (README done in #131) |
| Release notes `v1.0.0` | P5 | `v1.0.0` release |
| Part E video, link, timestamps | B2 | `v1.0.0` release, recording date |
| Page numbers in Navigation | P7 | everything above |

Note: the handout says the video is "at most 10 minutes" in section 2 but "Maximum 4 minutes" in
3.5. We keep to 4 minutes, which meets both.
