-- Nuestra cena · esquema de Supabase
-- Se corre una sola vez en: Supabase → SQL Editor → New query → Run.
-- Acceso: cada dispositivo entra con sesión anónima y se une a la "casa" con el código.
-- El primer código que se capture crea la casa; después solo ese código funciona.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.casas (
  id uuid primary key default gen_random_uuid(),
  code_hash text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists public.miembros (
  casa uuid not null references public.casas(id) on delete cascade,
  user_id uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  primary key (casa, user_id)
);

create table if not exists public.docs (
  casa uuid not null references public.casas(id) on delete cascade,
  col text not null check (col in ('cenas','items','config')),
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (casa, col, id)
);

create table if not exists public.intentos (
  user_id uuid not null,
  at timestamptz not null default now()
);

alter table public.casas enable row level security;
alter table public.miembros enable row level security;
alter table public.docs enable row level security;
alter table public.intentos enable row level security;

create or replace function public.es_miembro(c uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.miembros where casa = c and user_id = auth.uid());
$$;

drop policy if exists "miembros ven su fila" on public.miembros;
create policy "miembros ven su fila" on public.miembros for select using (user_id = auth.uid());

drop policy if exists "leer docs" on public.docs;
drop policy if exists "crear docs" on public.docs;
drop policy if exists "editar docs" on public.docs;
drop policy if exists "borrar docs" on public.docs;
create policy "leer docs" on public.docs for select using (public.es_miembro(casa));
create policy "crear docs" on public.docs for insert with check (public.es_miembro(casa));
create policy "editar docs" on public.docs for update using (public.es_miembro(casa)) with check (public.es_miembro(casa));
create policy "borrar docs" on public.docs for delete using (public.es_miembro(casa));

-- Entrar con el código: devuelve el id de la casa o error.
create or replace function public.entrar(codigo text)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare
  h text := encode(extensions.digest(lower(btrim(codigo)), 'sha256'), 'hex');
  c uuid;
  n int;
begin
  if auth.uid() is null then raise exception 'sin_sesion'; end if;
  if length(btrim(codigo)) < 6 then raise exception 'codigo_corto'; end if;
  select count(*) into n from public.intentos where user_id = auth.uid() and at > now() - interval '15 minutes';
  if n >= 8 then raise exception 'demasiados_intentos'; end if;
  select id into c from public.casas where code_hash = h;
  if c is null then
    if not exists (select 1 from public.casas) then
      insert into public.casas(code_hash) values (h) returning id into c;
    else
      insert into public.intentos(user_id) values (auth.uid());
      perform pg_sleep(1);
      raise exception 'codigo_incorrecto';
    end if;
  end if;
  insert into public.miembros(casa, user_id) values (c, auth.uid()) on conflict do nothing;
  return c;
end $$;

-- ¿Ya existe una casa? (para mostrar el texto de bienvenida correcto)
create or replace function public.hay_casa() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.casas);
$$;
grant execute on function public.hay_casa() to anon, authenticated;

-- Permisos de la API (por si el proyecto no los da automáticamente)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.docs to authenticated;
grant select on public.miembros to authenticated;
revoke all on public.casas from anon, authenticated;
revoke all on public.intentos from anon, authenticated;

revoke all on function public.entrar(text) from public;
grant execute on function public.entrar(text) to authenticated;
grant execute on function public.es_miembro(uuid) to authenticated;

-- Tiempo real
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;

-- Fotos: bucket público de lectura; solo miembros suben a la carpeta de su casa.
insert into storage.buckets (id, name, public) values ('fotos', 'fotos', true)
on conflict (id) do update set public = true;

drop policy if exists "miembros suben fotos" on storage.objects;
create policy "miembros suben fotos" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and public.es_miembro(((storage.foldername(name))[1])::uuid));

-- Para mantener vivo el proyecto gratuito (lo llama una tarea semanal de GitHub).
create or replace function public.ping() returns text language sql security definer as $$ select 'ok'::text $$;
grant execute on function public.ping() to anon, authenticated;
