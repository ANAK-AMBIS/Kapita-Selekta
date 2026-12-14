"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon, Search01Icon, Cancel01Icon, Delete02Icon, Key01Icon, SquareLock02Icon,
} from "@hugeicons/core-free-icons";
import {
  HEADROW, TITLE, SUBTITLE, HEAD_BTN, BTN_PRIMARY, CARD, BAR, BAR_INFO, SEARCH, SEARCH_ICO, SEARCH_INPUT, SEARCH_X, SCROLL,
  TABLE, TH, TR, TD, EMPTY_TD, EMPTY_JUDUL, EMPTY_KET, BIZ_TEXT, BIZ_OWNER, KODE, badge, PACTIONS, ICO_BTN_BIASA,
  ICO_BTN_HAPUS, FOOT, TR_HP, TD_HP_UTAMA, TD_HP_AKSI, TD_HP_LABEL,
} from "./kelas";
import Halaman, { potongHalaman, InfoHalaman } from "./Halaman";

/* kolom berlabel di tampilan HP (label diambil dari data-label) */
const TD_LABEL = TD + " " + TD_HP_LABEL + " max-[760px]:before:min-w-[104px]";

/* Tab "Akun UMKM" (khusus admin): daftar akun yang bisa masuk ke panel. */
export default function AkunTab({ akun, data, onBuat, onReset, onToggle, onHapus }) {
  const [q, setQ] = useState("");
  const qu = q.trim().toLowerCase();

  const cocok = qu
    ? akun.filter(
        (a) =>
          (a.nama_umkm || "").toLowerCase().includes(qu) ||
          (a.username || "").toLowerCase().includes(qu)
      )
    : akun;
  const [hal, setHal] = useState({ q: qu, page: 1 }); /* halaman kembali ke 1 saat pencarian berubah */
  const { totalPage, curPage, awal, tampil } = potongHalaman(cocok, hal.q === qu ? hal.page : 1);
  const setPage = (p) => setHal({ q: qu, page: p });

  const jumlahUmkm = data.length;
  const belum = Math.max(0, jumlahUmkm - akun.length);

  const tanggal = (v) => {
    if (!v) return "-";
    const d = new Date(v);
    return Number.isNaN(d.getTime()) ? "-" : d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
  };

  return (
    <>
      <div className={HEADROW}>
        <div>
          <h1 className={TITLE}>Akun UMKM</h1>
          <p className={SUBTITLE}>
            {akun.length} dari {jumlahUmkm} usaha sudah punya akun
            {belum > 0 && <>, {belum} belum</>}.
          </p>
        </div>
        <button type="button" className={BTN_PRIMARY + " " + HEAD_BTN} onClick={() => onBuat(null)}>
          <HugeiconsIcon icon={Add01Icon} size={18} aria-hidden="true" />
          Buatkan akun
        </button>
      </div>

      <section className={CARD} aria-label="Daftar akun UMKM">
        <div className={BAR}>
          <label className={SEARCH}>
            <HugeiconsIcon icon={Search01Icon} size={18} className={SEARCH_ICO} aria-hidden="true" />
            <span className="sr-only">Cari akun UMKM</span>
            <input
              className={SEARCH_INPUT}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari nama usaha atau nama pengguna"
            />
            {q && (
              <button type="button" className={SEARCH_X} aria-label="Hapus pencarian" onClick={() => setQ("")}>
                <HugeiconsIcon icon={Cancel01Icon} size={16} aria-hidden="true" />
              </button>
            )}
          </label>
          <span className={BAR_INFO}>{cocok.length} akun</span>
        </div>

        <div className={SCROLL}>
          <table className={TABLE + " max-[760px]:block"}>
            <thead className="max-[760px]:hidden">
              <tr>
                <th className={TH + " w-[38%]"}>Usaha</th>
                <th className={TH}>Nama pengguna</th>
                <th className={TH}>Status</th>
                <th className={TH}>Dibuat</th>
                <th className={TH + " w-[100px]"}><span className="sr-only">Aksi</span></th>
              </tr>
            </thead>
            <tbody className="max-[760px]:block">
              {cocok.length === 0 && (
                <tr className={TR + " max-[760px]:block max-[760px]:p-3 max-[760px]:border-b max-[760px]:border-p-line max-[760px]:last:border-b-0"}>
                  <td colSpan={5} className={TD + " " + EMPTY_TD + " max-[760px]:block max-[760px]:p-0 max-[760px]:border-none max-[760px]:!bg-transparent"}>
                    {akun.length === 0 ? (
                      <>
                        <strong className={EMPTY_JUDUL}>Belum ada akun UMKM</strong>
                        <span className={EMPTY_KET}>
                          Minta pemilik usaha menghubungi admin lewat WhatsApp, lalu klik Buatkan akun
                          untuk membuatkan nama pengguna dan kata sandi.
                        </span>
                      </>
                    ) : (
                      <>
                        <strong className={EMPTY_JUDUL}>Tidak ada akun yang cocok</strong>
                        <span className={EMPTY_KET}>Coba kata kunci lain.</span>
                      </>
                    )}
                  </td>
                </tr>
              )}
              {tampil.map((a) => (
                <tr key={a.id} className={TR + " " + TR_HP}>
                  <td className={TD + " " + TD_HP_UTAMA}>
                    <div className={BIZ_TEXT}>
                      <span className="font-bold">{a.nama_umkm}</span>
                      <div className={BIZ_OWNER}>UMKM #{a.umkm_id}</div>
                    </div>
                  </td>
                  <td data-label="Nama pengguna" className={TD_LABEL}><code className={KODE}>{a.username}</code></td>
                  <td data-label="Status" className={TD_LABEL}>
                    <span className={badge(a.aktif ? "ok" : "mati")}>
                      {a.aktif ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  <td data-label="Dibuat" className={TD_LABEL + " text-p-muted whitespace-nowrap"}>{tanggal(a.created_at)}</td>
                  <td className={TD + " " + TD_HP_AKSI}>
                    <div className={PACTIONS}>
                      <button
                        type="button" className={ICO_BTN_BIASA} title="Reset kata sandi" aria-label={"Reset kata sandi " + a.username}
                        onClick={() => onReset(a)}
                      >
                        <HugeiconsIcon icon={Key01Icon} size={18} aria-hidden="true" />
                      </button>
                      <button
                        type="button" className={ICO_BTN_BIASA} title={a.aktif ? "Nonaktifkan akun" : "Aktifkan akun"}
                        aria-label={(a.aktif ? "Nonaktifkan akun " : "Aktifkan akun ") + a.username}
                        onClick={() => onToggle(a)}
                      >
                        <HugeiconsIcon icon={SquareLock02Icon} size={18} aria-hidden="true" />
                      </button>
                      <button
                        type="button" className={ICO_BTN_HAPUS} title="Hapus akun" aria-label={"Hapus akun " + a.username}
                        onClick={() => onHapus(a)}
                      >
                        <HugeiconsIcon icon={Delete02Icon} size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="px-4 py-3 border-t border-p-line text-[13px] text-p-muted">
          Akun dibuat admin setelah pemilik usaha menghubungi lewat WhatsApp. Pemilik usaha bisa
          mengubah data usahanya sendiri setelah masuk.
        </p>
        <div className={FOOT}>
          <InfoHalaman awal={awal} jumlahTampil={tampil.length} total={cocok.length} satuan="akun" />
          <Halaman curPage={curPage} totalPage={totalPage} setPage={setPage} />
        </div>
      </section>
    </>
  );
}
