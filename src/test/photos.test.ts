import { describe, it, expect } from "vitest";
import { rooms, tour } from "@/lib/photos";

describe("photo tour", () => {
  it("includes every photo file, each in a known room", () => {
    // 50 fotos do anúncio menos a 14. Um arquivo com cômodo desconhecido sumiria do tour.
    expect(tour).toHaveLength(49);
    expect(new Set(tour.map((p) => p.room))).toEqual(new Set(rooms));
  });

  it("leaves out photo 14 (under the kitchen sink)", () => {
    expect(tour.some((p) => /\/14-/.test(p.src))).toBe(false);
  });
});
