# Cmon Competition!

Platform terpusat untuk menemukan, mempublikasikan, dan mendaftar perlombaan
(Game, Developer, Fisik) untuk Participant, Organizer, dan Admin.

Situs: https://cmon-competition.vercel.app

Proyek kelompok siswa XI C **SMK Telekomunikasi Tunas Harapan**
(Yayasan Tunas Harapan Semarang):

1. Felix Sutikno (XI C)
2. Roiyan Felix (XI C)
3. Abraham (XI C)
4. M. Rizal (XI C)

Halaman `/tentang` berisi tujuan proyek, tim pengembang, dan identitas sekolah.

## Status: Fase 0 — Fondasi

- Next.js 16 (App Router), TypeScript, Tailwind CSS v4 (konfigurasi native `@theme`, tanpa `tailwind.config.ts`)
- `proxy.ts` sebagai konvensi Next.js 16. Bukan otorisasi tunggal — pemeriksaan akses final di server dan Supabase RLS.
- Design token hitam, putih, dan electric lime di `src/app/globals.css`
- UI primitives: Button, Badge, Card, Container, Input, Skeleton, EmptyState
- Layout shell: SiteHeader (navigasi responsif) dan SiteFooter
- Root layout, halaman placeholder, `not-found`, dan `loading`

Fitur lomba, autentikasi, Supabase, serta dashboard per role masuk fase berikutnya.

## Perintah

```bash
npm run dev
npm run build
npm run lint
```
