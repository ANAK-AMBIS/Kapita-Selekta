/* ============================================================
   Pertahanan CSRF tambahan di atas cookie SameSite=Lax:
   request API yang mengubah data (POST/PUT/PATCH/DELETE) wajib
   datang dari origin situs ini sendiri. Browser selalu mengirim
   header Origin untuk request lintas-situs, jadi form/fetch dari
   situs lain (termasuk subdomain saudara) ditolak di sini.
   ============================================================ */
import { NextResponse } from "next/server";

const AMAN = new Set(["GET", "HEAD", "OPTIONS"]);

export function middleware(req) {
  if (AMAN.has(req.method)) return NextResponse.next();
  const origin = req.headers.get("origin");
  if (origin) {
    let host;
    try { host = new URL(origin).host; } catch { host = null; }
    if (host && host === req.headers.get("host")) return NextResponse.next();
  } else {
    /* tanpa Origin: hanya izinkan bila Sec-Fetch-Site menyatakan same-origin
       (atau header itu tidak ada, mis. curl/alat lokal yang tidak membawa cookie browser) */
    const site = req.headers.get("sec-fetch-site");
    if (!site || site === "same-origin") return NextResponse.next();
  }
  return NextResponse.json({ error: "Permintaan ditolak (asal tidak dikenal)." }, { status: 403 });
}

export const config = { matcher: "/api/:path*" };
