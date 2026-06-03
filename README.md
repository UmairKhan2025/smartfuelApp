# Smart Fuel Optimization System

Full-stack implementation from `Spring 2026_CS619_13305.docx`.

## Stack
- Frontend: React + Vite + Recharts
- Backend: Node.js + Express + MongoDB + JWT

## Features Implemented
- Role-based registration/login (`individual`, `organizational`, `admin`)
- Profile fetch (`/auth/me`)
- Vehicle CRUD (fuel efficiency, tank capacity)
- Fuel purchase records CRUD
- Trip planning with optimized distance, fuel estimate, travel time
- Crisis mode recommendation in trip planning
- Monthly budget setup and tracking support
- Dashboard analytics and alerts
- Map-ready route object returned by trip API

## Run

### Backend
1. `cd backend`
2. `cp .env.example .env` (or create manually)
3. `npm install`
4. `npm run dev`

### Frontend
1. `cd frontend`
2. `cp .env.example .env`
3. `npm install`
4. `npm run dev`

Frontend: `http://localhost:5173`
Backend: `http://localhost:5000`

## API Routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET/POST/PUT/DELETE /api/vehicles`
- `GET/POST/PUT/DELETE /api/fuel-records`
- `GET/POST /api/trips`
- `GET/POST /api/budgets`
- `GET /api/dashboard`

## Note on Stitch MCP
This coding session could not fetch Stitch design resources because MCP resources for `stitch` were not exposed in-session yet.
After restarting Codex with the MCP config loaded, design-specific UI refinements can be applied directly from Stitch assets.
