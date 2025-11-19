# MSME Smart Quick-Hire Dashboard (P.2)

A full-stack MERN experience tailored for MSME owners to hire verified workers in under 60 seconds using role templates, voice search, daily candidate feeds, and one-tap call/offer flows.

## Features

- **Role Templates → Instant Matches**: Employers pick a pre-built template for Delivery, Retail, Housekeeping, Kitchen, or Sales. Salary bands, hours, skills, and recommended candidates populate automatically.
- **Voice-led Hiring**: In-browser speech recognition triggers server-side parsing to apply filters like “Show delivery boys in JP Nagar” or “Filter to 10th pass”.
- **Daily Hiring Feed**: Auto-refreshing sections for nearby new profiles, actively-looking candidates, and similar applicants keep the dashboard live.
- **One-tap Call & Smart Notes**: After each call the status sheet captures quick outcomes (No Answer, Salary Mismatch, Hired, etc.) and syncs to the backend.
- **Auto Offer + JD**: Confirmed hires instantly receive a WhatsApp-ready offer message and role-specific job description.
- **Offline Spot-Hiring (QR)**: Walk-in candidates scanned via QR can be added through a lightweight modal—appearing immediately in the dashboard.
- **One-click Mass Hiring**: “Hire 5 helpers for tomorrow” suggests top matches with optional location filters.
- **Secure Auth Layer**: MSME owners register/login before accessing the console. JWT tokens secure API calls, Axios handles auth headers, and sessions survive refresh via localStorage.

## Project Structure

```
.
├── backend/      # Express API with seeded data + smart matching helpers
├── frontend/     # React + Vite + Tailwind dashboard UI
└── docs/
    └── OnePager.md
```

## Getting Started

### 1. Environment variables

Create the `.env` files (or copy from the provided defaults):

```
backend/.env
  PORT=4000
  JWT_SECRET=superfast-hire-secret
  CLIENT_ORIGIN=http://localhost:5173
  MONGODB_URI=<your-mongo-connection-string>
  MONGODB_NAME=quickhire

frontend/.env
  VITE_API_BASE=http://localhost:4000/api
```

### 2. Backend API

```bash
cd backend
npm install
npm run dev
```

The server boots on `http://localhost:4000` and exposes `/api/*` endpoints for templates, matches, voice commands, status updates, spot-hiring, mass-hire planning, and auth (`/api/auth/*`).

### 3. Frontend Dashboard

```bash
cd frontend
npm install
npm run dev
```

Vite serves the UI on `http://localhost:5173` (or the next available port) and proxies requests directly to the backend URL defined via `VITE_API_BASE` (defaults to `http://localhost:4000/api`).

### 4. Production Build

```bash
cd frontend
npm run build
```

A static bundle is emitted to `frontend/dist`.

## Deliverables Checklist

- [x] Working MERN dashboard with required feature set
- [x] Secure auth (register/login) with JWT + Axios client
- [ ] Demo video (record after verifying flows)
- [x] README (this file) with setup steps
- [x] One-page explanation (`docs/OnePager.md`)

## Next Steps

1. Record a short Loom/Screen Studio video showcasing: template selection → voice command → call status → hire + offer → QR spot hire → mass hiring.
2. Update the checklist above once the video link is added.
3. Deploy backend + frontend (Render/Netlify) if a hosted demo is required.

Happy hyperlocal hiring! 🚀

