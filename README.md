# Proposal App

This project runs on Next.js App Router. The proposal response endpoint uses Prisma with MongoDB.

## Setup

1. Copy `.env.example` to a project-root `.env.local` and set `DATABASE_URL` to your MongoDB connection string. Next.js does not load `src/.env` by default.
2. Install dependencies with `npm install`.
3. Generate the Prisma client and sync the MongoDB schema with `npm run db:push`.
4. Start the app with `npm run dev`.

The app records `yes` and `time` responses through `POST /api/proposal-responses`. Experience progress remains in the visitor's browser storage.

During development only, set `NEXT_PUBLIC_ENABLE_LOCATION_TESTING=true` in the project-root `.env.local` to enable location check-ins. Visitors must explicitly agree and grant browser location permission before coordinates and request IP are saved; there is no automatic/background collection.

## Admin Dashboard

Set `ADMIN_EMAIL`, a unique `ADMIN_PASSWORD` of at least 12 characters, and an `ADMIN_SESSION_SECRET` of at least 32 characters in the ignored project-root `.env.local`. Generate a signing secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`. Open `/admin` directly to sign in; the route is not linked from the public site and is disabled outside development. The dashboard's map, IP list, and delete action require the signed, HTTP-only admin session. `GET` and `DELETE /api/location-checkins` return 401 without it.