import { notFound } from "next/navigation";
import { worksheetService } from "@/services/worksheet-service";
import { PrintActions } from "@/components/print-actions";
import { safeJsonParse } from "@/lib/utils";

export default async function WorksheetPrintPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const worksheet = await worksheetService.get(id);
  if (!worksheet) notFound();

  return (
    <div className="print-a4 mx-auto bg-white p-8">
      <PrintActions filename={worksheet.title} />
      <h1 className="text-center text-2xl font-extrabold">{worksheet.title}</h1>
      <p className="mt-4">Nama: ____________ &nbsp; Kelas: ____________</p>
      <div className="mt-6 space-y-4">
        {worksheet.questions.map((q) => {
          const options = safeJsonParse<string[]>(q.optionsJson, []);
          return (
            <div key={q.id}>
              <p>{q.prompt}</p>
              {options.map((opt) => <p key={opt}>○ {opt}</p>)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
