# Sweety

Sweety is a blood glucose tracker with a React frontend, an Express API, PostgreSQL storage, and optional Redis-backed report caching and daily reminder logging.

## Requirements

- Node.js 22 or later
- npm
- For the simple local setup: PostgreSQL 16 installed on your computer
- For the complete Docker setup: Docker Desktop with Docker Compose
- Redis 7 is included in the Docker setup, but is not required for local development

## Option 1: Simple Local Setup (No Docker or Redis)

This option runs the frontend and API directly on your computer. You need PostgreSQL, but you do not need Docker or Redis.

1. Start PostgreSQL and create a database named `sweety`. With PostgreSQL command-line tools installed, run:

```powershell
createdb -U postgres sweety
```

You can also create the database in pgAdmin with `CREATE DATABASE sweety;`.

2. Install backend dependencies and create the backend environment file:

```powershell
cd D:\Sweety\Backend
npm ci
Copy-Item .env.example .env
```

Edit `Backend/.env` and set `DATABASE_URL` to your PostgreSQL username and password, for example `postgresql://postgres:your_password@localhost:5432/sweety`. Set `JWT_SECRET` to a long random value. Remove or comment out the `REDIS_URL` line; without it, Redis-backed caching and reminder processing are disabled.

3. Create the demo patient and sample readings:

```powershell
npm run seed:demo
```

4. Start the API in this terminal:

```powershell
npm run dev
```

5. Open a second PowerShell terminal, install frontend dependencies, and start the frontend:

```powershell
cd D:\Sweety\Frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API runs at `http://localhost:5000`. Sign in to the seeded patient account with:

- Email: `demo@sweety.app`
- Password: `DemoPass123!`

This account is for local testing only. The frontend environment file points to the local API and has mock data disabled.

## Option 2: Complete Setup with Docker Compose

This option runs PostgreSQL, Redis, the API, and the frontend in containers. Follow these steps in order from PowerShell.

1. Start Docker Desktop and wait until its engine is running.
2. From the repository root, optionally set your computer's Wi-Fi IPv4 address if you will open the app on a phone. Find it with `ipconfig` under the Wi-Fi adapter. Omit this step for desktop-only use:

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

The seeded demo account is a patient account. See [Role-Based Accounts](#role-based-accounts) to create a demo doctor and assign the demo patient to them.

The address shown by Vite as `172.18...` is internal to Docker; do not use it on your phone. The Compose defaults are for local development only. Set `POSTGRES_PASSWORD` and `JWT_SECRET` in a root `.env` file before using this setup beyond local testing. Check services with `docker compose ps`. Stop them with `docker compose down`; this keeps the database. Avoid `docker compose down -v` unless you intend to delete the database and Redis volumes.

## Role-Based Accounts

Sweety supports patient and doctor accounts. Public registration creates patient accounts only. The Patient/Doctor selector on the login page chooses which role to use for sign-in; it does not change an account's role or grant doctor access. The API checks the account's stored role, and doctor endpoints return reports only for patients assigned to that doctor.

Doctor accounts must be created or promoted by an administrator after verifying the doctor's credentials outside the app. Create the doctor account first, then assign one or more existing patient accounts.

### Create a Doctor Account

Create a new doctor account after verifying the doctor's credentials outside the app:

```powershell
docker compose run --build --rm backend npm run create:doctor -- doctor@example.com "Doctor Name"
```

The optional name defaults to the email name. The current script sets the password to `testpass` and prints it; this fixed password is for local development and demos only. Do not use this script as-is to create production accounts. Creating the account does not assign patients.

For local development, run this command from `Backend`:

```powershell
npm run create:doctor -- doctor@example.com "Doctor Name"
```

The script creates a new doctor account only. If the email already belongs to an account, it exits with an error; use the provisioning command below to promote an existing account and assign patients.

### Assign Patients to a Doctor

After the doctor and patient accounts exist, assign patients. Every patient email must belong to an existing patient account:

```powershell
docker compose run --build --rm backend npm run provision:doctor -- doctor@example.com patient@example.com
```

Supply additional patient emails as extra arguments. Provisioning sets the doctor account's role to `doctor` and creates the assignments; rerunning it does not duplicate assignments. For local development, run from `Backend`:

```powershell
npm run provision:doctor -- doctor@example.com patient1@example.com patient2@example.com
```

### Create a Demo Doctor

Run the demo seed first so `demo@sweety.app` exists as a patient, then create a doctor and assign that patient. From the repository root with Docker Compose:

```powershell
docker compose run --build --rm backend npm run seed:demo
docker compose run --build --rm backend npm run create:doctor -- doctor@sweety.local "Demo Doctor"
docker compose run --build --rm backend npm run provision:doctor -- doctor@sweety.local demo@sweety.app
```

Sign in at [http://localhost:5173](http://localhost:5173), choose **Doctor**, and use `doctor@sweety.local` with the current local-demo password `testpass`. The doctor should then see `demo@sweety.app` in the assigned-patients page. For local development without Docker, run `npm run seed:demo`, `npm run create:doctor -- doctor@sweety.local "Demo Doctor"`, and `npm run provision:doctor -- doctor@sweety.local demo@sweety.app` from `Backend`.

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

## Notes

For this project, I assume patients can register themselves, while doctor accounts should only be enabled after an administrator checks their details. At the moment, an administrator creates or provisions doctor accounts from the backend scripts. The app does not yet include an admin screen, OTP verification, or user notifications.

If I had more time, I would make doctor onboarding easier by adding an admin page where an administrator can review a doctor's request, verify their details, approve the doctor role, and assign patients. I would also add an email one-time code during registration to confirm contact information. OTP verification would confirm the contact method, but it would not replace the administrator's approval for doctor access.

I would also add optional notifications, such as reading reminders for patients and assignment updates for doctors, with settings to choose which messages to receive. An audit history for account approvals and patient assignments would make those changes easier to review. These are ideas for future work and are not features in the current version.
