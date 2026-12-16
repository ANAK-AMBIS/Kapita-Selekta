/* Migrasi data lokal (PGlite) -> PostgreSQL Neon.
   - buat skema (sama seperti lib/server/db.js)
   - salin semua baris umkm & iuran apa adanya (id dipertahankan)
   - setel ulang sequence id
   Jalankan: node scripts/migrasi-neon.cjs            (salin)
             node scripts/migrasi-neon.cjs --dry-run  (hanya hitung)
*/
const fs = require("node:fs");
const path = require("node:path");

const DRY = process.argv.includes("--dry-run");

/* ambil DATABASE_URL dari .env.local bila belum ada di environment */
function envLocal() {
  const f = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(f)) return;
  for (const baris of fs.readFileSync(f, "utf8").split(/\r?\n/)) {
    const m = baris.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
envLocal();

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS umkm (
     id         SERIAL PRIMARY KEY,
     nama       TEXT NOT NULL,
     pemilik    TEXT,
     kategori   TEXT NOT NULL,
     rt         TEXT NOT NULL,
     lokasi     TEXT,
     deskripsi  TEXT,
     produk     TEXT,
     jam        TEXT,
     telepon    TEXT,
     foto       TEXT,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
   )`,
  `CREATE TABLE IF NOT EXISTS iuran (
     umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
     bulan   CHAR(7) NOT NULL,
     nominal INTEGER NOT NULL CHECK (nominal > 0),
     PRIMARY KEY (umkm_id, bulan)
   )`,
  `ALTER TABLE umkm ADD COLUMN IF NOT EXISTS galeri JSONB NOT NULL DEFAULT '[]'::jsonb`,
  `ALTER TABLE umkm ADD COLUMN IF NOT EXISTS maps_url TEXT`,
  `ALTER TABLE umkm ADD COLUMN IF NOT EXISTS lat DOUBLE PRECISION`,
  `ALTER TABLE umkm ADD COLUMN IF NOT EXISTS lng DOUBLE PRECISION`,
  `ALTER TABLE umkm ADD COLUMN IF NOT EXISTS produk_aktif BOOLEAN NOT NULL DEFAULT false`,
  `ALTER TABLE umkm ADD COLUMN IF NOT EXISTS katalog JSONB NOT NULL DEFAULT '[]'::jsonb`,
  /* akun role "umkm" (satu per UMKM). Ikut disalin supaya reset sandi
     tidak perlu diulang setelah pindah database. */
  `CREATE TABLE IF NOT EXISTS akun (
     id         SERIAL PRIMARY KEY,
     umkm_id    INTEGER NOT NULL UNIQUE REFERENCES umkm(id) ON DELETE CASCADE,
     username   TEXT NOT NULL UNIQUE,
     pass_hash  TEXT NOT NULL,
     aktif      BOOLEAN NOT NULL DEFAULT true,
     sesi_ver   INTEGER NOT NULL DEFAULT 1,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
   )`,
];

(async () => {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL belum diisi (.env.local).");

  /* ---- sumber: PGlite lokal ---- */
  const { PGlite } = await import("@electric-sql/pglite");
  const lokal = new PGlite(process.env.PGLITE_DIR || "./.data/pglite");
  const umkm = (await lokal.query("SELECT * FROM umkm ORDER BY id")).rows;
  const iuran = (await lokal.query("SELECT * FROM iuran ORDER BY umkm_id, bulan")).rows;
  /* database lokal lama belum punya tabel akun */
  let akun = [];
  try {
    akun = (await lokal.query("SELECT * FROM akun ORDER BY id")).rows;
  } catch {
    console.log("catatan: tabel akun belum ada di sumber, dilewati.");
  }
  await lokal.close();
  console.log(`sumber: ${umkm.length} UMKM, ${iuran.length} catatan iuran, ${akun.length} akun`);

  if (DRY) {
    console.log(JSON.stringify(umkm.map((u) => ({ id: u.id, nama: u.nama })), null, 1));
    return;
  }

  /* ---- tujuan: Neon ---- */
  const { Pool } = await import("pg");
  const url = process.env.DATABASE_URL;
  const pool = new Pool({
    connectionString: url,
    ssl: (() => { try { return ["localhost", "127.0.0.1", "::1", "[::1]"].includes(new URL(url).hostname); } catch { return false; } })() ? false : { rejectUnauthorized: process.env.DATABASE_SSL_NO_VERIFY !== "1" },
  });
  const q = (text, params) => pool.query(text, params).then((r) => r.rows);

  for (const s of SCHEMA) await q(s);

  /* tabel tujuan dikosongkan supaya hasil migrasi = sumber (idempoten).
     akun ikut dikosongkan: tanpa ini FK umkm akan menghapusnya lewat CASCADE. */
  await q("TRUNCATE akun, iuran, umkm RESTART IDENTITY CASCADE");

  for (const u of umkm) {
    await q(
      `INSERT INTO umkm (id, nama, pemilik, kategori, rt, lokasi, deskripsi, produk, jam, telepon, foto, galeri, maps_url, lat, lng, created_at, produk_aktif, katalog)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12::jsonb,$13,$14,$15,$16,$17,$18::jsonb)`,
      [
        u.id, u.nama, u.pemilik, u.kategori, u.rt, u.lokasi, u.deskripsi, u.produk, u.jam, u.telepon,
        u.foto, JSON.stringify(u.galeri || []), u.maps_url, u.lat, u.lng, u.created_at,
        u.produk_aktif === true, JSON.stringify(u.katalog || []),
      ]
    );
  }
  for (const i of iuran) {
    await q("INSERT INTO iuran (umkm_id, bulan, nominal) VALUES ($1,$2,$3)", [i.umkm_id, i.bulan, i.nominal]);
  }
  for (const a of akun) {
    await q(
      `INSERT INTO akun (id, umkm_id, username, pass_hash, aktif, sesi_ver, created_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [a.id, a.umkm_id, a.username, a.pass_hash, a.aktif, a.sesi_ver, a.created_at]
    );
  }
  await q("SELECT setval(pg_get_serial_sequence('umkm','id'), COALESCE((SELECT max(id) FROM umkm), 1))");
  if (akun.length) {
    await q("SELECT setval(pg_get_serial_sequence('akun','id'), (SELECT max(id) FROM akun))");
  }

  const cek = await q("SELECT count(*)::int AS n FROM umkm");
  const cekI = await q("SELECT count(*)::int AS n FROM iuran");
  const cekA = await q("SELECT count(*)::int AS n FROM akun");
  console.log(`selesai: ${cek[0].n} UMKM, ${cekI[0].n} catatan iuran, ${cekA[0].n} akun di Neon`);
  await pool.end();
})().catch((e) => {
  console.error("GAGAL:", e.message);
  process.exit(1);
});
