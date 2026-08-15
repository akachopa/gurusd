import { notFound } from "next/navigation";
import Link from "next/link";
import { worksheetService } from "@/services/worksheet-service";
import { Button } from "@/components/ui/button";
import { ShareLink } from "@/components/share-link";
import { safeJsonParse } from "@/lib/utils";

export default async function WorksheetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const worksheet = await worksheetService.get(id);
  if (!worksheet) notFound();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div>
          <h1 className="text-3xl font-extrabold text-navy">{worksheet.title}</h1>
          <p className="text-muted">{worksheet.subject} · {worksheet.topic}</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/worksheets/${worksheet.id}/print`}><Button>Cetak / Download PDF</Button></Link>
          <ShareLink path={`/worksheets/${worksheet.id}`} />
        </div>
      </div>
      <div className="card print-a4 space-y-4 p-6">
        <p className="text-sm text-muted">Nama: ____________  Kelas: ____________</p>
        {worksheet.questions.map((q) => {
          const options = safeJsonParse<string[]>(q.optionsJson, []);
          return (
            <div key={q.id}>
              <p className="font-medium">{q.prompt}</p>
              {options.map((opt) => (
                <p key={opt} className="ml-4">○ {opt}</p>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
