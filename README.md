# Sweety

Sweety is a blood glucose tracker with a React frontend, an Express API, PostgreSQL storage, and optional Redis-backed report caching and daily reminder logging.

## Requirements

- Node.js 22 or later
- npm
- Docker Desktop with Docker Compose, or local PostgreSQL 16 and Redis 7 installations

## Quick Start with Docker

Follow these steps in order from PowerShell.

1. Start Docker Desktop and wait until it reports that the engine is running.
2. From the repository root, optionally set your computer's Wi-Fi IPv4 address if you will open the app on a phone. Get the address from `ipconfig` under the Wi-Fi adapter. Omit this line for desktop-only use.

```powershell
cd D:\Sweety
$env:HOST_LAN_IP = "192.168.0.181" # optional; replace with your computer's Wi-Fi IPv4 address
```

3. Start PostgreSQL, Redis, the API, and the frontend:

```powershell
docker compose up --build -d
```

4. Seed the demo account and sample readings:

```powershell
docker compose run --build --rm backend npm run seed:demo
```

5. Open the app and sign in:

- On this computer: [http://localhost:5173](http://localhost:5173)
- On a phone connected to the same Wi-Fi: `http://192.168.0.181:5173`, using the same address set for `HOST_LAN_IP`.
- Demo email: `demo@sweety.app`
- Demo password: `DemoPass123!`

The address shown by Vite as `172.18...` is internal to Docker; do not use it on your phone. The Compose defaults are for local development only. Set `POSTGRES_PASSWORD` and `JWT_SECRET` in a root `.env` file before using this setup beyond local testing. Check services with `docker compose ps`. Stop them with `docker compose down`; this keeps the database. Avoid `docker compose down -v` unless you intend to delete the database and Redis volumes.

## Local Development

### Database and Redis

Create a PostgreSQL database named `sweety` and make sure PostgreSQL is listening on `localhost:5432`. With PostgreSQL's command-line tools installed, create it with:

```powershell
createdb -U postgres sweety
```

You can also run `CREATE DATABASE sweety;` from pgAdmin or another PostgreSQL client. Redis is optional for local startup; run Redis on `localhost:6379` to enable the BullMQ reminder worker and Redis report cache. If Redis is not running, remove or comment out `REDIS_URL` in `Backend/.env`; without it, the reminder worker is disabled and reports use PostgreSQL directly.

Copy the backend environment template and update its connection details and secret:

```powershell
cd Backend
Copy-Item .env.example .env
```

Set `DATABASE_URL` to your PostgreSQL username, password, host, port, and database. Set `JWT_SECRET` to a long, unique secret. If Redis is running, keep `REDIS_URL=redis://localhost:6379`.

The backend creates the `users` and `readings` tables automatically when it starts. No separate schema command is required.

### Seed Demo Data

Create the demo account and add up to 60 days of sample readings:

```powershell
# Local backend (run from the repository root)
cd Backend
npm run seed:demo
```

For Docker, run from the repository root:

```powershell
docker compose run --build --rm backend npm run seed:demo
```

Sign in with:

- Email: `demo@sweety.app`
- Password: `DemoPass123!`

The seed is safe to rerun for readings: existing readings are not duplicated. Each run resets the demo account password to the default shown above. Use this account for local testing only.

### Run the API

In a terminal from the repository root:

```powershell
cd Backend
npm ci
npm run dev
```

The API listens on `http://localhost:5000`. Use `npm start` to run it without the development file watcher.

### Run the Frontend

In a second terminal from the repository root:

```powershell
cd Frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

Open `http://localhost:5173`. The frontend environment template points to the local API at `http://localhost:5000` and disables mock data.

### Run Tests

From the repository root:

```powershell
cd Frontend
npm test
```

Run only the reading form tests with:

```powershell
npm test -- src/test/readingForm.test.jsx
```

The frontend also provides `npm run lint` and `npm run build` for linting and production-build checks.
