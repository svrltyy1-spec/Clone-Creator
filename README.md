# CheapBux

A TTD-to-Robux currency converter with order management. Users pick how much TTD they want to spend (0–100), see exactly how many Robux they'll get, and submit orders. Admins approve or reject orders through a password-protected panel.

**Rate:** 1 TTD = 10 Robux

## Features

- TTD → Robux converter with live slider (0–100 TTD)
- Quick-select amount buttons ($5, $10, $25, $50, $75, $100)
- User authentication via Replit Auth
- Order placement with Roblox username
- Order history with status badges (pending / approved / rejected)
- Password-protected admin panel to approve/reject orders
- Mobile-friendly yellow/white/black UI

## Stack

- **Frontend**: React + Vite (TypeScript)
- **Backend**: Express 5 (TypeScript)
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: Replit Auth (OpenID Connect)
- **Package manager**: pnpm workspaces

## Getting Started

### Prerequisites

- Node.js 24+
- pnpm 9+
- PostgreSQL database

### Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `SESSION_SECRET` | Secret key for session signing |
| `ADMIN_PASSWORD` | Password to unlock the admin panel at `/admin` |

### Install & run

```bash
pnpm install

# Push DB schema
pnpm --filter @workspace/db run push

# Start API server
pnpm --filter @workspace/api-server run dev

# Start frontend
pnpm --filter @workspace/cheapbux run dev
```

## Project Structure

```
artifacts/
  api-server/      # Express API backend
  cheapbux/        # React + Vite frontend
lib/
  db/              # Drizzle ORM schema + client
  api-spec/        # OpenAPI specification
  replit-auth-web/ # Auth hook for frontend
```

## Admin Panel

Navigate to `/admin` and enter the `ADMIN_PASSWORD` to unlock the dashboard. From there you can approve or reject pending orders in real time.

## Deployment

Designed to run on Replit. Manage all environment variables via Replit Secrets.
