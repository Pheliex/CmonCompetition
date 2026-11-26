import { NextResponse, type NextRequest } from "next/server";
import { getCompetitionBySlug } from "@/lib/data/competitions";

/**
 * Konvensi Next.js 16 (menggantikan middleware.ts).
 *
 * Fase 0: pass-through. Refresh sesi Supabase dan redirect kasar akan
 * ditambahkan pada Fase 2. Proxy BUKAN mekanisme otorisasi — pemeriksaan
 * akses final tetap berada di Server Component / Server Action dan Supabase RLS.
 *
 * Penambahan Fase 1: validasi slug kompetisi. Dengan Cache Components, shell
 * statis dikirim lebih dulu sehingga `notFound()` di dalam page menghasilkan
 * HTTP 200. Pengecekan di Proxy berjalan sebelum streaming dan dapat
 * mengembalikan 404 yang sesungguhnya.
 */
const notFoundDocument = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Kompetisi tidak ditemukan | Cmon Competition!</title>
<style>
  *{box-sizing:border-box}body{margin:0;background:#f6f7f8;color:#0b0f14;font-family:system-ui,-apple-system,Segoe UI,sans-serif}
  main{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center}
  .panel{max-width:480px}.code{display:inline-block;background:#d8ff3e;color:#0b0f14;padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:.12em}
  h1{font-size:28px;line-height:1.2;margin:20px 0 8px}p{color:#0b0f14a6;font-size:14px;line-height:1.6}
  a{display:inline-block;margin-top:24px;background:#0b0f14;color:#fff;text-decoration:none;padding:12px 20px;border-radius:8px;font-size:14px;font-weight:600}
</style>
</head>
<body>
<main><div class="panel">
<span class="code">404</span>
<h1>Kompetisi tidak ditemukan</h1>
<p>Tautan mungkin salah atau kompetisi sudah tidak tersedia.</p>
<a href="/competitions">Kembali ke katalog</a>
</div></main>
</body>
</html>`;

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const match = pathname.match(/^\/competitions\/([^/]+)\/?$/);

  if (match && !getCompetitionBySlug(decodeURIComponent(match[1]))) {
    return new Response(notFoundDocument, {
      status: 404,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
