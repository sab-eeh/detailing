-- Only one account may hold the admin role (the owner). New sign-ups never get a role,
-- and a second admin insert fails; to hand over admin, delete the old row first.
create unique index if not exists user_roles_single_admin on public.user_roles (role) where role = 'admin';
