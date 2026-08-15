import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/config";

const publicPaths = ["/login", "/register", "/forgot-password", "/quiz/join", "/manifest.json", "/sw.js"];

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isPublic =
    publicPaths.some((path) => pathname.startsWith(path)) ||
    pathname.startsWith("/icons") ||
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/api/quiz/join");

  if (!req.auth && !isPublic && pathname !== "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  if (req.auth && (pathname === "/login" || pathname === "/register")) {
    const url = req.nextUrl.clone();
    url.pathname = req.auth.user.onboardingCompleted ? "/dashboard" : "/onboarding";
    return NextResponse.redirect(url);
  }

  if (req.auth && !req.auth.user.onboardingCompleted && pathname !== "/onboarding") {
    if (!pathname.startsWith("/api")) {
      const url = req.nextUrl.clone();
      url.pathname = "/onboarding";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icons|.*\\.png$|.*\\.svg$).*)"],
};
