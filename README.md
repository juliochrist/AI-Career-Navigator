# AI Career Navigator

Temukan arah karier terbaikmu dari data jawabanmu.

AI Career Navigator adalah MVP SaaS asesmen karier berbasis rule-based scoring. Versi ini tidak memakai OpenAI API atau paid AI API apa pun, tetapi struktur service sudah disiapkan agar laporan berbasis AI bisa ditambahkan nanti.

## Fitur

- Landing page Bahasa Indonesia
- Supabase Auth: daftar, masuk, keluar
- Protected dashboard
- Tes karier multi-step 30 pertanyaan
- Pertanyaan multiple choice dan skala 1-5
- Rule-based scoring untuk 10 jalur karier
- Top 3 career match dengan persentase
- Ringkasan kekuatan, area pengembangan, skill, roadmap, proyek portofolio, job title, dan jurusan
- Simpan hasil ke Supabase
- Riwayat hasil dan detail hasil
- Light/dark mode
- Mobile-first responsive SaaS UI

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style primitives
- Supabase Auth dan Database
- `@supabase/ssr`
- Lucide React
- Vercel-ready

## Instalasi

```bash
npm install
```

## Environment Variables

Salin `.env.example` ke `.env.local`.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Supabase Setup

1. Buat project Supabase.
2. Buka SQL Editor.
3. Jalankan isi `supabase/schema.sql`.
4. Aktifkan email/password signup di Authentication.
5. Tambahkan URL lokal dan produksi ke Supabase Auth redirect allow list.

## Run Locally

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

## Struktur Penting

```text
app/
  (auth)/login
  (auth)/register
  dashboard
  dashboard/assessment
  dashboard/history
  dashboard/results/[id]
components/
  QuestionCard.tsx
  ProgressBar.tsx
  CareerMatchCard.tsx
  ResultSummary.tsx
  RoadmapCard.tsx
  DashboardLayout.tsx
  ThemeToggle.tsx
data/
  careerDatabase.ts
  questions.ts
services/
  scoringService.ts
  aiReportService.ts
supabase/
  schema.sql
```
