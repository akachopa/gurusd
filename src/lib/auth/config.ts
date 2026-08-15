import NextAuth, { type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { loginSchema } from "@/lib/validation/schemas";
import type { Role } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: Role;
      schoolId: string | null;
      schoolName: string | null;
      onboardingCompleted: boolean;
    };
  }
}

async function schoolForUser(userId: string) {
  const link = await prisma.schoolUser.findFirst({
    where: { userId },
    include: { school: true },
    orderBy: { createdAt: "asc" },
  });
  return link;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    ...(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
      ? [
          Google({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET,
          }),
        ]
      : []),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const user = await prisma.user.findFirst({
          where: { email: parsed.data.email, deletedAt: null },
        });
        if (!user?.passwordHash) return null;
        const ok = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!ok) return null;
        const school = await schoolForUser(user.id);
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
          schoolId: school?.schoolId ?? null,
          schoolName: school?.school.name ?? null,
          onboardingCompleted: user.onboardingCompleted,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        const u = user as {
          id: string;
          role?: Role;
          schoolId?: string | null;
          schoolName?: string | null;
          onboardingCompleted?: boolean;
        };
        token.id = u.id;
        token.role = u.role ?? "TEACHER";
        token.schoolId = u.schoolId ?? null;
        token.schoolName = u.schoolName ?? null;
        token.onboardingCompleted = u.onboardingCompleted ?? false;
      }
      if (trigger === "update" && token.id) {
        const fresh = await prisma.user.findUnique({ where: { id: String(token.id) } });
        const school = await schoolForUser(String(token.id));
        token.role = fresh?.role ?? token.role;
        token.onboardingCompleted = fresh?.onboardingCompleted ?? token.onboardingCompleted;
        token.schoolId = school?.schoolId ?? token.schoolId;
        token.schoolName = school?.school.name ?? token.schoolName;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = String(token.id);
      session.user.role = (token.role as Role) ?? "TEACHER";
      session.user.schoolId = (token.schoolId as string | null) ?? null;
      session.user.schoolName = (token.schoolName as string | null) ?? null;
      session.user.onboardingCompleted = Boolean(token.onboardingCompleted);
      return session;
    },
  },
});
