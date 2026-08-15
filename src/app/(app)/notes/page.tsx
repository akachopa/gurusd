import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

export default async function NotesPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const notes = await prisma.studentNote.findMany({
    where: { teacherId: user.id, deletedAt: null },
    include: { student: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold text-navy">Catatan Murid</h1>
      <div className="grid gap-3">
        {notes.map((note) => (
          <Link key={note.id} href={`/students/${note.studentId}`} className="card p-4">
            <p className="font-bold">{note.student.name}</p>
            <p className="text-sm text-muted">{note.aspect} · {note.progressLabel}</p>
            <p className="mt-2 text-sm">{note.rawText}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
