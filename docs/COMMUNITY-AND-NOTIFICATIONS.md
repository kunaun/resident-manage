# Community and Resident Notifications

## Community structure
There is one shared, village-wide chat for all residents. Do not create chat rooms by zone. Zone remains household master data for administration and reporting, not a conversation boundary.

Modules:
- Village Chat: shared message stream for all approved residents.
- Discussion Board: topic threads with replies, categories, pinning and moderation.
- Marketplace: resident listings for goods/services with available/reserved/sold states.
- Official Announcements: posts by authorized management, retained and searchable separately from chat.
- Public Information Board: longer-lived documents, notices and community information.
- Contractor Directory: service providers with a clear distinction between resident-recommended and admin-checked entries.

## Gate and visitor alerts
Two independent event sources feed the same private notification inbox:

1. Registered resident vehicle entry:
   - Existing LPR integration sends a read-only gate event.
   - Only a matched active vehicle with a known household and direction=entry creates notifications.
   - Active household members who enabled vehicle-entry alerts receive an in-app notification.
   - Exit events are stored but are not notified by default.
   - Unknown or low-confidence plates are not matched and must not trigger a household alert.

2. Visitor arrival:
   - Security staff records a visitor arrival against the destination house.
   - Active household members with visitor-arrival alerts enabled receive an in-app notification.
   - The resident can then contact security or respond through a future resident/guard workflow.
   - Do not auto-approve visitors or open the barrier from this notification.

## Delivery channels
The notifications table is the durable in-app inbox. A trusted server-side worker can additionally deliver opted-in Web Push and Discord messages. Never send private plate numbers, visitor phone numbers, or detailed movement records to a public Discord channel. Delivery attempts and read status should be tracked separately.

## Privacy and safety
- Gate events and visitor records are private operational data.
- Residents may view only events associated with their own approved household membership.
- Security staff may create and view operational visitor records under an explicit role.
- Use purpose-based retention for visitor details and LPR evidence; define this with the village's PDPA process.
- Keep barrier authorization local to the existing gate controller. Resident Manage alerts are informational and must never be treated as an unlock command.
- Enable and test RLS for all tables before production use.

## Current implementation status
Migration 003 defines the data model and database triggers for creating in-app notifications. It does not yet deliver browser push or Discord messages. The community screens currently show prototype UI only until authentication, RLS, realtime subscriptions, file storage and server actions are implemented.
