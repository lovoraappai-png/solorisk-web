-- Create a table for public profiles
create table if not exists profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text unique not null,
  full_name text,
  avatar_url text,
  role text not null default 'user',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create a table for orders
create table if not exists orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  amount decimal(10,2) not null,
  status text not null default 'completed',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create a table for order items
create table if not exists order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references orders(id) on delete cascade not null,
  product_id text not null, -- references product in future products table
  product_name text not null,
  price decimal(10,2) not null
);

-- Set up Row Level Security
alter table profiles enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

-- Policies (using do blocks to avoid errors if they already exist)
do $$ 
begin
  if not exists (select 1 from pg_policies where policyname = 'Public profiles are viewable by everyone.' and tablename = 'profiles') then
    create policy "Public profiles are viewable by everyone." on profiles for select using (true);
  end if;
  
  if not exists (select 1 from pg_policies where policyname = 'Users can update own profile.' and tablename = 'profiles') then
    create policy "Users can update own profile." on profiles for update using (auth.uid() = id);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'Users can view own orders.' and tablename = 'orders') then
    create policy "Users can view own orders." on orders for select using (auth.uid() = user_id);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'Users can view own order items.' and tablename = 'order_items') then
    create policy "Users can view own order items." on order_items for select using (
      exists (
        select 1 from orders
        where orders.id = order_items.order_id
        and orders.user_id = auth.uid()
      )
    );
  end if;
end $$;

-- This trigger automatically creates a profile entry when a new user signs up via Supabase Auth.
drop trigger if exists on_auth_user_created on auth.users;

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url, role)
  values (
    new.id, 
    new.email, 
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.raw_user_meta_data->>'avatar_url',
    coalesce(new.raw_user_meta_data->>'role', 'user')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
