/* ============================================================
   Pembatas percobaan login sederhana (di memori proses).
   Per pasangan (IP, username): maksimal 10 gagal per 15 menit.
   Tidak sempurna di hosting serverless (tiap instance punya
   hitungan sendiri), tapi cukup memperlambat tebak-sandi.
   Kuncinya IP + username, sehingga:
   - orang lain tidak bisa mengunci akun admin dari IP-nya sendiri
     (IP pemilik akun tetap bisa login), dan
   - bila tidak ada proxy yang memberi IP, semua pengunjung tidak
     berbagi satu hitungan yang bisa dihabiskan satu penyerang.
   ============================================================ */

const JENDELA = 15 * 60 * 1000;
const MAKS_GAGAL = 10;
const catatan = (globalThis.__batasLogin ??= new Map());

/* IP dari header proxy hosting (Vercel mengisi x-real-ip / x-forwarded-for sendiri) */
export function kunciLogin(req, username) {
  const xff = req.headers.get("x-forwarded-for");
  const ip = (req.headers.get("x-real-ip") || (xff ? xff.split(",")[0] : "") || "?").trim().slice(0, 64);
  return ip + "|" + String(username || "").slice(0, 64);
}

const MAKS_ENTRI = 10000;
function bersihkan(now) {
  if (catatan.size < 5000) return;
  for (const [k, v] of catatan) if (v.sampai <= now) catatan.delete(k);
  /* batas keras: buang entri tertua (Map menyimpan urutan sisip) */
  for (const k of catatan.keys()) {
    if (catatan.size < MAKS_ENTRI) break;
    catatan.delete(k);
  }
}

/* sisa detik sebelum boleh mencoba lagi, atau 0 */
export function terkunci(ip) {
  const v = catatan.get(ip);
  const now = Date.now();
  if (!v || v.sampai <= now) return 0;
  return v.n >= MAKS_GAGAL ? Math.ceil((v.sampai - now) / 1000) : 0;
}

export function catatGagal(ip) {
  const now = Date.now();
  bersihkan(now);
  const v = catatan.get(ip);
  if (!v || v.sampai <= now) catatan.set(ip, { n: 1, sampai: now + JENDELA });
  else v.n += 1;
}

export function hapusCatatan(ip) {
  catatan.delete(ip);
}
