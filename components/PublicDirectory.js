"use client";

import { useEffect, useRef, useState } from "react";
import { useDebounce } from "@/lib/useDebounce";
import { KATEGORI } from "@/data/umkm";
import { RTS, rtOf } from "@/lib/umkm";
import PublicNavbar from "@/components/PublicNavbar";
import UmkmCard from "@/components/UmkmCard";
import PublicFooter from "@/components/PublicFooter";
import JoinCta from "@/components/JoinCta";
import { CONTAINER, FOKUS_HIJAU } from "@/components/kelas";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, FilterHorizontalIcon } from "@hugeicons/core-free-icons";

/* ============================================================
   Direktori UMKM publik - bisa diakses tanpa login.
   Data diambil dari database di server (app/page.js) lalu
   disaring di browser.
   ============================================================ */

const BAYANG_TEKS = "text-shadow-[0_1px_14px_rgba(0,0,0,0.45)]";

/* pilihan kategori / RT di panel filter */
const opsiFilter = (aktif) =>
  "py-2 px-3.5 rounded-full border text-[14px] leading-[normal] font-semibold cursor-pointer " +
  "transition-[background,border-color,color] duration-150 ease-[ease] " +
  (aktif
    ? "bg-green border-green text-white"
    : "bg-white border-line text-ink hover:border-green hover:text-green-dark hover:bg-green-light");

/* tombol nomor halaman */
const tombolHalaman = (aktif) =>
  "min-w-10 h-10 px-3 rounded-full border text-[14px] font-semibold cursor-pointer " +
  "transition-[background,color,border-color] duration-200 ease-[ease] disabled:opacity-40 disabled:cursor-not-allowed " +
  (aktif
    ? "bg-green border-green text-white"
    : "bg-white border-line text-ink enabled:hover:border-green enabled:hover:text-green-dark");

const KUNCI_SIMPAN = "direktori-umkm";

/* daftar nomor halaman ringkas: 3 halaman pertama, 3 terakhir, dan
   tetangga halaman aktif, mis. 1 2 3 … 32 33 34 atau
   1 2 3 … 14 15 16 … 32 33 34 ("…" = elipsis) */
function nomorHalaman(hal, total) {
  const set = new Set([1, 2, 3, total - 2, total - 1, total, hal - 1, hal, hal + 1]);
  const nomor = [...set].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const hasil = [];
  nomor.forEach((p, i) => {
    const sebelum = nomor[i - 1];
    if (i > 0 && p - sebelum === 2) hasil.push(p - 1); // celah 1 halaman: tampilkan saja
    else if (i > 0 && p - sebelum > 2) hasil.push("…");
    hasil.push(p);
  });
  return hasil;
}

export default function PublicDirectory({ data }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");
  const [rt, setRt] = useState("Semua");
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef(null);

  /* tutup panel filter saat klik di luar atau tekan Escape */
  useEffect(() => {
    if (!filterOpen) return;
    const onDown = (e) => { if (filterRef.current && !filterRef.current.contains(e.target)) setFilterOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setFilterOpen(false); };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); window.removeEventListener("keydown", onKey); };
  }, [filterOpen]);

  const nAktif = (cat !== "Semua" ? 1 : 0) + (rt !== "Semua" ? 1 : 0);

  const qDebounced = useDebounce(q, 300);
  const qu = qDebounced.trim().toLowerCase();
  const cocok = data.filter((d) => {
    const okCat = cat === "Semua" || d.kategori === cat;
    const okRt = rt === "Semua" || rtOf(d) === rt;
    const okQ =
      !qu ||
      d.nama.toLowerCase().includes(qu) ||
      (d.pemilik || "").toLowerCase().includes(qu) ||
      (d.lokasi || "").toLowerCase().includes(qu);
    return okCat && okRt && okQ;
  });

  /* pagination: 6 per halaman, kembali ke hal. 1 saat filter berubah */
  const PER_PAGE = 6;
  const [page, setPage] = useState(1);

  /* pulihkan pencarian, filter & halaman terakhir (mis. setelah buka
     detail UMKM lalu tekan back). Disimpan di sessionStorage. */
  const simpanan = useRef(null);
  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(KUNCI_SIMPAN));
      if (s) {
        simpanan.current = { ...s, y: Number(sessionStorage.getItem(KUNCI_SIMPAN + "-y")) || 0 };
        setQ(s.q || "");
        setCat(s.cat || "Semua");
        setRt(s.rt || "Semua");
      }
    } catch {}
  }, []);

  /* catat posisi gulir setiap kali halaman digulir */
  useEffect(() => {
    const onScroll = () => sessionStorage.setItem(KUNCI_SIMPAN + "-y", String(Math.round(window.scrollY)));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [siap, setSiap] = useState(false); // true setelah pemulihan selesai
  const kunciLalu = useRef(null);
  useEffect(() => {
    const k = JSON.stringify([qu, cat, rt]);
    const s = simpanan.current;
    if (s && k === JSON.stringify([s.qu, s.cat, s.rt])) {
      simpanan.current = null;
      setPage(s.page || 1);
      setSiap(true);
      /* kembalikan posisi gulir persis; "instant" karena html di
         globals.css memakai scroll-behavior smooth */
      setTimeout(() => window.scrollTo({ top: s.y, behavior: "instant" }), 0);
    } else if (!s) {
      if (kunciLalu.current !== null && kunciLalu.current !== k) setPage(1);
      setSiap(true);
    }
    kunciLalu.current = k;
  }, [qu, cat, rt]);

  const totalPage = Math.max(1, Math.ceil(cocok.length / PER_PAGE));
  const hal = Math.min(page, totalPage);

  useEffect(() => {
    if (!siap) return; // jangan timpa sebelum selesai dipulihkan
    sessionStorage.setItem(KUNCI_SIMPAN, JSON.stringify({ q, qu, cat, rt, page: hal }));
  }, [siap, q, qu, cat, rt, hal]);
  const tampil = cocok.slice((hal - 1) * PER_PAGE, hal * PER_PAGE);
  const goto = (p) => {
    setPage(p);
    document.getElementById("direktori")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-page">
      <PublicNavbar />
      {/* Section 1: hero layar penuh dengan foto latar (ganti file public/img/hero-bg.jpg) */}
      <section
        className={
          "relative min-h-svh flex flex-col text-white " +
          "[background:linear-gradient(180deg,rgba(8,30,20,0.55)_0%,rgba(8,30,20,0.28)_40%,rgba(8,30,20,0.18)_70%,rgba(8,30,20,0)_100%),url(/img/hero-bg.jpg)_center/cover_no-repeat] " +
          /* fade halus dari hero ke section 2 */
          "after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:z-0 after:pointer-events-none " +
          "after:h-[340px] max-[640px]:after:h-[220px] " +
          "after:bg-[linear-gradient(180deg,rgba(246,248,247,0)_0%,rgba(246,248,247,0.04)_12%,rgba(246,248,247,0.12)_24%,rgba(246,248,247,0.25)_36%,rgba(246,248,247,0.42)_48%,rgba(246,248,247,0.6)_60%,rgba(246,248,247,0.76)_72%,rgba(246,248,247,0.89)_84%,rgba(246,248,247,0.97)_93%,#F6F8F7_100%)]"
        }
      >
        <div
          className={
            CONTAINER +
            " relative z-[1] flex-1 flex flex-col items-center justify-center text-center gap-[22px] pt-[72px] pb-[72px] max-[640px]:pb-12"
          }
        >
          <h1
            className={
              "text-[64px] font-extrabold tracking-[-1.5px] leading-[1.08] text-shadow-[0_2px_24px_rgba(0,0,0,0.35)] " +
              "max-[640px]:text-[36px] max-[640px]:tracking-[-0.8px]"
            }
          >
            Dukung usaha warga,<br />tumbuh bersama Dusun 6
          </h1>
          <p className={"text-[18px] max-w-[620px] text-[rgba(255,255,255,0.92)] max-[640px]:text-[15px] " + BAYANG_TEKS}>
            Direktori UMKM Dusun 6, Desa Way Huwi, Jati Agung, Lampung Selatan:
            kuliner, sembako, kerajinan, hingga jasa milik tetangga sekitar Anda.
          </p>
          <div className="flex gap-12 mt-7 max-[640px]:gap-7">
            {[
              [data.length, "UMKM terdata"],
              [new Set(data.map((d) => d.kategori)).size, "Kategori usaha"],
              [RTS.length, "RT di Dusun 6"],
            ].map(([angka, label], i) => (
              <div
                key={label}
                className={
                  "flex flex-col items-center" +
                  (i > 0 ? " border-l border-[rgba(255,255,255,0.45)] pl-12 max-[640px]:pl-7" : "")
                }
              >
                <b className={"text-[30px] font-extrabold text-white leading-[1.2] max-[640px]:text-[24px] " + BAYANG_TEKS}>{angka}</b>
                <span className={"text-[13px] text-[rgba(255,255,255,0.85)] " + BAYANG_TEKS}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: pencarian + daftar */}
      <main id="direktori" className={CONTAINER + " pt-10 pb-24 max-[640px]:pt-6 max-[640px]:pb-16 bg-page"}>
        <div className="flex flex-col items-center text-center gap-2.5 max-w-[640px] mx-auto mb-10">
          <h2 className="text-[44px] font-extrabold leading-[1.1] tracking-[-0.03em] max-[640px]:text-[30px]">
            Temukan usaha di sekitar Anda
          </h2>
          <p className="text-[16px] text-muted">Cari berdasarkan nama usaha, pemilik, lokasi, kategori, atau RT.</p>
        </div>

        <div className="flex justify-center items-center gap-3 mb-8">
          <label
            className={
              "flex-1 flex items-center gap-3 w-[min(560px,100%)] h-[58px] m-0 pt-2 pr-2 pb-2 pl-[22px] max-[640px]:min-w-0 " +
              "bg-white border border-line rounded-full shadow-[0_10px_30px_rgba(23,36,29,0.08)] " +
              "transition-[box-shadow,border-color] duration-150 ease-[ease] " +
              "focus-within:border-green focus-within:shadow-[0_10px_30px_rgba(22,155,98,0.18)]"
            }
          >
            <input
              className="flex-1 min-w-0 border-none outline-none bg-transparent text-[15px] text-ink placeholder:text-muted"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari nama usaha, pemilik, atau lokasi..."
              aria-label="Cari UMKM"
            />
            <span className="inline-flex items-center justify-center flex-none w-10 h-10 rounded-full bg-green text-white" aria-hidden="true">
              <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={2} />
            </span>
          </label>
          <div className="relative flex-none" ref={filterRef}>
            <button
              className={
                "inline-flex items-center gap-2 h-[58px] min-h-0 px-5 max-[640px]:px-3.5 rounded-full border bg-white " +
                "text-[15px] leading-[normal] font-bold cursor-pointer shadow-[0_10px_30px_rgba(23,36,29,0.08)] " +
                "transition-[border-color,color,background] duration-150 ease-[ease] hover:border-green hover:text-green-dark " +
                FOKUS_HIJAU +
                (filterOpen || nAktif ? " border-green text-green-dark" : " border-line text-ink")
              }
              onClick={() => setFilterOpen((o) => !o)}
              aria-expanded={filterOpen}
              aria-haspopup="true"
            >
              <HugeiconsIcon icon={FilterHorizontalIcon} size={18} strokeWidth={2} aria-hidden="true" />
              Filter
              {nAktif > 0 && (
                <span className="grid place-items-center min-w-5 h-5 px-1.5 rounded-full bg-green text-white text-[12px] font-extrabold">
                  {nAktif}
                </span>
              )}
            </button>

            {filterOpen && (
              <div
                className={
                  "absolute top-[calc(100%+10px)] right-0 z-20 w-[360px] max-[640px]:w-[min(340px,calc(100vw-32px))] " +
                  "flex flex-col gap-[18px] p-5 bg-white border border-line rounded-[20px] shadow-[0_20px_50px_rgba(23,36,29,0.16)]"
                }
                role="dialog"
                aria-label="Filter UMKM"
              >
                <div className="flex flex-col gap-2.5">
                  <span className="text-[12px] font-bold tracking-[0.06em] uppercase text-muted">Kategori</span>
                  <div className="flex flex-wrap gap-2">
                    {["Semua"].concat(KATEGORI).map((k) => (
                      <button key={k} className={opsiFilter(cat === k)} onClick={() => setCat(k)}>
                        {k}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2.5">
                  <span className="text-[12px] font-bold tracking-[0.06em] uppercase text-muted">RT</span>
                  <div className="flex flex-wrap gap-2">
                    {["Semua"].concat(RTS).map((r) => (
                      <button key={r} className={opsiFilter(rt === r)} onClick={() => setRt(r)}>
                        {r === "Semua" ? "Semua RT" : r}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between gap-2.5 pt-4 border-t border-line">
                  <button
                    className={
                      "py-2.5 px-1 border-none bg-transparent text-[14px] leading-[normal] font-semibold text-muted cursor-pointer " +
                      "enabled:hover:text-green-dark disabled:opacity-45 disabled:cursor-default"
                    }
                    onClick={() => { setCat("Semua"); setRt("Semua"); }}
                    disabled={!nAktif}
                  >
                    Reset
                  </button>
                  <button
                    className="py-2.5 px-[18px] border-none rounded-full bg-green text-white text-[14px] leading-[normal] font-bold cursor-pointer hover:bg-green-dark"
                    onClick={() => setFilterOpen(false)}
                  >
                    Lihat {cocok.length} UMKM
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {cocok.length === 0 ? (
          <p className="text-center text-muted text-[15px]">Tidak ada UMKM yang cocok dengan pencarian.</p>
        ) : (
          <div className="grid grid-cols-3 gap-7 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1">
            {tampil.map((d) => <UmkmCard key={d.id} umkm={d} />)}
          </div>
        )}

        {totalPage > 1 && (
          <nav className="flex justify-center items-center gap-2 mt-10" aria-label="Halaman daftar UMKM">
            <button className={tombolHalaman(false)} onClick={() => goto(hal - 1)} disabled={hal === 1} aria-label="Halaman sebelumnya">‹</button>
            {nomorHalaman(hal, totalPage).map((p, i) =>
              p === "…" ? (
                <span key={"e" + i} className="min-w-6 text-center text-muted select-none max-[640px]:hidden" aria-hidden="true">…</span>
              ) : (
                <button
                  key={p}
                  className={tombolHalaman(p === hal) + " max-[640px]:hidden"}
                  onClick={() => goto(p)}
                  aria-current={p === hal ? "page" : undefined}
                >
                  {p}
                </button>
              )
            )}
            <span className="hidden max-[640px]:inline px-3 text-[14px] font-semibold text-ink">
              Halaman {hal} dari {totalPage}
            </span>
            <button className={tombolHalaman(false)} onClick={() => goto(hal + 1)} disabled={hal === totalPage} aria-label="Halaman berikutnya">›</button>
          </nav>
        )}
      </main>

      {/* Section 3: ajakan mendaftarkan UMKM */}
      <JoinCta
        title="UMKM-mu belum masuk?"
        desc="Hubungi pengurus Dusun 6 untuk mendaftarkan usahamu ke direktori ini. Gratis, cukup siapkan nama usaha, pemilik, alamat, dan nomor kontak."
        pesan="Halo, saya ingin mendaftarkan UMKM saya"
      />

      <PublicFooter />

    </div>
  );
}
