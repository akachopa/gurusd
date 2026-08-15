# GuruSD AI Development Plan

## Product Overview

GuruSD AI adalah **AI Teaching Assistant** untuk guru Sekolah Dasar. Produk ini membantu guru merencanakan, menjalankan, mengevaluasi, dan meningkatkan pembelajaran — bukan menggantikan guru.

Tagline: *Dari topik menjadi kegiatan belajar siap mengajar dalam hitungan menit.*

Core loop:

```text
RENCANAKAN → AJARKAN → UKUR → PAHAMI → TINGKATKAN
```

Target Time to First Lesson: **< 5 menit**.

## Architecture

- **Full-stack:** Next.js (App Router) + TypeScript
- **UI:** Tailwind CSS, design system internal, Lucide Icons, Plus Jakarta Sans
- **Auth:** Auth.js (credentials + Google siap pakai)
- **DB:** Prisma ORM, SQLite untuk development/demo, PostgreSQL untuk production
- **AI:** Adapter `AIProvider` (OpenAI default, fallback lokal jika tanpa API key)
- **Validasi:** Zod
- **PDF:** Generator server-side berbasis HTML print
- **PWA:** Manifest + service worker
- **Multi-tenant:** Setiap data operasional memiliki `schoolId` dan di-scope ketat

Lihat `ARCHITECTURE.md`.

## Database

Skema lengkap di `DATABASE.md` dan `prisma/schema.prisma`.

Entitas inti: School, AcademicYear, Classroom, Teacher, Student, Subject, LessonPlan, LessonStep, Worksheet, Quiz, Assessment, StudentNote, ParentMessage, Library, AI templates, Subscription.

## Authentication

- Email + password (wajib untuk MVP)
- Google OAuth (aktif jika `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` diisi)
- Role: `SUPER_ADMIN`, `SCHOOL_ADMIN`, `TEACHER`
- Session JWT via Auth.js
- Onboarding singkat setelah register

## Design System

- Primary: Deep Blue `#1E4B8E` / `#4A90E2`
- Secondary: Fresh Green `#3D9B6A` / `#7ED321`
- Accent: Warm Yellow `#F5A623`
- Background: `#F8FAFC`
- Radius 12–16px, shadow ringan, kartu modular
- Bahasa Indonesia sederhana, ramah guru

## Phase 1 — Core

- Autentikasi, sekolah, guru, kelas, siswa, dashboard

## Phase 2 — AI Teaching

- Teaching Planner, Explain for Kids, Lesson Editor, Mode Mengajar

## Phase 3 — Content

- Activity Generator, Worksheet, Quiz, Library, Bank Materi

## Phase 4 — Student Intelligence

- Assessment, analisis, remedial, pengayaan, progress, catatan murid

## Phase 5 — Communication

- Pesan orang tua, notifikasi in-app, ekspor PDF

## AI Integration

- `AIProvider` interface + OpenAI adapter + LocalFallback adapter
- Prompt templates di database (`ai_prompt_templates`)
- Structured JSON + validasi Zod + retry/repair
- Moderasi konten pendidikan anak

## Testing

- Unit: schema AI, RBAC, mastery grouping
- Integration: service lesson/assessment
- E2E critical path (Playwright): login → lesson → teach → worksheet → quiz → assessment

## Deployment

- Folder produksi: `/var/www/webservers_gurusd`
- Build: `npm run build`
- Start: `npm run start`
- Environment: lihat `.env.example`

## Security

- RBAC + school scoping
- Validasi Zod di setiap action
- Password di-hash (bcrypt)
- Soft delete data penting
- Audit log + usage log
- Rate limit sederhana pada endpoint AI

## Future Roadmap

- Live quiz realtime (arsitektur room code sudah disiapkan)
- WhatsApp parent messaging
- Multi-provider AI (Gemini, Claude, DeepSeek, OpenRouter)
- Pembayaran subscription
- Offline teaching pack
