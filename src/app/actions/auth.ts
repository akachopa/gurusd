"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { signIn, signOut } from "@/lib/auth/config";
import { loginSchema, onboardingSchema, registerSchema } from "@/lib/validation/schemas";
import { requireUser } from "@/lib/auth/session";

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "Email atau kata sandi belum lengkap." };
  }
  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Email atau kata sandi belum sesuai." };
    }
    throw error;
  }
}

export async function registerAction(formData: FormData) {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Data belum lengkap." };
  }
  const exists = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (exists) return { error: "Email sudah terdaftar." };
  const passwordHash = await bcrypt.hash(parsed.data.password, 10);
  await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      role: "TEACHER",
      onboardingCompleted: false,
    },
  });
  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: "/onboarding",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Akun dibuat, tetapi masuk gagal. Coba masuk ulang." };
    }
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/login" });
}

export async function onboardingAction(formData: FormData) {
  const user = await requireUser();
  const parsed = onboardingSchema.safeParse({
    teacherName: formData.get("teacherName"),
    schoolName: formData.get("schoolName"),
    className: formData.get("className"),
    grade: formData.get("grade"),
    subjectName: formData.get("subjectName"),
    studentCount: formData.get("studentCount"),
  });
  if (!parsed.success) {
    return { error: "Lengkapi data singkat ini terlebih dahulu." };
  }

  const school = await prisma.school.create({
    data: { name: parsed.data.schoolName },
  });
  await prisma.schoolUser.create({
    data: { schoolId: school.id, userId: user.id, role: "TEACHER" },
  });
  const year = await prisma.academicYear.create({
    data: {
      schoolId: school.id,
      name: "2025/2026",
      startDate: new Date("2025-07-14"),
      endDate: new Date("2026-06-20"),
      isActive: true,
    },
  });
  const classroom = await prisma.classroom.create({
    data: {
      schoolId: school.id,
      academicYearId: year.id,
      name: parsed.data.className,
      grade: parsed.data.grade,
      teachers: { create: { userId: user.id, isHomeroom: true } },
    },
  });
  await prisma.subject.create({
    data: {
      schoolId: school.id,
      name: parsed.data.subjectName,
      code: parsed.data.subjectName.slice(0, 4).toUpperCase(),
    },
  });
  const count = Math.min(parsed.data.studentCount, 12);
  for (let i = 1; i <= count; i += 1) {
    const student = await prisma.student.create({
      data: { schoolId: school.id, name: `Murid ${i}` },
    });
    await prisma.classroomStudent.create({
      data: { classroomId: classroom.id, studentId: student.id },
    });
  }
  await prisma.user.update({
    where: { id: user.id },
    data: { name: parsed.data.teacherName, onboardingCompleted: true },
  });
  await prisma.library.create({
    data: { schoolId: school.id, teacherId: user.id, name: "Library Saya" },
  });
  redirect("/teaching-planner");
}

export async function forgotPasswordAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  if (!email.includes("@")) return { error: "Masukkan email yang valid." };
  const user = await prisma.user.findUnique({ where: { email } });
  if (user) {
    await prisma.notification.create({
      data: {
        userId: user.id,
        title: "Atur ulang kata sandi",
        body: "Jika ini Anda, hubungi admin sekolah atau masuk dengan akun demo untuk uji coba.",
      },
    });
  }
  return { ok: true };
}
