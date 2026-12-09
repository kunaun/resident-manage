-- Community modules: one village-wide chat, topic-based discussions, marketplace and contractor directory.
-- Gate events are logged privately and create per-household in-app notifications.
-- Apply only after migrations 001 and 002.

create table public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  attachment_paths text[] not null default '{}',
  created_at timestamptz not null default now(),
  edited_at timestamptz,
  deleted_at timestamptz
);
create index chat_messages_village_time on public.chat_messages(village_id, created_at desc);

create table public.discussion_topics (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 180),
  body text not null,
  category text not null default 'general',
  is_pinned boolean not null default false,
  status text not null default 'published' check (status in ('published','hidden','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index discussion_topics_village_time on public.discussion_topics(village_id, is_pinned desc, updated_at desc);
create table public.discussion_replies (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.discussion_topics(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now(),
  edited_at timestamptz
);

create table public.marketplace_listings (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  house_id uuid not null references public.houses(id) on delete cascade,
  seller_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  category text not null default 'general',
  price numeric(12,2),
  image_paths text[] not null default '{}',
  status text not null default 'available' check (status in ('available','reserved','sold','hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index marketplace_village_status_time on public.marketplace_listings(village_id, status, created_at desc);

create table public.contractor_directory (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  business_name text not null,
  service_category text not null,
  contact_name text,
  phone text,
  line_contact text,
  service_area text,
  description text,
  recommended_by uuid references public.profiles(id),
  verification_status text not null default 'resident_recommended' check (verification_status in ('resident_recommended','checked_by_admin','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Security/guard logs a visitor who has arrived and declared which house they are visiting.
create table public.visitor_events (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  house_id uuid not null references public.houses(id),
  checkpoint_id uuid references public.gate_checkpoints(id),
  visitor_name text,
  visitor_phone text,
  purpose text,
  vehicle_plate text,
  recorded_by uuid references public.profiles(id),
  status text not null default 'arrived' check (status in ('arrived','resident_notified','approved','declined','departed')),
  arrived_at timestamptz not null default now(),
  departed_at timestamptz,
  created_at timestamptz not null default now()
);
create index visitor_events_house_time on public.visitor_events(house_id, arrived_at desc);

-- In-app notification inbox. Push/Discord delivery is handled by a trusted server-side worker.
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  notification_type text not null,
  title text not null,
  body text not null,
  related_entity_type text,
  related_entity_id uuid,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index notifications_user_unread on public.notifications(user_id, created_at desc) where is_read = false;

create table public.notification_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  vehicle_entry_enabled boolean not null default true,
  visitor_arrival_enabled boolean not null default true,
  web_push_enabled boolean not null default false,
  discord_enabled boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Notify active household members on registered vehicle ENTRY only.
create or replace function public.notify_registered_vehicle_entry()
returns trigger language plpgsql security definer set search_path = public as $$
declare member record;
begin
  if new.direction = 'entry' and new.vehicle_id is not null and new.house_id is not null then
    for member in
      select hm.user_id
      from public.house_memberships hm
      left join public.notification_preferences np on np.user_id = hm.user_id
      where hm.house_id = new.house_id
        and hm.status = 'active'
        and coalesce(np.vehicle_entry_enabled, true) = true
    loop
      insert into public.notifications
        (village_id, user_id, notification_type, title, body, related_entity_type, related_entity_id)
      values
        (new.village_id, member.user_id, 'vehicle_entry', 'รถของสมาชิกบ้านคุณเข้าหมู่บ้านแล้ว',
         'ระบบตรวจพบรถที่ลงทะเบียนไว้เข้าผ่านจุดตรวจ กรุณาเปิด Resident Manage เพื่อดูรายละเอียด',
         'gate_event', new.id);
    end loop;
  end if;
  return new;
end;
$$;
drop trigger if exists trg_notify_vehicle_entry on public.gate_events;
create trigger trg_notify_vehicle_entry after insert on public.gate_events
for each row execute function public.notify_registered_vehicle_entry();

-- Notify active household members when security records a visitor arrival.
create or replace function public.notify_visitor_arrival()
returns trigger language plpgsql security definer set search_path = public as $$
declare member record;
begin
  if new.status = 'arrived' then
    for member in
      select hm.user_id
      from public.house_memberships hm
      left join public.notification_preferences np on np.user_id = hm.user_id
      where hm.house_id = new.house_id
        and hm.status = 'active'
        and coalesce(np.visitor_arrival_enabled, true) = true
    loop
      insert into public.notifications
        (village_id, user_id, notification_type, title, body, related_entity_type, related_entity_id)
      values
        (new.village_id, member.user_id, 'visitor_arrival', 'มีผู้มาติดต่อบ้านของคุณ',
         'มีผู้มาติดต่อที่ป้อมยาม กรุณาเปิด Resident Manage เพื่อตรวจสอบและแจ้ง รปภ.',
         'visitor_event', new.id);
    end loop;
  end if;
  return new;
end;
$$;
drop trigger if exists trg_notify_visitor_arrival on public.visitor_events;
create trigger trg_notify_visitor_arrival after insert on public.visitor_events
for each row execute function public.notify_visitor_arrival();

-- IMPORTANT:
-- Enable and test RLS policies before exposing tables to browser clients.
-- Create notification_preferences rows on user onboarding.
-- Push/Discord delivery must run server-side after authorization; never expose provider tokens.
-- Only matched active vehicles (vehicle_id + house_id) generate vehicle-entry alerts.
-- Visitor details and gate histories are private to authorized staff and the destination household.
