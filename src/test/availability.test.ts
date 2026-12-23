import { describe, it, expect } from "vitest";
import { isValid } from "date-fns";
import { booked, open, toRange } from "@/lib/availability";

describe("availability", () => {
  it("reads a date as that local day, whatever the timezone", () => {
    const { from, to } = toRange({ from: "2027-02-05", to: "2027-02-09" });
    expect([from.getFullYear(), from.getMonth(), from.getDate()]).toEqual([2027, 1, 5]);
    expect(to.getDate()).toBe(9);
  });

  // O JSON é editado à mão: uma data errada sumiria do calendário sem aviso.
  it("has only valid ranges in availability.json", () => {
    for (const { from, to } of [open, ...booked]) {
      expect(isValid(from) && isValid(to) && from <= to).toBe(true);
    }
  });
});
