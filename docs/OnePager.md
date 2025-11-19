# MSME Smart Quick-Hire Dashboard — One Pager

## Problem
Neighbourhood MSMEs (restaurants, salons, delivery fleets, kirana stores) often need verified staff the same day. Traditional job portals are too slow and data-heavy. Owners want a “grab-and-go” console to search, call, and lock candidates within a minute—even from noisy shop floors.

## Solution Overview
We built a MERN dashboard that combines template-driven job setup, voice-first filtering, smart candidate feeds, and instant offer automation. Employers stay on a single screen to:

1. Select a role template (Delivery, Retail, Housekeeping, Kitchen, Sales) which boots recommended salary, hours, perks, and skills.
2. Trigger fast matches through voice commands (“Show delivery boys in JP Nagar”, “Filter to 10th pass only”).
3. Review an auto-refreshing feed highlighting nearby, active, and similar applicants.
4. Call candidates directly, capture outcome notes, and update seeker status in seconds.
5. Generate WhatsApp-ready offer messages and job descriptions after confirming a hire.
6. Add walk-in candidates from QR spot-hiring and spin up one-click mass hiring plans for peak demand.

## Architecture
- **Frontend**: React + Vite + Tailwind (Auth shell, Voice console, Feed, Call sheet, Offer drawer, Spot modal, Mass widget) with Axios client + context-driven auth state.
- **Backend**: Express API with seeded templates/candidates, smart scoring service, voice command parser, offer builder, and JWT auth middleware.
- **Communication**: REST (`/api/auth/*`, `/api/templates`, `/api/matches`, `/api/voice`, `/api/call/:id/status`, `/api/hire/:id`, `/api/spot`, `/api/mass-hire`)
- **Data**: MongoDB Atlas via Mongoose with auto-seeded candidates + real-time updates for spot hires and status changes.

## Differentiators
- Voice-first hiring and natural language parsing
- Live hiring feed instead of static tables
- Smart call outcome modal syncing employer + seeker statuses
- Auto-generated offer + JD from template metadata
- Offline QR intake that surfaces candidates instantly
- One-click mass hiring suggestions with ready-to-call list
- Owner-first auth with JWT + secure headers (prep for multi-tenant rollout)

## Demo Flow (recommended for video)
1. Pick “Delivery Hero” template → observe auto salary/hour details.
2. Hit “Hold to speak” and say “Show delivery boys in JP Nagar” → watch matches update.
3. Tap “One-tap Call”, select “Next Round” in the outcome sheet.
4. Choose “Hire & Auto-offer” → showcase WhatsApp message + JD drawer.
5. Trigger “Offline Spot Mode”, add a QR applicant, confirm they appear in matches.
6. Use the mass hiring widget (“Hire 5 helpers for tomorrow”) to display quick suggestions.

## Future Enhancements
- Multi-employer org switcher + aggregation dashboards
- WebRTC click-to-call + call recording hooks
- Geo-fenced availability + route-aware delivery batching
- WhatsApp Cloud integration for actual offer dispatch
- Analytics for time-to-hire and conversion funnels

