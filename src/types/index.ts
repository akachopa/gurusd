import type { Role } from "@prisma/client";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  schoolId: string | null;
  schoolName: string | null;
  image?: string | null;
  onboardingCompleted: boolean;
};

export type NavItem = {
  href: string;
  label: string;
  icon: string;
  group?: string;
};

export type QuickAction = {
  href: string;
  label: string;
  description: string;
  icon: string;
  tone: "blue" | "green" | "yellow" | "orange" | "purple" | "teal";
};
