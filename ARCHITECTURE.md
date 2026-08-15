# GuruSD AI — Architecture

## Ringkasan

GuruSD AI adalah aplikasi full-stack multi-tenant. Setiap sekolah adalah tenant. Data operasional selalu di-scope dengan `schoolId`.

```text
Platform
 └── School
     ├── Admin
     ├── Teachers
     ├── Classes
     └── Students
```

## Stack

| Layer | Teknologi |
| --- | --- |
| App | Next.js App Router + TypeScript |
| UI | Tailwind CSS 4, Lucide, Plus Jakarta Sans |
| Auth | Auth.js (credentials + Google) |
| ORM | Prisma |
| DB (dev/demo) | SQLite (`prisma/dev.db`) |
| DB (production) | PostgreSQL — ganti `provider` di `prisma/schema.prisma` |
| AI | Adapter `AIProvider` |
| Validasi | Zod |
| Test | Vitest |

## Folder

```text
src/
  app/                 # routes, layouts, API
  components/          # UI + layout
  features/            # modul fitur
  lib/                 # auth, db, ai, permissions, validation
  services/            # business logic
  repositories/        # akses data
  types/               # shared types
  hooks/               # client hooks
prisma/
  schema.prisma
  seed.ts
```

## Request flow

```text
UI (Server Component / Client)
        ↓
Server Action atau Route Handler
        ↓
Permission check (RBAC + school scope)
        ↓
Service
        ↓
Repository / Prisma
        ↓
AIProvider (jika generasi AI)
```

Logic bisnis **tidak** diletakkan di page component.

## Auth & RBAC

Role:

- `SUPER_ADMIN` — platform
- `SCHOOL_ADMIN` — satu sekolah
- `TEACHER` — kelas yang diampu

`src/lib/permissions/index.ts` adalah sumber kebenaran otorisasi.

## AI

```text
PromptService → AIService → AIProvider
```

Provider dipilih dari `AI_PROVIDER`. Jika tidak ada API key, `LocalFallbackProvider` menghasilkan materi terstruktur yang tetap dapat diedit guru.

Lihat `AI.md`.

## Multi-tenant

Semua query data sekolah memfilter `schoolId` dari session. Guru hanya melihat kelas yang terhubung melalui `classroom_teachers`.

## Subscription-ready

Tabel `plans` dan `subscriptions` sudah ada. Free plan membatasi generasi AI per bulan. Paywall tidak ditampilkan di onboarding.

## PWA

- `public/manifest.json`
- `public/sw.js`
- ikon di `public/icons`
- registrasi service worker di layout
