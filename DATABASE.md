# GuruSD AI — Database

## Strategi

- **Development / demo:** SQLite (`file:./prisma/dev.db`) agar aplikasi langsung jalan tanpa instal PostgreSQL.
- **Production:** PostgreSQL. Ubah `provider` di `prisma/schema.prisma` menjadi `postgresql` dan set `DATABASE_URL`.

Semua ID memakai UUID/CUID. Data penting memakai soft delete (`deletedAt`).

## Relasi utama

```text
School 1—* AcademicYear 1—* Semester
School 1—* Classroom 1—* ClassroomStudent *—1 Student
School 1—* User (via SchoolUser)
Classroom *—* Teacher (ClassroomTeacher)
LessonPlan *—1 Classroom, Subject, Teacher
LessonPlan 1—* LessonStep
Assessment 1—* AssessmentResult *—1 Student
```

## Tabel

| Tabel | Fungsi |
| --- | --- |
| users | Akun + role |
| accounts / sessions / verification_tokens | Auth.js |
| schools | Tenant |
| school_users | Relasi user–sekolah |
| academic_years, semesters | Tahun ajaran |
| classrooms, classroom_teachers, classroom_students | Kelas |
| students | Data murid |
| subjects, curriculum_topics | Kurikulum fleksibel |
| lesson_plans, lesson_steps | Sesi pembelajaran |
| teacher_materials | Materi guru |
| activities | Game & aktivitas |
| worksheets, worksheet_questions | Lembar kerja |
| quizzes, quiz_questions | Kuis |
| quiz_sessions, quiz_participants, quiz_answers | Live quiz |
| assessments, assessment_results | Asesmen |
| student_progress | Agregat pemahaman |
| student_notes | Catatan guru |
| parent_messages | Pesan orang tua |
| ai_generations, ai_prompt_templates | AI |
| libraries, library_items | Library & bank materi |
| subscriptions, plans | Subscription-ready |
| usage_logs, audit_logs | Usage & audit |
| notifications | In-app notification |

## Perintah

```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

## Keamanan data

- Data murid (nama orang tua, nomor HP) hanya untuk role berwenang di sekolah yang sama.
- Query selalu memfilter `schoolId` dan `deletedAt`.
