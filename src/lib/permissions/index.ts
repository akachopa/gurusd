import type { Role } from "@prisma/client";
import type { SessionUser } from "@/types";

export class ForbiddenError extends Error {
  constructor(message = "Anda tidak memiliki akses untuk tindakan ini.") {
    super(message);
    this.name = "ForbiddenError";
  }
}

export function isSuperAdmin(user: SessionUser) {
  return user.role === "SUPER_ADMIN";
}

export function isSchoolAdmin(user: SessionUser) {
  return user.role === "SCHOOL_ADMIN" || user.role === "SUPER_ADMIN";
}

export function assertAuthenticated(user: SessionUser | null): asserts user is SessionUser {
  if (!user) {
    throw new ForbiddenError("Silakan masuk terlebih dahulu.");
  }
}

export function assertSchoolScope(user: SessionUser, schoolId: string | null | undefined) {
  if (user.role === "SUPER_ADMIN") return;
  if (!user.schoolId || !schoolId || user.schoolId !== schoolId) {
    throw new ForbiddenError("Data ini berada di sekolah lain.");
  }
}

export function canManageSchool(user: SessionUser) {
  return user.role === "SUPER_ADMIN" || user.role === "SCHOOL_ADMIN";
}

export function canViewSensitiveStudent(user: SessionUser) {
  return user.role === "SUPER_ADMIN" || user.role === "SCHOOL_ADMIN" || user.role === "TEACHER";
}

export function roleLabel(role: Role) {
  if (role === "SUPER_ADMIN") return "Super Admin";
  if (role === "SCHOOL_ADMIN") return "Admin Sekolah";
  return "Guru";
}
