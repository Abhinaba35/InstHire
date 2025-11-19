# InstHire · Quick-Hire Platform — One Pager

## Problem
Neighbourhood MSME providers (shops, salons, cloud kitchens, fleets) must fill roles within hours. Traditional job portals are slow, text-heavy, and don’t surface seekers who are actually available “today”. On the other side, seekers lack a simple way to mark availability, receive offers, or join via QR spot drives.

## Solution
InstHire bridges the provider ↔ seeker gap with a Gemini-assisted MERN platform:
1. Providers choose a role template, trigger voice search, see live feeds, and complete the workflow (call → notes → hire → chat) in one dashboard.
2. Seekers register profiles (or via QR), toggle availability, review job offers, accept/decline, and chat with providers.
3. Gemini Copilot helps both personas (“Provider Copilot” and “Seeker Copilot”) with real-time hiring or readiness advice.

## Architecture
- **Frontend**: React 19 + Vite + Tailwind, context-based auth, Socket.IO client, Copilot drawer, seeker/provider dashboards.
- **Backend**: Express + Mongo + Mongoose, JWT auth, role-based routing, candidate seeding, Socket.IO, Gemini 2.0 Flash (via `@google/generative-ai`), in-memory matchmaker heuristics.
- **Real-time**: Socket.IO for chat/offer notifications.
- **AI**: Gemini Copilot endpoint (`/api/chatbot`) with persona-specific prompts.

## Feature Highlights
- Provider console: role templates, voice filters, daily feed, auto offer/JD, QR spot intake, mass hire wizard, selected-worker history, Socket.IO chat, Gemini Copilot.
- Seeker console: profile builder, availability toggle, offer inbox (accept/decline), chat, seeker Copilot, QR signup support.
- Shared: secure auth, REST APIs, centralized candidate data, modular UI components, `.env` driven config.

## Demo Walkthrough
1. Landing → Provider register → Template selection → Voice command.
2. Instant matches → One-tap call → capture outcome → auto offer → chat launch.
3. Spot-hire modal to add a QR candidate → appears instantly in matches.
4. Mass hire wizard (“Hire 5 helpers for tomorrow”).
5. Worker registers as seeker → toggles “Active today” → sees offer, accepts, chats with provider.
6. Both dashboards trigger Gemini Copilot (e.g., “How do I pitch salary?” / “What should I mention during the call?”).

## Differentiators
- Persona-specific flows (provider vs. seeker) with symmetrical UX.
- Gemini-backed Copilot available to both sides.
- Daily feed + QR spot hiring + voice commands in a single view.
- Real-time chat status and auto-offer syncing across dashboards.
- Easily swappable data layer (in-memory seeds → Mongo).

## Future Ideas
- Multi-provider org accounts and analytics.
- Automated contract/WhatsApp dispatch after acceptance.
- Geo heatmap + shift scheduling for seekers.
- WebRTC call surface with transcription into call notes.

