# GuruSD AI

**Asisten Mengajar untuk Guru Sekolah Dasar**

> Dari topik menjadi kegiatan belajar siap mengajar dalam hitungan menit.

GuruSD AI membantu guru merencanakan, menjalankan, mengevaluasi, dan meningkatkan pembelajaran. AI adalah copilot — guru tetap memegang kendali.

Folder produksi: `/var/www/webservers_gurusd` (symlink ke repositori ini).

## Tech stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Auth.js (email/password, Google opsional)
- Prisma + SQLite (dev) / PostgreSQL (production)
- Zod, Lucide, Vitest
- PWA (manifest + service worker)

## Setup

```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Akun demo

| Peran | Email | Kata sandi |
| --- | --- | --- |
| Guru | rina@sdnusantara.sch.id | guru123 |
| Admin sekolah | kepala@sdnusantara.sch.id | guru123 |
| Super admin | admin@gurusd.ai | admin123 |

## Environment

Lihat `.env.example`.

- `DATABASE_URL` — SQLite: `file:./prisma/dev.db`
- `AUTH_SECRET` — wajib, minimal 32 karakter
- `AI_PROVIDER`, `AI_MODEL`, `AI_API_KEY` — kosongkan API key untuk memakai fallback lokal

Tanpa `AI_API_KEY`, aplikasi tetap menghasilkan materi terstruktur yang dapat diedit guru.

## Database

```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

Production PostgreSQL:

1. Ubah `provider` di `prisma/schema.prisma` menjadi `postgresql`
2. Set `DATABASE_URL` ke connection string PostgreSQL
3. Jalankan `npx prisma db push` atau `npx prisma migrate deploy`

Dokumentasi: `DATABASE.md`, `ARCHITECTURE.md`, `AI.md`, `PLAN.md`.

## Development

```bash
npm run dev
npm run lint
npm run typecheck
npm test
```

## Production build

```bash
npm run build
npm run start
```

Deploy ke `/var/www/webservers_gurusd`, lalu jalankan process manager (systemd/pm2) dengan `npm run start`.

## Alur utama

Login → Dashboard → Siapkan Materi → Generate AI → Edit → Mode Mengajar → Assessment → Remedial.

Target: **Time to First Lesson < 5 menit**.
