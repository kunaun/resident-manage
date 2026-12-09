# Resident Manage
Village Management System for a 985-household community across 5 zones.

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS
- Supabase PostgreSQL, Auth, Storage and Realtime
- PWA + Web Push for opt-in notifications
- Optional LINE OA integration later

## Current scaffold
- Mobile-first resident dashboard
- Announcement feed and announcement detail routes
- Admin starter page
- Village / zone / house / household membership schema
- Announcement and push-subscription schema

## Local development
1. Node.js 20+
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill Supabase values
4. Run `npm run dev`

## Important
This is an initial development scaffold, not production-ready. Before importing residents or sending real notices, implement Supabase Auth, Row Level Security policies, role checks, audit logs, rate limits, backup/restore, tests and privacy review. Never expose a Supabase service-role key to the browser.
