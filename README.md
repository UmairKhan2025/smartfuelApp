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

Prerequisites: Node.js 18 or newer and either a local MongoDB service or an internet connection for the development in-memory MongoDB fallback.

### Backend
1. Open a terminal in the project folder and run `cd backend`.
2. Create `.env` from `.env.example` (in PowerShell: `Copy-Item .env.example .env`).
3. Run `npm.cmd install` on Windows, or `npm install` in a shell where npm scripts are enabled.
4. Start the server with `npm.cmd run dev` on Windows, or `npm run dev`.

### Frontend
1. Open a second terminal in the project folder and run `cd frontend`.
2. Create `.env` from `.env.example` (in PowerShell: `Copy-Item .env.example .env`).
3. Run `npm.cmd install` on Windows, or `npm install` in a shell where npm scripts are enabled.
4. Start the app with `npm.cmd run dev` on Windows, or `npm run dev`.

Frontend: `http://localhost:5173`
Backend: `http://localhost:5000`

Keep both terminals running. Visit the frontend URL in Chrome. If port 5000 is already in use, do not start a second backend; check `http://localhost:5000/api/health` first.

### Browser Tests
From `frontend`, run `npm.cmd install` and then `npx playwright install chromium` once. Run the tests with `npm.cmd run test:e2e`.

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
