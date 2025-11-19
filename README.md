# InstHire · Provider + Seeker Quick-Hire Platform

InstHire is a full-stack MERN application that lets neighbourhood MSME providers (shops, salons, fleets, restaurants, etc.) discover, call, hire and chat with seekers (workers) in under a minute. It pairs role templates, voice search, live availability, QR spot-hiring and Gemini-powered copilot guidance into one experience.

## Key Capabilities

- **Provider console**
  - Role templates → instant matches
  - Voice search, auto filters, daily feed
  - Call notes, auto offer message + JD, selected worker history
  - Spot-hiring via QR intake, mass-hire wizard
  - Provider Copilot (Gemini) and one-to-one messaging (Socket.IO)
- **Seeker console**
  - Register profile (or via QR), update availability
  - Live offers inbox, accept/decline, chat with provider
  - Seeker Copilot for interview prep, offer clarification
- **Shared backend**
  - Express + MongoDB + Mongoose
  - JWT auth, provider/worker roles, seeded candidate data
  - Gemini 2.0 Flash via Google Generative AI SDK
  - Socket.IO for message delivery and event notifications

## Repository Layout

```
.
├── backend/            # Express API, Mongo models, Socket.IO, Gemini routes
├── frontend/           # React 19 + Vite + Tailwind UI
├── docs/
│   └── OnePager.md     # Detailed project overview
└── .env.example        # Sample env values for backend/frontend
```

## Prerequisites

- Node.js 20+
- npm 10+
- MongoDB Atlas (or local Mongo instance)
- Google Gemini API key (Generative AI)

## Setup Instructions

### 1. Clone & install

```bash
git clone <repo>
cd <repo>
```

### 2. Configure environment variables

Copy `.env.example` ➜ `.env` in both `backend/` and `frontend/`. Update values, especially:

- `backend/.env`
  - `MONGODB_URI` + `MONGODB_NAME`
  - `JWT_SECRET`
  - `CLIENT_ORIGIN`
  - `GEMINI_API_KEY`
- `frontend/.env`
  - `VITE_API_BASE` (defaults to `http://localhost:4000/api`)

### 3. Run backend

```bash
cd backend
npm install
npm run dev
```

Server listens on `http://localhost:4000`. Key routes:

- `POST /api/auth/register | /api/auth/login`
- `GET /api/templates`
- `POST /api/matches`
- `POST /api/voice`
- `POST /api/hire/:candidateId`
- `POST /api/spot`
- `POST /api/mass-hire`
- `POST /api/chatbot` (Gemini)
- `POST /api/messages/:candidateId`
- Worker-specific: `/api/worker/*`

### 4. Run frontend

```bash
cd ../frontend
npm install
npm run dev
```

Frontend opens on `http://localhost:5173`.

### 5. Production build (optional)

```bash
cd frontend
npm run build
```

Outputs static assets in `frontend/dist`.

## Testing Notes

- Use two browser windows: one provider, one seeker.
- Provider: Landing ➜ Register ➜ Dashboard to test matches, call notes, offers, chat, Copilot.
- Seeker: Landing ➜ Register (as seeker) ➜ Dashboard to toggle availability, accept offers, chat, Copilot.
- Gemini Copilot requires a valid `GEMINI_API_KEY`. If absent, the UI returns a warm-up fallback message.
- Socket.IO messaging needs both dashboards running simultaneously (no hosted queue is used).

## Docs

- `docs/OnePager.md` — narrative overview with architecture, flows, and differentiators.

## Deliverables Checklist

- [x] Provider + seeker dashboards with full flow
- [x] JWT auth, role-based gating
- [x] Socket.IO chat, status updates, mass hire
- [x] Gemini Copilot (provider + seeker)
- [x] README + `.env.example` + one-pager
- [ ] Demo video / deployment (pending)

Happy hiring! 
