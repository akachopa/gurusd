import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { getDashboardData } from "@/repositories/dashboard-repository";
import { greetingByHour, teacherHonorific } from "@/lib/utils";
import { Card, ProgressBar } from "@/components/ui/card";
import { BoredButton } from "@/features/activities/bored-button";
import {
  BookOpen,
  Bot,
  ClipboardList,
  Gamepad2,
  LineChart,
  Sparkles,
} from "lucide-react";

const actions = [
  { href: "/teaching-planner", label: "Siapkan Materi", icon: Sparkles, tone: "bg-blue/10 text-blue-deep" },
  { href: "/activities", label: "Games & Aktivitas", icon: Gamepad2, tone: "bg-yellow/20 text-amber-700" },
  { href: "/worksheets/create", label: "Buat Worksheet", icon: ClipboardList, tone: "bg-green/10 text-green" },
  { href: "/quizzes/create", label: "Buat Quiz", icon: BookOpen, tone: "bg-orange-100 text-orange-700" },
  { href: "/ai-teacher", label: "Tanya AI Guru", icon: Bot, tone: "bg-purple-100 text-purple-700" },
  { href: "/progress", label: "Perkembangan Murid", icon: LineChart, tone: "bg-teal-100 text-teal-700" },
];

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const data = await getDashboardData(user.id, user.schoolId);
  const honorific = teacherHonorific(user.name);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue">{greetingByHour()}, {honorific}</p>
          <h1 className="mt-1 text-3xl font-extrabold text-navy">Apa yang ingin kita siapkan untuk kelas hari ini?</h1>
          <p className="mt-2 text-muted">Ayo siapkan pembelajaran hebat hari ini.</p>
        </div>
        <BoredButton topic="materi hari ini" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Kelas Aktif", String(data.classrooms.length)],
          ["Murid", String(data.studentCount)],
          ["Sesi Mengajar Hari Ini", String(data.todayLessons)],
          ["Rata-rata Pemahaman", `${data.avg}%`],
        ].map(([label, value]) => (
          <Card key={label} className="p-4">
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-2 text-3xl font-extrabold text-navy">{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {actions.map((action) => (
          <Link key={action.href} href={action.href} className="card flex items-center gap-4 p-4 hover:border-blue">
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${action.tone}`}>
              <action.icon className="h-6 w-6" />
            </span>
            <span className="font-bold">{action.label}</span>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <h2 className="font-bold text-navy">Jadwal Hari Ini</h2>
          <div className="mt-4 space-y-3">
            {data.schedule.length === 0 ? (
              <p className="text-sm text-muted">Belum ada jadwal. Siapkan materi pertama Anda.</p>
            ) : (
              data.schedule.map((item) => (
                <div key={item.id} className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-sm font-bold text-blue-deep">
                    {item.startTime}–{item.endTime}
                  </p>
                  <p className="font-semibold">Kelas {data.classrooms.find((c) => c.id === item.classroomId)?.name}</p>
                  <p className="text-sm text-muted">
                    {item.subject} · {item.topic}
                  </p>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card>
          <h2 className="font-bold text-navy">Aktivitas Terbaru</h2>
          <div className="mt-4 space-y-3">
            {data.recentWorksheets.map((item) => (
              <Link key={item.id} href={`/worksheets/${item.id}`} className="block rounded-2xl bg-slate-50 p-3">
                Worksheet {item.title}
              </Link>
            ))}
            {data.recentQuizzes.map((item) => (
              <Link key={item.id} href={`/quizzes/${item.id}`} className="block rounded-2xl bg-slate-50 p-3">
                Quiz Interaktif — {item.topic}
              </Link>
            ))}
            {data.recentLessons.map((item) => (
              <Link key={item.id} href={`/lessons/${item.id}`} className="block rounded-2xl bg-slate-50 p-3">
                Sesi Mengajar — {item.classroom?.name ?? item.topic}
              </Link>
            ))}
            {!data.recentLessons.length && !data.recentWorksheets.length ? (
              <p className="text-sm text-muted">Belum ada aktivitas. Buat materi pertama Anda bersama GuruSD AI.</p>
            ) : null}
          </div>
        </Card>

        <Card>
          <h2 className="font-bold text-navy">Progress Kelas</h2>
          <div className="mt-4 space-y-4">
            {data.classrooms.map((classroom, index) => {
              const value = [78, 72, 65][index] ?? 70;
              return (
                <div key={classroom.id}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-semibold">Kelas {classroom.name}</span>
                    <span>{value}%</span>
                  </div>
                  <ProgressBar value={value} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
