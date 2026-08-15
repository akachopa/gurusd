import { describe, expect, it } from "vitest";
import { groupByMastery } from "./assessment-service";
import { scoreToMastery } from "@/lib/utils";

describe("assessment grouping", () => {
  it("mengelompokkan pengayaan, latihan, dan pendampingan", () => {
    const results = [
      { studentId: "a", masteryLevel: "MASTERED" as const },
      { studentId: "b", masteryLevel: "NEEDS_PRACTICE" as const },
      { studentId: "c", masteryLevel: "NEEDS_SUPPORT" as const },
      { studentId: "d", masteryLevel: "MASTERED" as const },
    ];
    const groups = groupByMastery(results);
    expect(groups.mastered).toHaveLength(2);
    expect(groups.practice).toHaveLength(1);
    expect(groups.support).toHaveLength(1);
  });

  it("mengubah skor menjadi mastery", () => {
    expect(scoreToMastery(90)).toBe("MASTERED");
    expect(scoreToMastery(70)).toBe("NEEDS_PRACTICE");
    expect(scoreToMastery(40)).toBe("NEEDS_SUPPORT");
  });
});
