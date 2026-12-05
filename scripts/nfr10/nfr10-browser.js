// NFR-10 speed test (Final Delivery plan task S4, TEST-NFR10-01).
//
// NFR-10: the bookable-slot list returns in under 500 ms (p95 of 50 requests) with 1,000 seeded
// slots, on the deployed GCP service.
//
// How to run: open the deployed site, log in, paste this whole file into the browser console, then
// call the step for the role you are logged in as. It uses only the app's own API with the session
// cookie of the person who is logged in, so it needs no database access, password or secret.
//
//   1. Advisor One:  await NFR10.create()   1,000 slots on 50 weekdays far ahead (20 a day, 08:00-18:00)
//   2. Student One:  await NFR10.measure()  50 timed GET /api/slots/bookable
//   3. Advisor One:  await NFR10.cleanup()  deletes only the slot IDs that step 1 created
//
// Step 1 takes a few seconds (50 batch requests). Step 3 sends 1,000 DELETE requests one after
// another and takes about a minute; let it finish.
//
// The "marker" is the list of slot IDs that step 1 created. It is kept in this browser's
// localStorage (key below), so it survives the logout/login between the steps. Step 3 deletes
// only those IDs, so real data and the demo accounts are untouched. The test days are far ahead
// (from 1 Mar 2027), so the slots are not late slots and send no notifications (F-19).
(() => {
  const KEY = "nfr10-slot-ids";
  const FIRST_DAY = "2027-03-01"; // a Monday, far from real and seed slots
  const DAYS = 50; // 50 weekdays x 20 slots = 1,000 slots
  const RUNS = 50;
  const TARGET_MS = 500;

  function weekdays(first, n) {
    const days = [];
    const d = new Date(`${first}T12:00:00Z`);
    while (days.length < n) {
      const wd = d.getUTCDay();
      if (wd !== 0 && wd !== 6) days.push(d.toISOString().slice(0, 10));
      d.setUTCDate(d.getUTCDate() + 1);
    }
    return days;
  }

  async function role() {
    const r = await fetch("/api/auth/me", { cache: "no-store" });
    if (r.status !== 200) throw new Error("Log in first.");
    return (await r.json()).role;
  }

  function savedIds() {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  }

  async function create() {
    if ((await role()) !== "ADVISOR") throw new Error("Log in as Advisor One for create().");
    if (savedIds().length) throw new Error(`${KEY} already holds IDs. Run cleanup() first.`);
    const ids = [];
    const errors = [];
    for (const day of weekdays(FIRST_DAY, DAYS)) {
      const r = await fetch("/api/slots/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startAt: `${day}T08:00:00+07:00`, endAt: `${day}T18:00:00+07:00` }),
      });
      const body = await r.json();
      if (r.status !== 201) {
        errors.push({ day, status: r.status, body });
        break; // stop at the first refusal; the IDs made so far are kept for cleanup()
      }
      ids.push(...body.slots.map((s) => s.id));
      localStorage.setItem(KEY, JSON.stringify(ids));
    }
    return { created: ids.length, firstId: ids[0], lastId: ids[ids.length - 1], days: DAYS, errors };
  }

  async function measure() {
    if ((await role()) !== "STUDENT") throw new Error("Log in as Student One for measure().");
    const marked = new Set(savedIds());
    const times = [];
    let first = null;
    for (let i = 0; i < RUNS; i++) {
      const t0 = performance.now();
      const r = await fetch("/api/slots/bookable", { cache: "no-store" });
      const list = await r.json(); // time to the whole parsed body, as the page gets it
      const ms = performance.now() - t0;
      if (r.status !== 200) throw new Error(`Request ${i + 1}: HTTP ${r.status}`);
      times.push(ms);
      if (!first) first = { total: list.length, marked: list.filter((s) => marked.has(s.id)).length };
    }
    const sorted = [...times].sort((a, b) => a - b);
    const p95 = sorted[Math.ceil(0.95 * RUNS) - 1]; // nearest rank: the 48th of 50
    const r1 = (x) => Math.round(x * 10) / 10;
    return {
      runs: RUNS,
      slotsInList: first.total,
      testSlotsInList: first.marked,
      minMs: r1(sorted[0]),
      medianMs: r1((sorted[RUNS / 2 - 1] + sorted[RUNS / 2]) / 2),
      meanMs: r1(times.reduce((a, b) => a + b, 0) / RUNS),
      p95Ms: r1(p95),
      maxMs: r1(sorted[RUNS - 1]),
      targetMs: TARGET_MS,
      pass: p95 < TARGET_MS,
      timesMs: times.map(r1),
    };
  }

  async function cleanup() {
    if ((await role()) !== "ADVISOR") throw new Error("Log in as Advisor One for cleanup().");
    const ids = savedIds();
    const failed = [];
    for (const id of ids) {
      const r = await fetch(`/api/slots/${id}`, { method: "DELETE" });
      if (r.status !== 204 && r.status !== 404) failed.push({ id, status: r.status });
    }
    const mine = await (await fetch("/api/slots/mine", { cache: "no-store" })).json();
    const left = mine.filter((s) => ids.includes(s.id)).length;
    if (!failed.length && !left) localStorage.removeItem(KEY);
    return { deleted: ids.length - failed.length, failed, testSlotsLeftInSchedule: left, ownSlotsNow: mine.length };
  }

  window.NFR10 = { create, measure, cleanup, savedIds };
  return "NFR10 ready: create() as advisor, measure() as student, cleanup() as advisor";
})();
