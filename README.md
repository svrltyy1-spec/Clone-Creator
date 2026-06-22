# CheapBux

A TTD to Robux currency converter with order management. Users can calculate how much Robux they get for their TTD and submit orders. Admins approve orders through a dedicated panel.

## Features

- TTD → Robux converter (1 TTD = 10 Robux)
- Amount slider (1–100 TTD)
- User authentication via Replit Auth
- Order placement with Roblox username
- Admin panel to approve/reject orders
- Order status tracking with checkmarks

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

```
DATABASE_URL=postgres://...
SESSION_SECRET=your-secret-key
```

### Install dependencies

```bash
pnpm install
```

### Push database schema

```bash
pnpm --filter @workspace/db run push
```

### Run development servers

```bash
# API server (port from $PORT env var, default routed at /api)
pnpm --filter @workspace/api-server run dev

# Web frontend
pnpm --filter @workspace/cheapbux run dev
```

## Project Structure

```
artifacts/
  api-server/     # Express API backend
  cheapbux/       # React frontend
lib/
  db/             # Drizzle ORM schema + client
  api-spec/       # OpenAPI specification
  replit-auth-web/ # Auth hook for frontend
```

## Admin Access

Set the `ADMIN_USERNAMES` environment variable to a comma-separated list of Replit usernames that should have admin access:

```
ADMIN_USERNAMES=yourusername,anotheradmin
```

## Deployment

Deploy on Replit — all environment variables are managed via Replit Secrets.
