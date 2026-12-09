# Resident Manage — Village Management System
Version 0.3 — pilot for one village with 985 households and 5 zones.

## Product direction
Build for one village first; retain village_id tenant boundaries to support future SaaS expansion. Zone count and household count must be configurable, never hard-coded as database limits.

## Communication recommendation
Use the website/PWA as the canonical source of truth:
1. Publish and archive announcements in Resident Manage.
2. Target the whole village or selected zones.
3. Residents see unread counts and announcement history in the app.
4. Send opt-in Web Push notifications for important updates.
5. Keep LINE OA as an optional secondary channel if residents strongly prefer LINE.
6. Do not use Facebook Messenger as the primary mass-announcement channel.

### Channel comparison
- Web/PWA in-app announcements: no per-message platform broadcast fee; content searchable and archived; requires residents to open the app.
- Web Push: no per-message fee from browser vendors; users must opt in. On iPhone/iPad, Web Push works for web apps added to Home Screen (iOS/iPadOS 16.4+); users must grant permission. It is not guaranteed delivery.
- LINE OA: convenient because many residents already use LINE, but broadcast quotas are paid. Current Thailand official pricing shown by LINE: Free 300 messages/month; Basic 1,280 THB/month for 15,000; Pro 1,780 THB/month for 35,000, before VAT. A broadcast to 985 opted-in recipients consumes about 985 messages. Verify current prices before purchase.
- Facebook Messenger: not recommended for unsolicited village-wide alerts. Meta's standard messaging window generally allows messages within 24 hours after the person messages/interacts with the Page; policy exceptions and tags are limited and can change. It is better for inbound conversations than as a general notification list.
- Email: useful as an optional low-cost/low-urgency backup, but not everyone checks it promptly.

## Proposed announcement workflow
1. Authorized committee/staff creates a draft.
2. Select audience: all residents or one/more zones.
3. Preview title, body, attachments and recipient count.
4. Publish; store the permanent announcement record.
5. Create in-app unread items for matching household members.
6. Send Web Push only to opted-in subscriptions.
7. Record delivery attempts and failures; do not claim that push delivery guarantees a resident read the notice.
8. Allow residents to open the announcement and mark it read.
9. For urgent notices, show a prominent banner and provide office/emergency contact details.

## Roles
- Resident: own approved household membership.
- Zone coordinator: assigned zone only.
- Committee: village-wide announcements and oversight.
- Staff: assigned operational modules.
- Security: visitor and gate workflow only.
- Village manager: daily operation.
- Platform admin: platform-level tenant administration.

## Domain model
Platform -> Village -> Zone -> House -> House memberships.
A house may have multiple residents; do not assume one login per house.

## Core modules
- Dashboard and announcements
- Resident / house directory and verification
- Parcel handling
- Maintenance requests
- Shared-area booking
- Vehicles and visitor management
- Common fees and payments (later phase)
- Feedback, contacts, rules and audit log

## Security
Enable RLS on every exposed table. Scope residents to approved house memberships, zone coordinators to assigned zones, and staff/committee to explicit village roles. Store secrets server-side only. Use private storage buckets and signed URLs. Keep audit logs for administrative actions. Apply rate limits to authentication and visitor tokens. Minimize personal data and align privacy notices/processes with Thailand PDPA.

## Roadmap
0. Confirm zone names, house numbering and current operating processes.
1. Authentication, village/zone/house master data, verified household memberships, RLS.
2. Dashboard, announcements, audience targeting and Web Push.
3. Maintenance, parcels and admin workflows.
4. Facility booking, vehicles and visitor logs.
5. Finance/payment integration and SaaS onboarding.

## Current scaffold status
The repository starts with a mobile-first UI, sample announcement screens, an admin announcement composer prototype, and initial SQL schema. It is not production-ready: authentication, RLS policies, server-side publishing, actual push sending, delivery tracking, audit review and security testing remain to be implemented.
