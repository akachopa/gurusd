import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { libraryService } from "@/services/library-service";
import { EmptyState } from "@/components/ui/card";

const categories = [
  ["ALL", "Semua"],
  ["MY_MATERIALS", "Materi Saya"],
  ["WORKSHEET", "Worksheet"],
  ["QUIZ", "Quiz"],
  ["ACTIVITY", "Aktivitas"],
  ["GAME", "Game"],
  ["LESSON_PLAN", "Lesson Plan"],
  ["FAVORITE", "Favorite"],
] as const;

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; mine?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) return null;
  const { category } = await searchParams;
  const items = await libraryService.list(user, (category as "ALL") ?? "ALL");
  const bank = await libraryService.sharedBank(user);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">Library & Bank Materi</h1>
        <p className="text-muted">Cari, duplikasi, edit, dan simpan favorit.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map(([value, label]) => (
          <Link key={value} href={`/library?category=${value}`} className="rounded-2xl bg-white px-3 py-2 text-sm font-semibold border border-line">
            {label}
          </Link>
        ))}
      </div>
      {!items.length ? (
        <EmptyState title="Library masih kosong." description="Siapkan materi, lalu simpan ke library." />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.id} className="card p-4">
              <p className="text-xs font-bold text-blue">{item.category}</p>
              <h2 className="mt-1 font-bold">{item.title}</h2>
              {item.lessonPlanId ? (
                <Link className="mt-2 inline-block text-sm font-semibold text-blue-deep" href={`/lessons/${item.lessonPlanId}`}>
                  Gunakan
                </Link>
              ) : null}
              {item.worksheetId ? (
                <Link className="mt-2 inline-block text-sm font-semibold text-blue-deep" href={`/worksheets/${item.worksheetId}`}>
                  Gunakan
                </Link>
              ) : null}
              {item.quizId ? (
                <Link className="mt-2 inline-block text-sm font-semibold text-blue-deep" href={`/quizzes/${item.quizId}`}>
                  Gunakan
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      )}
      <div>
        <h2 className="text-xl font-bold">Bank Sumber bersama</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {bank.map((item) => (
            <article key={item.id} className="card p-4">
              <p className="font-bold">{item.title}</p>
              <p className="text-sm text-muted">Bisa dipakai ulang, diduplikasi, lalu diedit.</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
