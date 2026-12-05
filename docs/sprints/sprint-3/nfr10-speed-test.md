# NFR-10 speed test (TEST-NFR10-01)

| Item | Value |
|---|---|
| Requirement | NFR-10 (SRS section 6): the bookable-slot list returns in under 500 ms (p95 of 50 requests) with 1,000 seeded slots, on the deployed GCP service |
| Feature | F-06 (`GET /api/slots/bookable`), R-04 (deployment) |
| Plan task | Final Delivery S4 |
| Script | `scripts/nfr10/nfr10-browser.js` |
| Result | `evidence/nfr10-v1.txt` |

## Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-12-05 | Jeerasak (drafted with an AI agent) | Test written and run on the deployed `v1.0.0` (`2bd9229`). |

## TEST-NFR10-01

| | |
|---|---|
| Given | The deployed service runs the release under test, and 1,000 extra open slots exist (Advisor One, 50 weekdays from 1 Mar 2027, 20 slots a day from 08:00 to 18:00) |
| When | Student One requests `GET /api/slots/bookable` 50 times, one after another, from a browser on the deployed site |
| Then | The 95th percentile (nearest rank: the 48th of the 50 sorted times) is under 500 ms, and each answer is HTTP 200 with the 1,000 test slots in it |

Each time is measured in the browser from sending the request to having the whole JSON body
parsed, so it includes the network, not only the server.

## How the data is made and removed

The plan (S4) asked for a script that inserts 1,000 marked slots, runs the 50 requests and
then deletes only the marked rows. The script does this through the app's own API with the
session of the person who is logged in, so it needs no database access or secret:

1. As Advisor One, `create()` sends 50 `POST /api/slots/batch` requests (F-15). Every slot passes
   the normal F-04 rules. The test days are far ahead, so the slots are not late slots (BR-16) and
   send no notifications (F-19).
2. As Student One, `measure()` runs the 50 timed requests.
3. As Advisor One, `cleanup()` deletes the slots with `DELETE /api/slots/:id` (F-13).

The marker is the list of slot IDs returned in step 1, kept in the browser's `localStorage`
between the logins. Step 3 deletes only those IDs. F-13 deletes by setting `deletedAt`, so the
rows stay in the table but are left out of every list, as for any deleted slot.

## Limits

- One run of 50 requests from one browser in Thailand to Cloud Run in `asia-southeast1`. It is not a load test with many users at the same time.
- The 1,000 slots belong to one advisor. The query does not depend on the advisor, so this does
  not change the result.
