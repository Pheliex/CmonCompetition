import { NextResponse } from "next/server";

/**
 * Konvensi Next.js 16 (menggantikan middleware.ts).
 *
 * Fase 0: pass-through. Refresh sesi Supabase dan redirect kasar akan
 * ditambahkan pada Fase 2. Proxy BUKAN mekanisme otorisasi — pemeriksaan
 * akses final tetap berada di Server Component / Server Action dan Supabase RLS.
 */
export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
