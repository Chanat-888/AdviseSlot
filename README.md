# AdviseSlot
CPE 334 group project: students book office-hour advising slots with advisors (Theme 1).

Design documents are in `docs/` (SRS, System SDS, decisions, features, traceability). A one-page
setup summary is `docs/final/part-d-setup.md`; Google Cloud deployment is `docs/labs/lab-05/deployment.md`.

## Project layout

```
client/              React 18 + TypeScript + Vite + Bootstrap 5
server/              Express 4 + TypeScript + Prisma 5 + Vitest/Supertest
e2e/                 Playwright end-to-end journey
deploy/              Google Cloud scripts (release, smoke test) and their offline tests
docker-compose.yml   Local PostgreSQL 17 for development
```

## Requirements

- Node.js 24 (the version CI and the Docker image use; `.nvmrc` says 24)
- Docker Desktop (for the local database)

## Setup

1. Start the database. It listens on host port **5433** so it does not clash with a
   locally installed PostgreSQL.

   ```bash
   docker compose up -d db
   ```

2. Set up the server.

   ```bash
   cd server
   cp .env.example .env
   cp .env.test.example .env.test
   npm ci
   npx prisma migrate dev
   npx prisma db seed
   ```

   The seed is safe to run again. It creates these synthetic demo accounts. They all get
   the password from `SEED_DEMO_PASSWORD` (12+ characters, set in `server/.env`; the
   example file has a local-only placeholder). The password is not in the code. An account
   that already exists keeps its old password. Never use the demo password anywhere else:

   | Email | Role |
   |---|---|
   | `advisor1@example.test` | Advisor |
   | `advisor2@example.test` | Advisor |
   | `student1@example.test` | Student |
   | `student2@example.test` | Student |
   | `student3@example.test` | Student |

   It also adds demo slots for the next three weekdays and books one of them each for
   `student2` and `student3` (BR-07 allows at most two upcoming bookings, at most one with
   the same advisor). `student1` has none, so you can book as `student1` at
   http://localhost:5173/slots.

3. Set up the client.

   ```bash
   cd client
   cp .env.example .env
   npm ci
   ```

## Run

In two terminals:

```bash
cd server && npm run dev     # API on http://localhost:3000
cd client && npm run dev     # UI on http://localhost:5173
```

Open http://localhost:5173. The login page appears; log in with one of the seeded accounts
above and the `SEED_DEMO_PASSWORD` from `server/.env`.

## Test

The database container must be running.

```bash
cd server && npm test
```

Tests use a separate database, `adviseslot_test`, set in `server/.env.test`, so they
never touch your development data. Before the tests run, `prisma migrate deploy`
creates that database if needed and applies all migrations. The tests refuse to run
if the database name does not end in `_test`.

## End-to-end test (Playwright)

The database container must be running and `server/.env.test` must exist (see Setup).

```bash
cd e2e
npm ci
npx playwright install chromium    # first time only
npm test
```

Playwright starts the API (port 3100) and the Vite client (port 5273) itself, so you do
not need `npm run dev`. It uses the test database `adviseslot_test` from `server/.env.test`
(never your development data), refuses to run if the name does not end in `_test`, applies
the migrations and seeds the demo accounts first. The journey logs in as `student1`, checks
the identity in the top bar, logs out and checks that a protected page and `/api/auth/me`
are refused, and tries a wrong password. It also books the first slot of `advisor1` on
`/slots` as `student1` and checks that a second slot of the same advisor is refused with the
server's message (F-06, F-07, BR-07: at most two upcoming bookings, at most one with the same
advisor). In the full journey `advisor1` creates a slot, `student2` books it and opens it
from "My bookings", `advisor1` opens it from the schedule and sees the student's name,
`advisor2` gets "Booking not found." (F-04 to F-09), and `student2` cancels the booking
(F-10). `advisor1` also creates several slots at once (F-15), deletes an Open slot (F-13)
and edits one (F-12). `student1` filters `/slots` by advisor and by date, clears the filters,
and sees the server's message for a bad date in the URL (F-16). `student3` books one slot of
each advisor, `advisor1` cancels one with a reason, `student3` cancels the other, and
"My bookings" shows "Cancelled by you" and "Cancelled by Advisor One: <reason>"; `advisor1`
then finds the cancelled row with the student's name on "History", and `advisor2`'s History shows
"Cancelled by Student Three" (F-18). `advisor1` opens "Summary", which puts a default range in
the URL, then a fixed range with the four counts, and a range with `to` before `from` that shows
the server's message (F-17). For F-19 the step inserts a late slot of `advisor1` and
one unread notification for `student1` with SQL (a late slot can only be created at certain
times of day, D-23); `student1` sees the unread badge on "Notifications", finds the advisor,
date and time on `/notifications`, clicks Mark as read, and the badge disappears. A student opening
`/schedule` gets the 403 message.
Before each run it empties the `Slot`, `Booking` and `Notification` tables of the test database and re-seeds
the slots, so it can run again. The HTML report is written to
`e2e/playwright-report/` (gitignored).

## Production build (one container)

In production Express serves the built client, so the page and the API share one origin
(the session cookie needs this). `NODE_ENV=production` turns it on.

```bash
cd client && npm ci && npm run build      # writes client/dist
cd ../server && npm ci && npm run build   # writes server/dist
NODE_ENV=production DATABASE_URL=... node dist/index.js
```

`CLIENT_DIST` overrides where the client build is read from (default: `client/dist` at the
repository root, i.e. `../../client/dist` from the built `server/dist/app.js`).
Sessions are stored in PostgreSQL (`Session` table), so any
number of instances can serve the same user. `GET /api/health` is a liveness check and
`GET /api/ready` returns 200 only when the database answers (503 otherwise).

Apply migrations and seed a deployed database with `npx prisma migrate deploy` and
`SEED_DEMO_PASSWORD=... npx prisma db seed` (see `docs/labs/lab-05/deployment.md`).

## Run with Docker (application image)

The root `Dockerfile` builds that same container (Node 24): the client, the server and
the Prisma client. To run it against the local database, from a fresh clone, with no
`.env` file needed:

```bash
docker compose --profile app up --build
```

This starts the database and the app on http://localhost:3000, applies the migrations
and runs the seed. The app reads `server/.env.example` (placeholders only), so the demo
password is the example one. Plain `docker compose up -d` still starts the database only.
Stop the app's local server (`npm run dev`) first, since both use port 3000.

To build the image alone: `docker build -t adviseslot .` It needs `DATABASE_URL` at
run time and never contains a `.env` file (`.dockerignore`).

## Stop the database

```bash
docker compose down        # keeps the data
docker compose down -v     # also deletes the data
```

## Configuration

All configuration comes from environment variables (SDS section 8). Only the
`.env.example` files are committed; real `.env` files are gitignored.
