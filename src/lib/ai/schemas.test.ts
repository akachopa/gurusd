import { describe, expect, it } from "vitest";
import { teachingPlanSchema } from "./schemas";
import { fallbackTeachingPlan } from "./fallback";
import { containsUnsafeContent } from "./safety";

describe("teaching plan schema", () => {
  it("menerima output fallback yang lengkap", () => {
    const plan = fallbackTeachingPlan({
      topic: "Pecahan",
      subject: "Matematika",
      grade: 4,
      durationMinutes: 70,
    });
    const parsed = teachingPlanSchema.safeParse(plan);
    expect(parsed.success).toBe(true);
    expect(plan.steps).toHaveLength(7);
    expect(plan.title).toContain("Pecahan");
  });

  it("menolak konten tidak aman", () => {
    expect(containsUnsafeContent("materi pecahan")).toBe(false);
    expect(containsUnsafeContent("konten porno")).toBe(true);
  });
});
