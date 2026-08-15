import { auth } from "./config";
import type { SessionUser } from "@/types";

export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await auth();
  if (!session?.user?.id) return null;
  return {
    id: session.user.id,
    name: session.user.name ?? "Guru",
    email: session.user.email ?? "",
    role: session.user.role,
    schoolId: session.user.schoolId,
    schoolName: session.user.schoolName,
    image: session.user.image,
    onboardingCompleted: session.user.onboardingCompleted,
  };
}

export async function requireUser() {
  const user = await getSessionUser();
  if (!user) {
    throw new Error("UNAUTHENTICATED");
  }
  return user;
}
