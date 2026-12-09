create table public.vehicles (
 id uuid primary key default gen_random_uuid(),
 village_id uuid not null references public.villages(id) on delete cascade,
 house_id uuid not null references public.houses(id) on delete cascade,
 plate_number text not null,
 plate_normalized text not null,
 province text,
 vehicle_type text,
 make_model text,
 color text,
 status text not null default 'active',
 created_at timestamptz not null default now(),
 unique(village_id, plate_normalized)
);
create table public.gate_checkpoints (
 id uuid primary key default gen_random_uuid(),
 village_id uuid not null references public.villages(id) on delete cascade,
 name text not null,
 direction text not null check(direction in ('entry','exit','both')),
 is_active boolean not null default true
);
create table public.gate_events (
 id uuid primary key default gen_random_uuid(),
 village_id uuid not null references public.villages(id),
 checkpoint_id uuid references public.gate_checkpoints(id),
 vehicle_id uuid references public.vehicles(id),
 house_id uuid references public.houses(id),
 source_event_id text,
 plate_raw text,
 plate_normalized text,
 direction text check(direction in ('entry','exit','unknown')),
 recognized_at timestamptz not null,
 confidence numeric(5,4),
 evidence_path text,
 match_status text not null default 'unmatched',
 raw_payload jsonb,
 created_at timestamptz not null default now()
);
create unique index gate_events_source_dedupe
 on public.gate_events(village_id, source_event_id)
 where source_event_id is not null;
create index gate_events_house_time on public.gate_events(house_id, recognized_at desc);
create index gate_events_plate_time on public.gate_events(plate_normalized, recognized_at desc);
-- Configure RLS, private evidence storage, retention and audit policies before production.
-- This schema is for read-only event history; it does not authorize or trigger barrier opening.
