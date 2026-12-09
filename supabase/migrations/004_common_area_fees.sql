-- Annual common-area fee module. Apply after migrations 001-003.
-- Rate is master data; issued invoices retain immutable area/rate/amount snapshots.
create table public.fee_rates (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  effective_year integer not null check (effective_year between 2000 and 2200),
  amount_per_sqwah numeric(12,2) not null check (amount_per_sqwah >= 0),
  currency char(3) not null default 'THB',
  notes text,
  status text not null default 'draft' check (status in ('draft','scheduled','active','retired')),
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  unique(village_id,effective_year)
);
alter table public.houses add column if not exists land_area_sqwah numeric(12,2) check (land_area_sqwah is null or land_area_sqwah >= 0);
create table public.fee_invoices (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  house_id uuid not null references public.houses(id),
  fee_rate_id uuid references public.fee_rates(id),
  billing_year integer not null,
  house_number_snapshot text not null,
  area_sqwah_snapshot numeric(12,2) not null check (area_sqwah_snapshot >= 0),
  rate_snapshot numeric(12,2) not null check (rate_snapshot >= 0),
  amount numeric(12,2) not null check (amount >= 0),
  due_date date,
  status text not null default 'unpaid' check (status in ('draft','unpaid','pending','partial','paid','overdue','cancelled')),
  issued_at timestamptz,
  created_at timestamptz not null default now(),
  unique(house_id,billing_year)
);
create index fee_invoices_village_year on public.fee_invoices(village_id,billing_year,status);
create table public.fee_payments (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  house_id uuid not null references public.houses(id),
  amount numeric(12,2) not null check (amount > 0),
  transferred_at timestamptz not null,
  reference_note text,
  status text not null default 'submitted' check (status in ('submitted','verified','rejected','reversed')),
  verified_by uuid references public.profiles(id),
  verified_at timestamptz,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);
create table public.fee_payment_allocations (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references public.fee_payments(id),
  invoice_id uuid not null references public.fee_invoices(id),
  amount numeric(12,2) not null check (amount > 0),
  created_at timestamptz not null default now(),
  unique(payment_id,invoice_id)
);
create table public.fee_payment_slips (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references public.fee_payments(id) on delete cascade,
  storage_path text not null,
  uploaded_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);
create table public.fee_receipts (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null unique references public.fee_payments(id),
  receipt_number text not null unique,
  issued_by uuid references public.profiles(id),
  issued_at timestamptz not null default now()
);
create table public.fee_adjustments (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.fee_invoices(id),
  amount numeric(12,2) not null,
  reason text not null,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);
create table public.fee_audit_logs (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
-- Default-deny until production RLS policies and role checks are deployed.
do $$
declare t text;
begin
  foreach t in array array['fee_rates','fee_invoices','fee_payments','fee_payment_allocations','fee_payment_slips','fee_receipts','fee_adjustments','fee_audit_logs'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;
