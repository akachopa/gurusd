"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { desktopNav, mobileNav } from "./nav-config";
import { NavIcon } from "./icons";
import { cn } from "@/lib/utils";
import { SearchBox } from "./search-box";
import { LogOut, Bell } from "lucide-react";

export function AppShell({
  children,
  userName,
  schoolName,
  role,
}: {
  children: React.ReactNode;
  userName: string;
  schoolName?: string | null;
  role: string;
}) {
  const pathname = usePathname();
  const groups = ["MENGAJAR", "EVALUASI", "MURID", "SUMBER", "AI", "AKUN"];

  return (
    <div className="min-h-screen bg-bg text-ink">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 overflow-y-auto border-r border-line bg-white px-4 py-5 lg:block">
        <Link href="/dashboard" className="mb-6 block px-2">
          <p className="text-xl font-extrabold text-blue-deep">GuruSD AI</p>
          <p className="text-xs text-muted">Asisten mengajar guru SD</p>
        </Link>
        <Link
          href="/dashboard"
          className={cn(
            "mb-4 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold",
            pathname.startsWith("/dashboard") ? "bg-blue-deep text-white" : "hover:bg-slate-50",
          )}
        >
          <NavIcon name="home" />
          Beranda
        </Link>
        {groups.map((group) => (
          <div key={group} className="mb-4">
            <p className="px-3 pb-1 text-[11px] font-bold tracking-wider text-muted">{group}</p>
            {desktopNav
              .filter((item) => item.group === group)
              .map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href.split("?")[0]);
                return (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    className={cn(
                      "mb-1 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium",
                      active ? "bg-blue/10 text-blue-deep" : "text-ink hover:bg-slate-50",
                    )}
                  >
                    <NavIcon name={item.icon} />
                    {item.label}
                  </Link>
                );
              })}
          </div>
        ))}
        <div className="mt-6 rounded-2xl bg-slate-50 p-3">
          <p className="text-sm font-bold">{userName}</p>
          <p className="text-xs text-muted">{schoolName ?? "Belum terhubung sekolah"}</p>
          <p className="mt-1 text-[11px] text-muted">{role}</p>
        </div>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-white/90 px-4 backdrop-blur">
          <Link href="/dashboard" className="font-extrabold text-blue-deep lg:hidden">
            GuruSD AI
          </Link>
          <div className="hidden flex-1 md:block">
            <SearchBox />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/notifications"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl hover:bg-slate-50"
              aria-label="Notifikasi"
            >
              <Bell className="h-5 w-5" />
            </Link>
            <form action="/api/auth/signout" method="post">
              <button
                className="inline-flex h-11 items-center gap-2 rounded-2xl px-3 text-sm font-semibold hover:bg-slate-50"
                aria-label="Keluar"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </form>
          </div>
        </header>
        <main className="px-4 py-5 pb-24 lg:px-8 lg:pb-8">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-white px-1 py-1 lg:hidden">
        {mobileNav.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
                active ? "text-blue-deep" : "text-muted",
              )}
            >
              <NavIcon name={item.icon} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
