

insert into public.admins (user_id)
select id from auth.users where email = 'urielltreleani@gmail.com'
on conflict (user_id) do nothing;

select u.email, a.user_id
from public.admins a
join auth.users u on u.id = a.user_id;
