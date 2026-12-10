import type { Expense } from "@/lib/types";

/** ההוצאות הפעילות שאחרי ההוצאה הנתונה, באותה סדרה (הוצאה קבועה או תשלומים). */
export function followingInSeries(expense: Expense, all: Expense[]): Expense[] {
  if (!expense.schedule_group_id) return [];
  const index = expense.schedule_index ?? 0;
  return all
    .filter((item) =>
      item.schedule_group_id === expense.schedule_group_id &&
      item.id !== expense.id &&
      !item.deleted_at &&
      (item.schedule_index ?? 0) > index)
    .sort((a, b) => (a.schedule_index ?? 0) - (b.schedule_index ?? 0));
}
