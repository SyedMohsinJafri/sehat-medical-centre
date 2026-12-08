# Sehat Medical Centre

A demonstration hospital management and online appointment project for a fictional hospital in Lahore, Pakistan. It pairs a responsive React website with a Node/Express API and MongoDB. All sample patient and clinical data is fictional. This is a portfolio/demo project, not a clinical system.

## Current implementation

- Public hospital landing page, departments, doctor directory/profile, and appointment booking flow.
- Patient registration and sign-in with bcrypt password hashes and HTTP-only JWT cookies.
- Password reset token flow, expiring one-time reset links, and email delivery when SMTP details are set.
- Doctor availability slot generation from working days, times, breaks, unavailable dates, and Pakistan local time.
- Server-side booking validation and unique MongoDB slot reservations to prevent concurrent double booking.
- Patient appointment list, cancellation, rescheduling, dashboard, authorized records, prescriptions, notifications, and review submission.
- Doctor schedules, appointment workflow, dashboard, and appointment-scoped records/prescription creation with audit entries.
- Receptionist patient registration, appointment creation, daily appointment access, and check-in workflow.
- Admin metrics, doctor and department setup/deactivation, patient/receptionist lists, appointment search, analytics APIs, and audit log access.
- Role checks, Helmet, CORS allowlist, origin checks for writes, JSON size limit, sign-in and contact rate limits.
- Development seed command for fictional records.

The core public booking and role workspaces are implemented, but this remains a portfolio build. Cloudinary document uploads, hospital settings and opening-hour management, full edit workflows for every account type, review moderation UI, detailed revenue/time-series reports, and payment collection are still outstanding. Email delivery requires SMTP credentials. Do not use this demo for real patient care.

## Requirements

- Node.js 20 or newer
- MongoDB running locally, or an Atlas connection string

## Setup

1. Copy `backend/.env.example` to `backend/.env` and set a long random `JWT_SECRET`, MongoDB URI, and a changed `ADMIN_PASSWORD`.
2. In the project root, run `npm install`, then `npm install --prefix backend` and `npm install --prefix frontend`.
3. Seed fictional development data with `npm run seed` from the root. Seeding is a deliberate command; the app never seeds automatically.
4. Run both services with `npm run dev` from the root. Vite runs at `http://localhost:5173`; the API runs at `http://localhost:5000`. If either port is occupied, configure `PORT` and `CLIENT_URL` in `backend/.env`, and set the matching `VITE_DEV_PORT` and `VITE_API_PROXY_TARGET` in `frontend/.env` (see `frontend/.env.example`). Vite now fails clearly rather than silently switching to a port that the API may reject.
5. Open MongoDB Compass and connect to `mongodb://127.0.0.1:27017` to inspect the `hospital_management` database.

Demo accounts after seeding:

- Admin: `admin@sehatdemo.pk` / password from `ADMIN_PASSWORD` (default `ChangeThisDemoPassword1!`).
- Patient: `patient1@sehatdemo.pk` / `DemoPatient123!`.
- Doctors: `doctor1@sehatdemo.pk` through `doctor15@sehatdemo.pk` / `DemoPatient123!`.
- Receptionist account can be created in the admin dashboard.

Change demo credentials before sharing an environment. Do not use these accounts with real data.

## Environment

Backend settings are in `backend/.env.example`. The browser uses `VITE_API_URL` if provided; otherwise it calls `http://localhost:5000/api`. In production set a specific trusted frontend origin in `CLIENT_URL`, configure HTTPS and `COOKIE_SECURE=true`, and use a strong JWT secret.

For email, configure `EMAIL_USER`, `EMAIL_PASS`, and optionally `EMAIL_SERVICE`/`EMAIL_FROM`. When email is not configured, in-app notifications still work and the API does not claim that an email was delivered.

## API overview

Public: `GET /api/health`, `/api/departments`, `/api/doctors`, `/api/doctors/:id`, `/api/appointments/available-slots`.

Authentication: `POST /api/auth/register`, `/login`, `/logout`, `/forgot-password`, `/reset-password`, `GET /api/auth/me`.

Appointments: authenticated `POST /api/appointments`, `GET /api/appointments/my-appointments`, `PUT /api/appointments/:id/cancel`, `PUT /api/appointments/:id/status`.

Patient: `GET /api/patient/dashboard`, `/medical-records`, `/prescriptions`; `PUT /api/patient/profile`; `POST /api/patient/reviews`.

Doctor: `GET /api/doctor/dashboard`, `POST /api/doctor/medical-records`, `/prescriptions`.

Receptionist: `POST /api/receptionist/patients`, `/api/receptionist/appointments`; `GET /api/receptionist/appointments`.

Admin: `/api/admin/dashboard`, `/doctors`, `/patients`, `/receptionists`, `/appointments`, `/departments`, `/analytics`, `/audit-log`.

Notifications: `GET /api/notifications`, `PATCH /api/notifications/:id/read`. Contact: `POST /api/contact`.

## Deployment notes

Build the frontend with `npm run build --prefix frontend` and serve `frontend/dist` on a static host. Run the backend as a Node service and set environment variables in the hosting dashboard. Use MongoDB Atlas with network access limited to the backend. Configure the exact frontend origin for CORS and HTTPS cookies. Never commit `.env` files.
