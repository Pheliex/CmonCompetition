# Cmon Competition!

Platform terpusat untuk menemukan, mempublikasikan, dan mendaftar perlombaan
(Game, Developer, Fisik) untuk Participant, Organizer, dan Admin.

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
