-- Enable RLS
alter table auth.users enable row level security;

-- PROFILES (Public profile info, extends auth.users)
create table public.profiles (
  id uuid not null references auth.users(id) on delete cascade primary key,
  email text,
  role text check (role in ('admin', 'member')) default 'member',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.profiles enable row level security;

-- Trigger to create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'member'); 
  -- Note: You might want to manually set the first user as admin in DB
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- PRODUCTS
create table public.products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  description text,
  active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.products enable row level security;

-- REQUESTS
create table public.requests (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references public.products(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  title text not null,
  description text,
  status text check (status in ('Inbox', 'Reviewing', 'Planned', 'In Progress', 'Done')) default 'Inbox',
  priority text check (priority in ('Low', 'Medium', 'High')) default 'Low',
  tags text[],
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.requests enable row level security;

-- DOCS
create table public.docs (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references public.products(id) on delete cascade, -- nullable for general docs
  title text not null,
  slug text not null,
  content text,
  category text,
  visibility text check (visibility in ('internal', 'public')) default 'internal',
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(product_id, slug) -- Unique slug per product
);
alter table public.docs enable row level security;

-- CHANGELOGS
create table public.changelogs (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references public.products(id) on delete cascade,
  title text not null,
  summary text,
  release_date date default current_date,
  visibility text check (visibility in ('internal', 'public')) default 'public',
  created_at timestamptz default now()
);
alter table public.changelogs enable row level security;

-- RLS POLICIES
-- For an internal tool, we want authenticated users to see everything usually.
-- But let's be explicit.

-- PROFILES
create policy "Public profiles are viewable by everyone"
  on profiles for select
  using ( true );

create policy "Users can update own profile"
  on profiles for update
  using ( auth.uid() = id );

-- PRODUCTS
create policy "Products are viewable by authenticated users"
  on products for select
  to authenticated
  using ( true );

create policy "Admins can insert/update/delete products"
  on products for all
  to authenticated
  using ( exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') );

-- REQUESTS
create policy "Requests are viewable by authenticated users"
  on requests for select
  to authenticated
  using ( true );

create policy "Authenticated users can create requests"
  on requests for insert
  to authenticated
  with check ( true );

create policy "Users can update their own requests"
  on requests for update
  to authenticated
  using ( auth.uid() = user_id );

create policy "Admins can update any request"
  on requests for update
  to authenticated
  using ( exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') );

-- DOCS & CHANGELOGS
create policy "Docs/Changelogs viewable by authenticated"
  on docs for select
  to authenticated
  using ( true );

create policy "Public Docs/Changelogs viewable by everyone"
  on docs for select
  to anon
  using ( visibility = 'public' );

create policy "Admins can manage docs"
  on docs for all
  to authenticated
  using ( exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') );

create policy "Changelogs viewable by authenticated"
  on changelogs for select
  to authenticated
  using ( true );

create policy "Public Changelogs viewable by everyone"
  on changelogs for select
  to anon
  using ( visibility = 'public' );

create policy "Admins can manage changelogs"
  on changelogs for all
  to authenticated
  using ( exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') );
