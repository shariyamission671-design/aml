-- AML phase 1 schema.
-- Fixes the Week 7 model: a payment belongs to a booking OR a book order, never both.
-- Prices exist for checkout. Marketing pages do not render them (TJ, Meeting 3).
-- Accounts, courses, community, and gamification are intentionally absent.

create table if not exists coaching_services (
  id text primary key,
  name text not null,
  description text not null,
  suited_for text not null,
  duration_minutes integer not null check (duration_minutes > 0),
  price_cents integer not null check (price_cents >= 0),
  show_price boolean not null default false,
  active boolean not null default true
);

create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  created_at timestamptz not null default now()
);

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients (id),
  service_id text not null references coaching_services (id),
  preferred_date date not null,
  note text,
  status text not null default 'requested'
    check (status in ('requested', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists book_orders (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients (id),
  quantity integer not null check (quantity between 1 and 10),
  status text not null default 'requested'
    check (status in ('requested', 'paid', 'fulfilled', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references bookings (id),
  order_id uuid references book_orders (id),
  amount_cents integer not null check (amount_cents >= 0),
  method text not null check (method in ('stripe', 'paypal')),
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'failed')),
  provider_ref text,
  created_at timestamptz not null default now(),
  constraint payment_one_subject check (
    (booking_id is not null and order_id is null)
    or (booking_id is null and order_id is not null)
  )
);

create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  status text not null default 'subscribed'
    check (status in ('subscribed', 'unsubscribed')),
  created_at timestamptz not null default now()
);

create table if not exists admins (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  role text not null default 'editor' check (role in ('owner', 'editor'))
);

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references admins (id),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  body text not null,
  published_at timestamptz
);

create table if not exists tags (
  id uuid primary key default gen_random_uuid(),
  name text not null unique
);

create table if not exists article_tags (
  article_id uuid not null references articles (id) on delete cascade,
  tag_id uuid not null references tags (id) on delete cascade,
  primary key (article_id, tag_id)
);

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  service_id text references coaching_services (id),
  client_name text,
  name_confirmed boolean not null default false,
  quote text not null,
  category text not null,
  created_at timestamptz not null default now()
);

create table if not exists legal_pages (
  slug text primary key,
  title text not null,
  body text not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  updated_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Public site may read published content and create guest requests.
-- Admin writes wait for Supabase Auth. Do not expose the service role in the browser.
alter table coaching_services enable row level security;
alter table articles enable row level security;
alter table testimonials enable row level security;
alter table legal_pages enable row level security;
alter table bookings enable row level security;
alter table book_orders enable row level security;
alter table clients enable row level security;
alter table payments enable row level security;
alter table newsletter_subscribers enable row level security;
alter table contact_messages enable row level security;

create policy "public read active services"
  on coaching_services for select
  using (active = true);

create policy "public read published articles"
  on articles for select
  using (published_at is not null and published_at <= now());

create policy "public read testimonials"
  on testimonials for select
  using (true);

create policy "public read published legal"
  on legal_pages for select
  using (status = 'published');
