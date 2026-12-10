-- סיכום שנתי עד תאריך חיתוך (ברירת מחדל: ללא הגבלה).
-- מאפשר לא לספור בסטטיסטיקות הכלליות הוצאות קבועות ותשלומים של חודשים עתידיים.
drop function if exists public.expense_yearly_totals(uuid);

create or replace function public.expense_yearly_totals(p_household_id uuid, p_to date default null)
returns table (year integer, total_amount numeric, item_count bigint)
language sql
stable
security invoker
set search_path = public
as $$
  select extract(year from e.expense_date)::integer,
         sum(e.amount)::numeric(14, 2),
         count(*)
  from public.expenses e
  where e.household_id = p_household_id
    and e.deleted_at is null
    and (p_to is null or e.expense_date <= p_to)
  group by extract(year from e.expense_date)::integer
  order by extract(year from e.expense_date)::integer;
$$;

grant execute on function public.expense_yearly_totals(uuid, date) to authenticated;
