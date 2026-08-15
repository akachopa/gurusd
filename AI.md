# GuruSD AI — AI Architecture

## Prinsip

AI adalah **teaching copilot**. Guru selalu dapat mengedit, regenerate, menyimpan, atau menolak output.

## Adapter

```ts
interface AIProvider {
  generateText(input: AIInput): Promise<AIResponse>
  generateStructured<T>(input: AIInput, schema: ZodType<T>): Promise<T>
}
```

Provider awal:

- `openai` — Chat Completions JSON
- `local` — fallback terstruktur jika `AI_API_KEY` kosong

Siap ditambah: Gemini, Claude, DeepSeek, OpenRouter.

## Environment

```env
AI_PROVIDER=openai
AI_MODEL=gpt-4o-mini
AI_API_KEY=
```

## Structured output

Generasi utama memakai JSON + validasi Zod:

- Teaching Plan
- Explain for Kids
- Activity
- Worksheet
- Quiz
- Assessment analysis
- Remedial / Enrichment
- Student note
- Parent message

Jika parsing gagal: retry → repair → pesan ramah ke guru.

## Prompt templates

Disimpan di `ai_prompt_templates` dan dilayani `PromptService`.

Key:

- `TEACHING_PLAN`
- `EXPLAIN_KIDS`
- `ACTIVITY_GENERATOR`
- `WORKSHEET`
- `QUIZ`
- `ASSESSMENT_ANALYSIS`
- `REMEDIAL`
- `ENRICHMENT`
- `STUDENT_NOTE`
- `PARENT_MESSAGE`
- `BORED_CLASS`
- `AI_TEACHER_CHAT`

Komponen UI **tidak** menyimpan prompt panjang.

## Safety

Setiap request menyertakan system prompt aman untuk pendidikan anak:

- tanpa kekerasan, konten dewasa, atau diskriminasi
- bahasa positif, mendidik, sesuai usia
- filter kata kasar pada input/output

## Usage

Setiap generasi dicatat di `ai_generations` dan `usage_logs` untuk kuota Free plan dan dashboard admin.
