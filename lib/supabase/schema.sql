create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamp with time zone default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  long_description text,
  category_id uuid references categories(id),
  price integer not null,
  compare_at_price integer,
  images jsonb,
  variants jsonb,
  stock integer default 0,
  published boolean default false,
  seo_title text,
  seo_description text,
  created_at timestamp with time zone default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique,
  customer_name text,
  email text,
  phone text,
  address jsonb,
  status text default 'Pending',
  amount integer,
  items jsonb,
  payment_id text,
  created_at timestamp with time zone default now()
);
