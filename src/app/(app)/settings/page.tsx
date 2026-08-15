import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-extrabold text-navy">Pengaturan</h1>
      <Card>
        <h2 className="font-bold">Bahasa & tampilan</h2>
        <p className="mt-2 text-sm text-muted">Aplikasi memakai bahasa Indonesia yang sederhana. Mode gelap tidak diaktifkan agar tetap ramah di kelas.</p>
      </Card>
      <Card>
        <h2 className="font-bold">AI</h2>
        <p className="mt-2 text-sm text-muted">
          Provider diatur lewat environment <code>AI_PROVIDER</code>, <code>AI_MODEL</code>, dan <code>AI_API_KEY</code>.
          Tanpa API key, GuruSD AI tetap membuat materi terstruktur yang bisa diedit.
        </p>
      </Card>
      <Card>
        <h2 className="font-bold">Keamanan</h2>
        <p className="mt-2 text-sm text-muted">Data murid hanya terlihat oleh guru dan admin sekolah yang berwenang.</p>
      </Card>
    </div>
  );
}
