import { NextResponse } from "next/server";
import { query } from "@/lib/server/db";
import { COOKIE, cookieOpts, getSesi, UMKM } from "@/lib/server/auth";

/* POST /api/auth/logout - hapus cookie sesi.
   Untuk akun UMKM, sesi_ver juga dinaikkan supaya salinan cookie
   (mis. tertinggal di perangkat lain) ikut tidak berlaku. */
export async function POST() {
  const sesi = await getSesi().catch(() => null);
  if (sesi && sesi.role === UMKM) {
    await query("UPDATE akun SET sesi_ver = sesi_ver + 1 WHERE id = $1", [sesi.akunId]);
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", { ...cookieOpts, maxAge: 0 });
  return res;
}
