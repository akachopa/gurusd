const BLOCKED = [
  "bunuh",
  "pembunuhan",
  "seks",
  "porno",
  "nude",
  "narkoba",
  "sabu",
  "minuman keras",
  "bunuh diri",
  "bom",
  "teror",
  "rasis",
  "cabul",
];

export function containsUnsafeContent(text: string) {
  const lower = text.toLowerCase();
  return BLOCKED.some((word) => lower.includes(word));
}

export const SAFETY_SYSTEM = `Anda adalah asisten mengajar untuk guru Sekolah Dasar di Indonesia.
Gunakan bahasa Indonesia yang sederhana, ramah, positif, dan mendidik.
Konten harus aman untuk anak usia 6–12 tahun.
Jangan menghasilkan kekerasan, konten dewasa, diskriminasi, atau instruksi berbahaya.
AI hanya merekomendasikan. Guru tetap memegang kendali.
Fokus pada kegiatan belajar nyata di kelas, tidak selalu bergantung pada layar.
Jika diminta hal yang tidak pantas, tolak dengan sopan dan tawarkan alternatif edukatif.`;

export function assertSafePrompt(text: string) {
  if (containsUnsafeContent(text)) {
    throw new Error("Topik ini belum aman untuk pembelajaran anak. Coba gunakan topik lain.");
  }
}
