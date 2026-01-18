-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- PROFILES TABLE
-- Linked to Supabase Auth
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  avatar_url text,
  role text default 'user' check (role in ('user', 'owner', 'admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- PROPERTIES TABLE
create table public.properties (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references public.profiles(id) not null,
  title text not null,
  description text,
  price numeric not null,
  location text not null,
  address text,
  bedrooms integer,
  bathrooms integer,
  sqft integer,
  images text[], -- Array of image URLs
  features text[], -- Array of features (e.g., "Pool", "Gym")
  status text default 'available' check (status in ('available', 'sold', 'rented')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- INQUIRIES TABLE (Replacing Bookings)
create table public.inquiries (
  id uuid default uuid_generate_v4() primary key,
  property_id uuid references public.properties(id), -- Nullable for general inquiries
  user_id uuid references public.profiles(id), -- Nullable for guest inquiries
  name text not null,
  email text not null, -- Critical for contact
  phone text not null,
  message text, -- Optional free text message
  help_type text check (help_type in ('buy', 'sell', 'invest')), -- How can we help you
  timeline text check (timeline in ('30_days', '1_3_months', '3_6_months')), -- When to decide
  budget text check (budget in ('under_1m', '1_10m', 'over_10m')), -- Budget range
  status text default 'pending' check (status in ('pending', 'replied', 'closed')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS POLICIES

-- Profiles
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on public.profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on public.profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on public.profiles for update
  using ( auth.uid() = id );

-- Properties
alter table public.properties enable row level security;

create policy "Properties are viewable by everyone."
  on public.properties for select
  using ( true );

create policy "Owners can insert their own properties."
  on public.properties for insert
  with check ( auth.uid() = owner_id );

create policy "Owners can update their own properties."
  on public.properties for update
  using ( auth.uid() = owner_id );

create policy "Owners can delete their own properties."
  on public.properties for delete
  using ( auth.uid() = owner_id );

-- Inquiries
alter table public.inquiries enable row level security;

-- Allow anyone (including guests) to create an inquiry
create policy "Anyone can create an inquiry."
  on public.inquiries for insert
  with check ( true );

-- Users see their own inquiries
create policy "Users can view their own inquiries."
  on public.inquiries for select
  using ( auth.uid() = user_id );

-- Owners see inquiries for their properties
create policy "Property owners can view inquiries for their properties."
  on public.inquiries for select
  using ( 
    exists (
      select 1 from public.properties
      where properties.id = inquiries.property_id
      and properties.owner_id = auth.uid()
    )
  );

-- STORAGE BUCKET CONFIGURATION (Script to run in Supabase Dashboard SQL Editor)
-- insert into storage.buckets (id, name, public) values ('properties', 'properties', true);

-- STORAGE POLICIES
-- create policy "Property images are publicly accessible."
--   on storage.objects for select
--   using ( bucket_id = 'properties' );

-- create policy "Owners can upload property images."
--   on storage.objects for insert
--   with check ( bucket_id = 'properties' and auth.uid() = owner(id) );
