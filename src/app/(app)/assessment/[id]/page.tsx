import { notFound } from "next/navigation";
import { assessmentService } from "@/services/assessment-service";
import { masteryLabel } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { RemedialPanel } from "@/features/assessments/remedial-panel";

export default async function AssessmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const assessment = await assessmentService.get(id);
  if (!assessment) notFound();
  const analysis = assessmentService.analyze(assessment);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">{assessment.title}</h1>
        <p className="text-muted">{assessment.topic} · Kelas {assessment.classroom.name}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-4">
        <Card><p className="text-sm text-muted">Murid</p><p className="text-3xl font-extrabold">{analysis.total}</p></Card>
        <Card><p className="text-sm text-muted">Menguasai</p><p className="text-3xl font-extrabold text-green">{analysis.mastered}</p></Card>
        <Card><p className="text-sm text-muted">Perlu Latihan</p><p className="text-3xl font-extrabold text-yellow">{analysis.practice}</p></Card>
        <Card><p className="text-sm text-muted">Perlu Pendampingan</p><p className="text-3xl font-extrabold text-danger">{analysis.support}</p></Card>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Card>
          <h2 className="font-bold">GROUP A · Pengayaan</h2>
          <p className="mt-2 text-sm text-muted">Tantangan baru untuk siswa yang sudah paham.</p>
        </Card>
        <Card>
          <h2 className="font-bold">GROUP B · Latihan tambahan</h2>
          <p className="mt-2 text-sm text-muted">Soal setara dengan bimbingan singkat.</p>
        </Card>
        <Card>
          <h2 className="font-bold">GROUP C · Penjelasan ulang</h2>
          <p className="mt-2 text-sm text-muted">Contoh lebih konkret dan langkah lebih kecil.</p>
        </Card>
      </div>
      <div className="card overflow-x-auto p-4">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-muted">
              <th className="py-2">Murid</th>
              <th>Nilai</th>
              <th>Status</th>
              <th>Catatan</th>
            </tr>
          </thead>
          <tbody>
            {assessment.results.map((row) => (
              <tr key={row.id} className="border-t border-line">
                <td className="py-2 font-medium">{row.student.name}</td>
                <td>{row.score}</td>
                <td>{masteryLabel(row.masteryLevel)}</td>
                <td>{row.teacherNote ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <RemedialPanel
        topic={assessment.topic}
        students={assessment.results.map((r) => ({ name: r.student.name, level: r.masteryLevel }))}
      />
    </div>
  );
}
