-- Chạy trong Supabase > SQL Editor
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) <= 80),
  email text not null check (char_length(email) <= 120),
  message text not null check (char_length(message) between 10 and 4000),
  mail_sent boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_email_created_idx
  on public.contact_messages (email, created_at desc);

-- Bật RLS và KHÔNG tạo policy: chỉ server dùng secret key mới đọc/ghi được.
alter table public.contact_messages enable row level security;
