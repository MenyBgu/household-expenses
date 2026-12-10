import { describe, expect, it } from "vitest";
import { followingInSeries } from "@/lib/schedule";
import type { Expense } from "@/lib/types";

function item(id: string, index: number, group = "g1", deleted: string | null = null) {
  return { id, schedule_group_id: group, schedule_index: index, deleted_at: deleted } as unknown as Expense;
}

describe("followingInSeries", () => {
  const all = [item("a", 1), item("b", 2), item("c", 3), item("d", 4, "g1", "2026-01-01"), item("x", 3, "g2")];

  it("returns only later, active expenses of the same series, in order", () => {
    expect(followingInSeries(all[0], all).map((e) => e.id)).toEqual(["b", "c"]);
    expect(followingInSeries(all[1], all).map((e) => e.id)).toEqual(["c"]);
  });

  it("returns nothing for the last expense or a standalone expense", () => {
    expect(followingInSeries(all[2], all)).toEqual([]);
    expect(followingInSeries({ id: "z", schedule_group_id: null } as unknown as Expense, all)).toEqual([]);
  });
});
