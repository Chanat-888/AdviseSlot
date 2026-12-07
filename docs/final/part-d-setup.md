# AdviseSlot: setup summary (Final Delivery Part D)

| Item | Value |
|---|---|
| Course | CPE 334, Semester 1/2026, Group Project |
| Owner of this document | Jeerasak Phisawong (reviewer: Chanat Dachkhumhang) |
| Release | `v1.0.0` = `main` `2bd9229`, https://adviseslot-nfnam6jppq-as.a.run.app |
| Plan task | S9 (`docs/sprints/sprint-3/final-delivery-plan.md`) |
| Full instructions | `README.md` (local), `docs/labs/lab-05/deployment.md` (Google Cloud) |

## Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-12-07 | Jeerasak (drafted with an AI agent) | First version. Awaiting team review. |

## 1. Dependencies

| Part | Version |
|---|---|
| Node.js | 24 (`.nvmrc`, CI and the Docker image) |
| PostgreSQL | 17 (Docker locally, Cloud SQL when deployed) |
| Docker Desktop | for the local database and the image |
| Server (`server/`) | Express 4.21, Prisma 5.22, TypeScript 5.6; tests with Vitest 2.1 and Supertest 7.0 |
| Client (`client/`) | React 18.3, React Router 6.28, Bootstrap 5.3, Vite 5.4 |
| End-to-end (`e2e/`) | Playwright 1.59 (Chromium) |

Exact versions are locked in each `package-lock.json`; install with `npm ci`.

## 2. Environment variables

Only the `.env.example` files are committed. Their values are placeholders for a local database.
No real password or secret is in Git, the image or this document.

| Variable | Used by | Example | When deployed |
|---|---|---|---|
| `DATABASE_URL` | server, tests | `postgresql://adviseslot:adviseslot_dev@localhost:5433/adviseslot?schema=public` (local Docker only; tests: database `adviseslot_test`) | Secret Manager `adviseslot-database-url` |
| `SEED_DEMO_PASSWORD` | seed, tests (12+ characters) | your own value | Secret Manager `adviseslot-demo-password`, migrate job only |
| `PORT` | server | `3000` | `3000` |
| `NODE_ENV` | server | `development`, `test` | `production` |
| `CLIENT_ORIGIN` | server (CORS) | `http://localhost:5173` | not set (same origin) |
| `CLIENT_DIST` | server, optional | not set | not set (`/app/client/dist`) |
| `APP_TIMEZONE` | listed for clarity | `Asia/Bangkok` | set by `deploy/deploy.sh` |
| `APP_COMMIT` | server (`/api/version`, footer) | not set (shows `dev`) | the released commit, set by `deploy/release.sh` |
| `VITE_API_URL` | client build, public | `http://localhost:3000` | not set (same origin) |

## 3. Run it locally

From a fresh clone:

```bash
docker compose up -d db                 # PostgreSQL 17 on host port 5433

cd server
cp .env.example .env
cp .env.test.example .env.test
npm ci
npx prisma migrate dev                  # 6 migrations
npx prisma db seed                      # demo accounts and slots, safe to re-run
npm run dev                             # API on http://localhost:3000

cd ../client                            # second terminal
cp .env.example .env
npm ci
npm run dev                             # UI on http://localhost:5173
```

The seed creates `advisor1`, `advisor2`, `student1`, `student2` and `student3` at `example.test`,
all with the password in `SEED_DEMO_PASSWORD`.

Or run the production image against the local database, with no `.env` file:

```bash
docker compose --profile app up --build # http://localhost:3000, migrates and seeds first
```

## 4. Build and test

| What | Command |
|---|---|
| Server build and tests | `cd server && npm run build && npm test` |
| Client build (type check and bundle) | `cd client && npm run build` |
| End-to-end journey | `cd e2e && npm ci && npx playwright install chromium && npm test` |
| Deploy scripts, offline | `bash deploy/tests/test_release_stub.sh`, `bash deploy/tests/test_deploy_stub.sh`, `python3 -m unittest discover -s deploy/tests -p 'test_smoke.py'` |
| Docker image | `docker build -t adviseslot .` |

The tests need the database container and `server/.env.test`. CI (`.github/workflows/ci-docker.yml`,
job `test-and-docker`) runs the server, client, end-to-end, release-script, smoke-test and Docker
steps on every pull request into a sprint branch or `main`. Result on `v1.0.0`: 404 passed, 0 failed,
0 skipped (`evidence/final-ci-v1.txt`).

## 5. Migrate and seed a deployed database

The Cloud Run job `adviseslot-migrate` runs `npx prisma migrate deploy && npx prisma db seed`.
Every release runs it and waits for it before the service is updated.

```bash
gcloud run jobs execute adviseslot-migrate --wait --region asia-southeast1 --project adviseslot
```

The seed only adds what is missing; it never changes the password of an existing account.

## 6. Deploy

- **First time only:** `deploy/deploy.sh` creates the Artifact Registry repository, Cloud SQL instance,
  secrets, service account, migrate job and Cloud Run service; `deploy/setup-wif.sh` lets GitHub Actions
  log in without a key file. Both have a dry run (`DRY_RUN=1`).
- **Every release:** a reviewed pull request from the sprint branch (`sprint-3` for `v1.0.0`) into `main`.
  The push to `main` runs `.github/workflows/deploy.yml`: tests, image build and push, migrate job,
  service update, smoke test.
- **Check:** `GET /api/version` and the page footer show the released commit.
  `GET /api/ready` returns 200 only when the database answers.
- **Roll back:** run the "Deploy demo" workflow by hand with `image_tag` = an earlier release's full
  commit SHA. A rollback does not undo migrations.

`docs/labs/lab-05/deployment.md` has the resource names, permissions, cost control and teardown. It was
written in Lab 5, when the staging branch was `sprint-1`; the procedure is unchanged.

## 7. Evidence for this release

| Check | Evidence |
|---|---|
| A fresh clone follows the README (done before the release merge) | `evidence/post-deploy-v1.txt` (R5) |
| Deploy run, revision and smoke test | `evidence/post-deploy-v1.txt` (R7) |
| Data kept after a redeploy | `evidence/post-deploy-v1.txt` (R8) |
| Data kept after a restart | `evidence/r04-restart-v1.txt` |
