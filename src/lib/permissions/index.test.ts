import { describe, expect, it } from "vitest";
import { assertSchoolScope, ForbiddenError, canManageSchool } from "./index";
import type { SessionUser } from "@/types";

const teacher: SessionUser = {
  id: "1",
  name: "Rina",
  email: "rina@test.id",
  role: "TEACHER",
  schoolId: "school-1",
  schoolName: "SD Nusantara",
  onboardingCompleted: true,
};

describe("permissions", () => {
  it("melarang akses lintas sekolah", () => {
    expect(() => assertSchoolScope(teacher, "school-lain")).toThrow(ForbiddenError);
  });

  it("mengizinkan sekolah sendiri", () => {
    expect(() => assertSchoolScope(teacher, "school-1")).not.toThrow();
  });

  it("hanya admin yang mengelola sekolah", () => {
    expect(canManageSchool(teacher)).toBe(false);
    expect(canManageSchool({ ...teacher, role: "SCHOOL_ADMIN" })).toBe(true);
  });
});
