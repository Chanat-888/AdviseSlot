# AdviseSlot: program demonstrations (Final Delivery Part A)

| Item | Value |
|---|---|
| Course | CPE 334, Semester 1/2026, Group Project |
| Owner of this document | Jeerasak Phisawong (reviewer: Chanat Dachkhumhang) |
| Tested version | `v1.0.0` = `main` `2bd9229`, https://adviseslot-nfnam6jppq-as.a.run.app (footer on the app pages) |
| Date | 7 Dec 2026 |
| Plan task | S8 (`docs/sprints/sprint-3/final-delivery-plan.md`) |

## Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-12-07 | Jeerasak (drafted with an AI agent) | First version. Awaiting team review. |

## 1. How the demos were run

Synthetic seed accounts on the deployed service. Jeerasak logged in as each user; an AI agent
operated the pages and took the screenshots at 1920x1080. The demos are one story in order, so
each one starts from what the earlier ones left. For the API shots the browser was zoomed in; the
HTTP status codes come from the browser's network log (`evidence/final-demo-v1/api-outputs.txt`).

| What the course asks for | Demos |
|---|---|
| Saved data retrieved again | 9, 12, 16, 17 |
| Rule rejection | 2, 7 |
| Backend refusal: wrong role, someone else's record, not logged in | 10, 11, 18 |

## 2. Demonstrations

### 1. Create several slots (F-15, AC-F15-01)

- **Role:** Advisor One. **Start:** no slot on Thu 10 Dec.
- **Steps:** Schedule → Several slots → 10 Dec, From 10:00, To 11:30 → Create.
- **Expected:** one 30-minute slot for each half hour of the range.
- **Actual:** "3 slots created."; 10:00, 10:30 and 11:00 are listed as Open. **PASS**

![1a](../../evidence/final-demo-v1/01a-f15-batch-created.png)
![1b](../../evidence/final-demo-v1/01b-f15-slots-in-schedule.png)

### 2. Overlapping slot rejected (F-04, AC-F04-04, rule BR-04)

- **Role:** Advisor One. **Start:** a slot exists on 10 Dec 10:00.
- **Steps:** Create one slot on 10 Dec at 10:00.
- **Expected:** rejected as an overlap; no new slot.
- **Actual:** "This slot overlaps one of your slots."; the schedule in demo 3 still has one 10:00 slot. **PASS**

![2](../../evidence/final-demo-v1/02-f04-overlap-rejected.png)

### 3. Edit a slot (F-12, AC-F12-01)

- **Role:** Advisor One. **Start:** open slot 10 Dec 11:00-11:30.
- **Steps:** Edit → start time 11:30 → Save.
- **Expected:** the slot moves and ends 30 minutes after the new start.
- **Actual:** the slot reads 11:30-12:00. **PASS**

![3](../../evidence/final-demo-v1/03-f12-slot-edited.png)

### 4. Delete a slot (F-13, AC-F13-01)

- **Role:** Advisor One. **Start:** open slot Tue 8 Dec 14:00-14:30.
- **Steps:** Delete → confirm.
- **Expected:** the slot leaves the schedule.
- **Actual:** 8 Dec lists only 09:00 and 09:30. **PASS**

![4](../../evidence/final-demo-v1/04-f13-slot-deleted.png)

### 5. Filter bookable slots (F-16, AC-F16-02)

- **Role:** Student One. **Start:** bookable slots of both advisors on several days.
- **Steps:** Slots → Advisor "Advisor One", Date 10 Dec.
- **Expected:** only Advisor One's bookable slots on that day.
- **Actual:** 10:00, 10:30 and 11:30. **PASS**

![5](../../evidence/final-demo-v1/05-f16-filtered.png)

### 6. Book a slot (F-07, AC-F07-01)

- **Role:** Student One. **Start:** no upcoming booking.
- **Steps:** Book on 10 Dec 10:00.
- **Expected:** an Upcoming booking.
- **Actual:** "Booking confirmed.", status Upcoming (booking 25). **PASS**

![6](../../evidence/final-demo-v1/06-f07-booked.png)

### 7. Second booking with the same advisor rejected (F-07, AC-F07-06, rule BR-07)

- **Role:** Student One. **Start:** one upcoming booking with Advisor One (demo 6).
- **Steps:** Book Advisor One's 10:30 slot.
- **Expected:** rejected; at most one upcoming booking per advisor.
- **Actual:** "You already have an upcoming booking with this advisor."; the slot stays bookable. **PASS**

![7](../../evidence/final-demo-v1/07-f07-second-booking-rejected.png)

### 8. Reschedule (F-14, AC-F14-01)

- **Role:** Student One. **Start:** booking 25, 10 Dec 10:00.
- **Steps:** Reschedule → Move here on 10 Dec 11:30.
- **Expected:** the booking moves in one action; the old one becomes Cancelled.
- **Actual:** "Booking moved."; new booking 26 at 11:30, Upcoming. The old 10:00 row reads "Cancelled by you" in demo 16. **PASS**

![8](../../evidence/final-demo-v1/08-f14-rescheduled.png)

### 9. Saved booking read again (F-09, AC-F09-01)

- **Role:** Student One. **Start:** booking 26 (demo 8).
- **Steps:** load `/bookings/26` again.
- **Expected:** the same booking, read from the database.
- **Actual:** 10 Dec 11:30-12:00, Advisor One, Upcoming. **PASS**

![9](../../evidence/final-demo-v1/09-f09-detail-after-reload.png)

### 10. Wrong role refused by the API (F-17, AC-F17-06)

- **Role:** Student One.
- **Steps:** open `/api/summary?from=2026-12-07&to=2026-12-11` directly.
- **Expected:** 403 `FORBIDDEN_ROLE`, no data.
- **Actual:** HTTP 403, `FORBIDDEN_ROLE`, "Only advisors have an appointment summary." **PASS**

![10](../../evidence/final-demo-v1/10-f17-api-403-student.png)

### 11. Someone else's record refused by the API (F-09, AC-F09-03)

- **Role:** Advisor Two. **Start:** booking 26 belongs to Student One and Advisor One.
- **Steps:** open `/api/bookings/26` directly.
- **Expected:** 404 with no booking data. The app answers 404, not 403, for another user's booking, so
  it does not reveal that the booking exists.
- **Actual:** HTTP 404, `NOT_FOUND`, "Booking not found." **PASS**

![11](../../evidence/final-demo-v1/11-f09-api-404-other-advisor.png)

### 12. The advisor sees the saved booking (F-05, AC-F05-01)

- **Role:** Advisor One, a new login after demos 6 to 8.
- **Steps:** open Schedule.
- **Expected:** the 11:30 slot is Booked with the student's name.
- **Actual:** 10 Dec 11:30-12:00, Booked, Student One. **PASS**

![12](../../evidence/final-demo-v1/12-f05-schedule-shows-booking.png)

### 13. Advisor cancels with a reason (F-11, AC-F11-01)

- **Role:** Advisor One. **Start:** booking 26, Upcoming.
- **Steps:** Cancel booking → reason "Advisor unavailable at this time" → Confirm.
- **Expected:** status Cancelled with who cancelled and the reason.
- **Actual:** Cancelled, "Cancelled by Advisor One: Advisor unavailable at this time". **PASS**

![13](../../evidence/final-demo-v1/13-f11-advisor-cancelled.png)

### 14. Appointment summary counts (F-17, AC-F17-01)

- **Role:** Advisor One. **Start:** after demo 13.
- **Steps:** Summary, 7 Dec to 11 Dec.
- **Expected:** 8 slots (3 on 7 Dec, 2 on 8 Dec, 3 on 10 Dec), 0 booked, 2 cancelled bookings (25 and 26),
  5 open (the future slots; 7 Dec has passed).
- **Actual:** Slots 8, Booked 0, Cancelled 2, Open 5; no upcoming appointments. **PASS**

![14](../../evidence/final-demo-v1/14-f17-advisor-summary.png)

### 15. Advisor history (F-18, AC-F18-02)

- **Role:** Advisor One.
- **Steps:** open History.
- **Expected:** cancelled and passed bookings on the advisor's own slots, newest first.
- **Actual:** booking 26 "Cancelled by you: Advisor unavailable at this time" and booking 25 "Cancelled by
  Student One" are the first two rows, then older ones. **PASS**

![15](../../evidence/final-demo-v1/15-f18-advisor-history.png)

### 16. The student sees who cancelled (F-18, AC-F18-06; F-11, AC-F11-04)

- **Role:** Student One, a new login after demo 13.
- **Steps:** open My bookings.
- **Expected:** the advisor's cancellation with the reason; the student's own as "Cancelled by you".
- **Actual:** 11:30 "Cancelled by Advisor One: Advisor unavailable at this time"; 10:00 "Cancelled by you". **PASS**

![16](../../evidence/final-demo-v1/16-f18-student-sees-cancellation.png)

### 17. Late-slot notification kept (F-19, AC-F19-05, AC-F19-06)

- **Role:** Student One. **Start:** a notification created on 2 Dec, before the `v1.0.0` deploy
  (`evidence/post-deploy-v1.txt`).
- **Steps:** open Notifications.
- **Expected:** the notification is still listed, marked as no longer available.
- **Actual:** "Late slot: Advisor Two, Thu 3 Dec 2026, 11:00-11:30. This slot is no longer available." **PASS**

![17](../../evidence/final-demo-v1/17-f19-student-notifications.png)

### 18. Not logged in refused by the API (NFR-02, AC-R01-01)

- **Role:** none (right after logout).
- **Steps:** open `/api/bookings/mine` directly.
- **Expected:** 401 `UNAUTHENTICATED`.
- **Actual:** HTTP 401, `UNAUTHENTICATED`, "You are not logged in." **PASS**

![18](../../evidence/final-demo-v1/18-nfr02-api-401-logged-out.png)
