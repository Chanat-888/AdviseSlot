# AdviseSlot: Final Delivery Part B, process and team evidence

| Item | Value |
|---|---|
| Course | CPE 334, Semester 1/2026, Group Project, Final Project Delivery |
| Part | B Engineering process and team evidence (15 points) |
| Handout wording | "Provide a concise release/history table and two selected Issue/PR chains from different sprints" (3.2); "Selected workflow/history evidence across all three sprints, two reviewed Issue/PR chains, both students' contributions and brief AI-use declaration" (4.1); each chain with "branch, author/reviewer, substantive review, staging integration and release history; preserve IDs and dates" (4.2) |
| Data as of | 2026-12-07, `sprint-3` at `dbdced3` (merge of PR #149), `main` at `2bd9229` (`v1.0.0`) |
| Plan task | P6 in `docs/sprints/sprint-3/final-delivery-plan.md` |
| Repository | https://github.com/Chanat-888/AdviseSlot |

## Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-26 | Chanat (drafted with an AI agent) | First draft, before the `v1.0.0-rc` and `v1.0.0` releases. Their rows are TODOs. Section 4 needs both students to confirm their own statement. Awaiting team review. |
| 0.2 | 2026-12-07 | Chanat (drafted with an AI agent) | Final version after `v1.0.0` (plan task P6, #150): `v1.0.0-rc` and `v1.0.0` rows, Sprint 3 branch history, chain B release steps, contribution counts recounted on 7 Dec, final-delivery tasks added to section 3.3, the one author-merged PR (#94) stated, UAT re-test tester named. Section 4: both paragraphs confirmed by their authors in the review of #151 (Jeerasak's replaced with his text; Chanat's adds the Final Delivery checks). |

Times are Thailand time (ICT, UTC+7). GitHub shows them in UTC. Names: Chanat = Pan (@Chanat-888),
Jeerasak = Snooker (@ShitheadQuin).

## 1. Release and history table

How we work (`docs/workflow.md`): every change is an Issue, a work branch from `sprint-N`, a PR
reviewed and merged by the teammate, then one release PR from `sprint-N` into `main`. The
`sprint-N` branch is where features are integrated before a release. Every release on `main` since
Lab 5 is deployed to Google Cloud Run by the "Deploy demo" workflow (`.github/workflows/deploy.yml`).
Its smoke test checks that `/api/version` returns the released commit. One PR broke the
"teammate merges" rule: #94 (F-16 contract, docs only) was merged by its author, Jeerasak, after
Chanat's approval on 23 Nov. All other 87 merged PRs were merged by the reviewer.

| Release | Date (merge to `main`) | `main` commit | Release PR (author → reviewer/merger) | Contents | Tests before release | Deploy and evidence |
|---|---|---|---|---|---|---|
| `v0.1.0-sprint-1` | 2026-11-05 18:20 | `6718744` | #32 (Jeerasak → Chanat), Issue #14 | Sprint 1: F-01 to F-09, R-01 to R-04 | `evidence/release-sprint-1-tests.txt`, R-04 restart `evidence/r04-restart.txt` | Local only (D-25). Notes: `docs/sprints/sprint-1/release-notes.md`. Assessed in Deliverable 1 |
| (no tag) Lab 5 release | 2026-11-12 23:27 | `715cfed` | #52 (Chanat → Jeerasak), Issue #45 | Docker image, CI, deploy workflow, version footer (Lab 5). No feature change | CI on #52 | Deploy run 43258951754, revision `adviseslot-00003-tbf`. `docs/labs/lab-05/deployment.md` |
| `v0.1.1-uat` | 2026-11-13 00:37 (tagged 2026-11-19) | `cbcb783` | #57 (Chanat → Jeerasak) | Lab 5 `deployment.md`. Same Sprint 1 code. The version Team Top 2 tested in Lab 6 | CI on #57 | Deploy run 43271430522, revision `adviseslot-00004-ksp`. `docs/labs/lab-06/part-a-uat-handoff.md` |
| (no tag) Lab 6 fix release | 2026-11-20 19:49 | `c4dc3b4` | #65 (Chanat → Jeerasak), after sync PR #64 | Fix for UAT defect #63 / #58 (Logout after a second login, PR #59, TDD red `c50ec5a`, green `51490ea`) | `evidence/lab6-logout-red.txt`, `evidence/lab6-logout-green.txt` | Deploy run 44739029326, revision `adviseslot-00005-4tw`, re-tested by Team Top 2 on 2026-11-22. `docs/labs/lab-06/part-d-resolution-retest.md` |
| `v0.2.0-sprint-2` | 2026-11-23 18:51 | `198a1ea` | #90 (Chanat → Jeerasak) | Sprint 2: F-10 to F-15, Lab 7 BR-07 change (#67, D-31) | `evidence/release-sprint-2-tests.txt`, `evidence/r04-restart-sprint-2.txt` | Deploy run 45168953657, revision `adviseslot-00006-vg4`. Post-deploy check PR #91, `evidence/post-deploy-sprint-2.txt`. Notes: `docs/sprints/sprint-2/release-notes.md` |
| `v0.3.0-rc` | 2026-11-24 13:49 | `87be717` | #105 (Chanat → Jeerasak), Issue #102 | Deliverable 2 release candidate: F-01 to F-16 | `evidence/release-rc-tests.txt`, `evidence/r04-restart-rc.txt` | Deploy run 45343279800, revision `adviseslot-00007-6l4`. Post-deploy check PR #107, `evidence/post-deploy-rc.txt`. Notes: `docs/sprints/sprint-3/release-notes-rc.md`. Assessed in Deliverable 2 |
| `v1.0.0-rc` | 2026-11-26 23:23 (tagged 23:40) | `f567fb7` | #122 (Jeerasak → Chanat), Issue #118 | Final release candidate: F-01 to F-19 (tested commit `sprint-3` `d12ecfd`) | `evidence/release-v1-rc-tests.txt` (server 377 passed, E2E 13 passed, 0 failed, 0 skipped), `evidence/r04-restart-v1-rc.txt`, R5 fresh clone by Chanat on #122. Notes PR #119 | Deploy run 45858377155, revision `adviseslot-00008-8cj`. Post-deploy check PR #126, `evidence/post-deploy-v1-rc.txt`. UAT re-test by Moe Thauk Ko (Team Top 2): UAT-01 to UAT-09 on 27 Nov, UAT-10 on 2 Dec, all ten run, "Accepted with conditions", conditions met (#118, sheet #127). Notes: `docs/sprints/sprint-3/release-notes-v1-rc.md` |
| `v1.0.0` | 2026-12-02 21:37 (tagged 2026-12-05 23:15) | `2bd9229` | #135 (Jeerasak → Chanat), Issue #132 | Final release: F-01 to F-19. Same code as `v1.0.0-rc`; only docs, evidence and the README changed (#124 to #134) | `evidence/release-v1-tests.txt`, `evidence/r04-restart-v1.txt`, R5 fresh clone by Chanat on #135. Final CI: 404 passed, 0 failed, 0 skipped (`evidence/final-ci-v1.txt`, #140) | Deploy run 46904750998, revision `adviseslot-00009-rzn`. Post-deploy check PR #136, `evidence/post-deploy-v1.txt` (data from before the deploy still there). NFR-10 measured on it (#138). Notes: `docs/sprints/sprint-3/release-notes.md` |

Tags `v0.1.0-sprint-1`, `v0.3.0-rc`, `v1.0.0-rc` and `v1.0.0` were created by Jeerasak, `v0.1.1-uat` and
`v0.2.0-sprint-2` by Chanat. The repository has tags but no GitHub "Release" pages.

Branch history across the three sprints:

| Sprint | Integration branch | Work merged into it | Release PRs into `main` |
|---|---|---|---|
| Sprint 1 (with Lab 5 and Lab 6) | `sprint-1` | 33 PRs (#1 to #66, including 1 Dependabot PR and 3 sync PRs) | #32, #52, #57, #65 |
| Sprint 2 (with Lab 7 and Deliverable 2) | `sprint-2` | 26 PRs (#76 to #109, including 2 sync PRs) | #90, #105 |
| Sprint 3 (Final Delivery) | `sprint-3` (from `sprint-2`, #111) | 21 PRs (#111 to #149, including 2 sync PRs) | #122, #135 |

## 2. Two Issue → branch → PR → review → merge chains

Chain A is Sprint 2, written by Jeerasak and reviewed by Chanat. Chain B is Sprint 3, written
by Chanat and reviewed by Jeerasak. Both follow the same order: the contract is reviewed and
merged first, then the failing tests, then the code, then the teammate's review and merge.

### Chain A: Sprint 2, F-13 Delete slot (Jeerasak → Chanat)

| Step | ID | Who | When | What |
|---|---|---|---|---|
| Requirement | FR-13, BR-13, BR-14, D-29 | | | `docs/sprints/sprint-2/F-13-delete-slot.md`, `docs/srs.md` |
| Contract Issue | #68 | Chanat and Jeerasak | | Sprint 2 contracts |
| Contract PR | #77, branch `docs/sprint-2-contracts-slots` | Author Jeerasak, reviewer Chanat | Opened 2026-11-22 22:27, merged by Chanat 23:56 (`3493229`) | Contracts F-12, F-13, F-15. Chanat ran the README steps and left 7 inline points (for example, the F-12 self-overlap case could not catch a missing `id ≠ this id` check, and the F-15 message for a 23P01 race). Jeerasak answered every thread and fixed them in `3546711`, then Chanat approved |
| Implementation Issue | #73 | Opened by Chanat, assigned to Jeerasak | 2026-11-22 22:13, closed 2026-11-23 14:03 | "F-13 Delete slot: implementation" |
| Branch | `feat/f13-delete-slot` | Jeerasak | from `sprint-2` `078e3e6` | |
| TDD red | `7213584` (test commit) | Jeerasak | 2026-11-23 12:42 | `cd server && npx vitest run tests/slots.delete.test.ts` on `078e3e6`: TEST-F13-01 to -07, 7 failed of 7 (no `DELETE /api/slots/:id` yet). `evidence/f13-red.txt` |
| TDD green | `104dadc` | Jeerasak | 2026-11-23 12:47 | Soft delete, slot row lock in booking. Full server suite 187 passed, 0 failed. `evidence/f13-green.txt` |
| UI and E2E | `9b0328a`, `d920918` | Jeerasak | 2026-11-23 12:49 | Delete button with inline confirm, TEST-F13-08 E2E, 7 passed (`evidence/f13-e2e.txt`). Contract v0.3: two forced-order race cases found during the work |
| Update from `sprint-2` | `3229bca` | Jeerasak | 2026-11-23 13:16 | Merged `sprint-2` (with Lab 7 #82). Resolved one conflict in `createBooking`. 194 passed, E2E 7/7. `evidence/f13-merge-sprint-2.txt` |
| PR | #81 | Author Jeerasak, reviewer Chanat | Opened 2026-11-23 12:50 | CI `test-and-docker` passed (run 45123063212) |
| Review | #81 | Chanat | 2026-11-23 14:00, approved | Ran `3229bca`: server 194/194, builds OK, E2E 7/7. Checked each status code against the F-13 contract. Two non-blocking inline points: the duplicated id rule in two routers, and a `sleep(400)` that can only weaken the race check. Jeerasak replied to both. The shared `parseId` was then added in F-12 (#87, `ea1b8fb`) |
| Merge into `sprint-2` | `2e75ebe` | Merged by Chanat (reviewer) | 2026-11-23 14:02 | |
| Release | #90 → `v0.2.0-sprint-2` = `198a1ea` | Chanat → Jeerasak | 2026-11-23 18:51 | `2e75ebe` is in `v0.2.0-sprint-2` (`git merge-base --is-ancestor 2e75ebe v0.2.0-sprint-2`) |
| Deploy | run 45168953657, revision `adviseslot-00006-vg4` | CI | 2026-11-23 | Post-deploy check #91, `evidence/post-deploy-sprint-2.txt` |

### Chain B: Sprint 3, F-18 Cancellation history (Chanat → Jeerasak)

| Step | ID | Who | When | What |
|---|---|---|---|---|
| Requirement | FR-18, BR-09, NFR-03, D-32 | | | `docs/sprints/sprint-3/F-18-cancellation-history.md` |
| Contract Issue | #92 | Chanat | | Sprint 3 contracts F-18, F-19 |
| Contract PR | #93, branch `docs/sprint-3-contracts-f18-f19` | Author Chanat, reviewer Jeerasak | Opened 2026-11-23 19:43, merged by Jeerasak 19:58 (`4213372`) | Jeerasak checked both contracts against SRS v0.5, the SDS and the Sprint 2 code. He found that the F-19 E2E step depended on the time of day. Chanat fixed it in `696809e` (the E2E setup now inserts the late slot and its notification), then Jeerasak approved |
| Plan | #109 (P1) | Chanat → Jeerasak | merged 2026-11-26 | Final Delivery plan gives F-18 to Chanat |
| Branch | `feat/f18-cancellation-history` | Chanat | from `sprint-3` `80a2d5a` (after CI on `sprint-3`, #111) | |
| TDD red | `87214ee` | Chanat | 2026-11-26 15:09 | `cd server && npm test`: 6 failed, 334 passed (340). TEST-F18-02 to -05, the tie-order case and the R-01 route inventory fail because there is no `/history` route. `evidence/f18-red.txt` |
| TDD green | `eda368d` | Chanat | 2026-11-26 15:12 | `GET /api/bookings/history` (advisors only): 340 passed, 0 failed, server build OK. `evidence/f18-green.txt` |
| E2E red, then green | `e38ffdc`, then `da3f1a5` | Chanat | 2026-11-26 15:15 | TEST-F18-06 added before the UI: 1 failed, 10 passed (`evidence/f18-e2e-red.txt`). After the UI: 11 passed (`evidence/f18-e2e.txt`) |
| Contract update | `4757b9b` | Chanat | 2026-11-26 | F-18 contract v0.3 (status, red-run note), README E2E step |
| Implementation Issue | #112 | Opened by and assigned to Chanat | 2026-11-26 15:19, closed 16:00 | "F-18 Cancellation history (Sprint 3): implementation". It was opened after the work started, right before the PR. The work itself was planned in #109 |
| PR | #113 | Author Chanat, reviewer Jeerasak | Opened 2026-11-26 15:19 | CI `test-and-docker` passed (run 45785927847) |
| Review | #113 | Jeerasak | 2026-11-26 15:34 | Read the diff against the contract and #112. Two inline points. (1) No test covered the "Cancelled by <student name>" text. (2) The query reads every booking and drops the Upcoming ones in code, so please record that. Chanat replied to both. Fixed in `aa72d73`: the E2E step now checks Advisor Two's History, and contract section 9 has the note |
| Approval | #113 | Jeerasak | 2026-11-26 16:00 | Ran it locally: Vitest 340/340 and the server build on `4757b9b` (no server change after it), Playwright 11/11 on `aa72d73` |
| Merge into `sprint-3` | `7cd8487` | Merged by Jeerasak (reviewer) | 2026-11-26 16:00 | Push CI on `7cd8487` passed (run 45788003105) |
| Integration | `sprint-3` `d12ecfd` | | 2026-11-26 | Tested together with F-17 and F-19 for `v1.0.0-rc`: server 377 passed, E2E 13 passed. CI run 45802912186, `evidence/release-v1-rc-tests.txt`, notes PR #119 |
| Release | #122 → `v1.0.0-rc` = `f567fb7`, then #135 → `v1.0.0` = `2bd9229` | Jeerasak → Chanat | 2026-11-26 23:23; 2026-12-02 21:37 | `7cd8487` is in both tags (`git merge-base --is-ancestor`). Deploy runs 45858377155 (`adviseslot-00008-8cj`) and 46904750998 (`adviseslot-00009-rzn`); F-18 checked live in the post-deploy checks #126 and #136 |

## 3. Contribution table

### 3.1 How we counted

All counts come from GitHub with `gh` on 2026-12-07, after the `v1.0.0` release and the
final-delivery evidence PRs (up to #149).

- **PRs:** `gh pr list --state all --limit 200 --json number,author,baseRefName,headRefName,mergedBy,reviews`.
  The repository has 89 PRs: 88 merged, 1 closed without merging (#40, a demo that a failing
  check blocks a merge), 0 open. Each PR is counted once, by its author. "Release" means a PR
  into `main`. "Sync" means a PR that only merges one branch into another (#48, #56, #64, #97,
  #106, #125, #134). A PR stacked on another work branch (#2, #47) counts in the sprint of
  that branch. Everything else is "work". The sprint is the PR's base branch.
- **Reviews:** a merged PR counts as reviewed by a person if that person left at least one review
  on it and is not its author. Inline comments come from `gh api repos/Chanat-888/AdviseSlot/pulls/comments`.
  Comments on the teammate's PR and replies on your own PR are counted apart.
- **Issues:** `gh issue list --state all --json author,assignees`. 60 Issues. 4 are assigned to
  both of us (#15, #54, #67, #68).
- **Commits:** `git log --no-merges origin/main origin/sprint-3`, by author name. Merge commits
  are left out because they only record who pressed Merge, and that is already counted from
  the PR data. The commit count measures only how often each of us commits, not how much work
  each of us did. Counting lines changed would double-count release and sync PRs, so we did not
  count lines.

### 3.2 Counts

| Measure | Chanat (@Chanat-888) | Jeerasak (@ShitheadQuin) |
|---|---|---|
| Work PRs authored, Sprint 1 / 2 / 3 | 19 / 14 / 5 = 38 | 10 / 10 / 14 = 34 |
| Release PRs authored | 5 (#52, #57, #65, #90, #105) | 3 (#32, #122, #135) |
| Sync PRs authored | 4 (#56, #64, #97, #106) | 3 (#48, #125, #134) |
| Teammate's PRs reviewed | 40 of 40 | 47 of 47 (plus Dependabot #53) |
| "Changes requested" reviews | 5 (#21, #43, #100, #101, #127) | 4 (#28, #38, #55, #61) |
| Inline review comments on the teammate's PRs | 12 | 37 |
| Inline replies on own PRs | 22 | 9 |
| PRs merged | 39 (all of Jeerasak's except #94) | 49 (47 of Chanat's, Dependabot #53, and his own #94 after Chanat's approval) |
| Issues assigned (4 of them shared) | 31 | 30 |
| Issues opened | 40 | 17 (and 3 by testers from Team Top 2: #63, #128, #129) |
| Non-merge commits on `main` and `sprint-3` | 107 | 82 |
| Tags created | `v0.1.1-uat`, `v0.2.0-sprint-2` | `v0.1.0-sprint-1`, `v0.3.0-rc`, `v1.0.0-rc`, `v1.0.0` |

### 3.3 What each of us did

| Student | Contribution (PR numbers) |
|---|---|
| Chanat Dachkhumhang, 67070503409, @Chanat-888 | **Specs:** baseline decisions, SRS and System SDS (#1), feature list and traceability (#2), Sprint 1 plan and contracts F-01 to F-03 (#18), team workflow (#19), Sprint 2 contracts F-10, F-11, F-14 (#76), Lab 7 BR-07 contract (#80), Sprint 2 DoD (#83), Sprint 3 contracts F-18, F-19 (#93), Final Delivery plan (#109), final SRS, features, SDS, F-16 to F-19 contracts and `v1.0.0` notes draft (#121), final traceability matrix (#144), this Part B (#124). **Code, test-first:** F-01 (#22), F-02/F-03 (#23), F-06/F-07 (#26), Playwright E2E (#24, #28), F-10 (#84), F-11 (#86), F-14 (#88), Lab 7 BR-07 change (#82), F-18 (#113), F-19 with the Notification table (#117). **Lab 5/6:** cloud-ready config (#34), CI (#38), deploy workflow (#46), version footer (#51), deployment doc (#55), Lab 6 UAT docs and results (#61, #62, #66), fix for UAT defect #63 (#59). **Releases:** release PRs #52, #57, #65, #90, #105, sync PRs, release evidence (#30, #89, #91, #103). R5 fresh-clone check on the final release PRs (#122, #135). Built the Deliverable 1 and 2 PDFs. Reviewed and merged all of Jeerasak's PRs except #94 |
| Jeerasak Phisawong, 67070503461, @ShitheadQuin | **Specs:** contracts F-04 to F-09 (#21), F-12, F-13, F-15 with SDS v0.7 and D-28 to D-30 (#77), F-16 (#94), F-17 with D-33 (#100). **Code, test-first:** project skeleton (#3), seed data (#20), F-04/F-05 (#25), F-08/F-09 with the full E2E journey (#27), R-01 to R-04 checks (#29), F-13 (#81), F-15 (#85), F-12 with the shared `parseId` (#87), F-16 (#98), F-17 (#115). **Lab 5/7:** Dockerfile (#36), first GCP deploy and Workload Identity Federation (#43, #47, #48), Lab 7 metrics (#101), CI on every push (#104), CI on `sprint-3` (#111). **Releases:** Sprint 1 release prep and release PR (#31, #32), `v0.1.0-sprint-1` and `v0.3.0-rc` tags, post-deploy check of the release candidate on the live site (#107), `v1.0.0-rc` notes and RC evidence (#119), release PRs #122 and #135 with the `v1.0.0-rc` and `v1.0.0` tags, sync PRs #125 and #134, RC post-deploy check (#126), UAT re-test sheet (#127), README fixes (#131), `v1.0.0` notes and evidence (#133), `v1.0.0` post-deploy check (#136). **Final Delivery evidence:** NFR-10 speed test (#138), final CI record (#140), Part D defects, debt and DoD review (#142, #145), Part A demos (#147), setup summary (#149). Reviewed and merged all of Chanat's PRs, with the R5 fresh-clone check on the release PRs (#90, #105) |

## 4. AI-use declaration

Each of us confirmed our own paragraph in the review of #151. The wording follows the
Deliverable 2 declaration (section E.10) and covers the whole project.

Facts that are in the repository: `docs/workflow.md` ("AI agents") says agents may draft code,
docs and reviews, the person who commits is responsible for it, agents do not merge PRs, and
agents do not post to GitHub until the person has read the text. Every version-history row that an
agent drafted says "(drafted with an AI agent)". The Product DoD (`docs/sprints/sprint-1/definition-of-done.md`)
counts only test output, commit IDs, PR links and screenshots as evidence. An AI agent's
statement does not count.

**Chanat.** I used Claude Code (Anthropic's AI coding agent, model Claude Opus
5.5, with Claude Sonnet 5.5 for some delegated sessions) in all three sprints. It drafted
contracts, tests, code, evidence files, release notes, PR descriptions and review comments. It ran
the test, restart and post-deploy checks, ran the local dry-run of our Lab 6 UAT cases, and wrote
the build scripts for the Deliverable 1 and Deliverable 2 PDFs. In the Final Delivery it also ran
the R5 fresh-clone checks and checked Jeerasak's evidence PRs against GitHub and the live site
before I approved them. I decided what to build and
in what order. I read each draft and asked for changes where it was wrong or unclear. I gave the
go-ahead for every commit, push, PR and GitHub comment, and the agent showed me each text before
posting it. The agent never merged a PR. In Lab 6 it did not enter passwords on the deployed site
and was not a UAT tester. The output of the checks it ran is saved in `evidence/` or shown in this PDF. I am
responsible for everything I committed or posted.

**Jeerasak.** I used an AI agent (Claude Code, models Claude Opus 5.5 and Claude Sonnet 5.5) to
draft contracts, tests, code, evidence files, release notes, documents, PR descriptions and review
comments, and to collect the GitHub data for the Lab 7 metrics. I chose what to build and in what
order. For code, I read the changes, and the server tests, builds and E2E journey were run locally,
by me, before a PR was opened or approved. In the Final Delivery I let the agent do more of the
work: it ran some of the release, restart, speed and post-deploy checks, operated the pages of the
deployed site and took the screenshots after I logged in myself, and summarized documentation PRs
for me; for documentation-only PRs I did not run the tests locally and relied on CI. I decided what
was posted, and the agent showed me each PR description and review first. Two exceptions: I had not
finished reading one Issue comment (#75) and posted it by accident, and a one-line fix on #149, after
a failed check, was pushed before I had read it. The agent never merged a PR. Version-history rows
drafted with the agent say so. I am responsible for everything I committed or posted.

How we checked AI output:

- Every PR was reviewed by the other student. Reviews name the commit that was run and the test
  counts (for example, chains A and B in section 2).
- New behavior starts with a failing test that is saved in `evidence/` before the code, so a test
  written by an agent is shown to fail before it is trusted.
- CI (`test-and-docker`) runs on every PR and push. The deploy smoke test checks the running commit.
- The Lab 6 UAT was done by people from another team (Team Top 2), not by an agent. The `v1.0.0-rc` re-test was done by Moe Thauk Ko (Team Top 2), not by an agent (#118).
