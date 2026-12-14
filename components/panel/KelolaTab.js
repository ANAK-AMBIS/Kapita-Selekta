"use client";

import { useIngat } from "./ingat";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon, Search01Icon, Cancel01Icon, PencilEdit02Icon, Delete02Icon, ArrowLeft01Icon, ArrowRight01Icon, Key01Icon,
} from "@hugeicons/core-free-icons";
import { useDebounce } from "@/lib/useDebounce";
import { KATEGORI } from "@/data/umkm";
import { RTS, PER_PAGE, rtOf } from "@/lib/umkm";
import KategoriIcon from "@/components/KategoriIcon";
import Pilihan from "./Pilihan";
import {
  HEADROW, TITLE, SUBTITLE, HEAD_BTN, BTN_PRIMARY, SEG, segBtn, CARD, BAR, SEARCH, SEARCH_ICO, SEARCH_INPUT, SEARCH_X,
  PILIH_BAR, SCROLL, TABLE, TH, TR, TD, EMPTY_TD, EMPTY_JUDUL, EMPTY_KET, BIZ_CELL, BIZ_IMG, BIZ_AVA, BIZ_TEXT, BIZ_OWNER,
  badge, PACTIONS, ICO_BTN_BIASA, ICO_BTN_HAPUS, FOOT, TR_HP, TD_HP, TD_HP_UTAMA, TD_HP_AKSI, TD_HP_LABEL,
} from "./kelas";

/* kolom berlabel di tampilan HP (label diambil dari data-label) */
const TD_LABEL = TD + " " + TD_HP_LABEL + " max-[760px]:pl-[52px] max-[760px]:before:min-w-16";

/* tombol halaman sebelumnya / berikutnya */
const PAGE_BTN =
  "w-10 h-10 coarse:w-11 coarse:h-11 coarse:min-h-11 p-0 rounded-[10px] grid place-items-center border border-p-line-strong " +
  "bg-p-card text-p-text text-[13px] cursor-pointer enabled:hover:border-p-faint disabled:opacity-40 disabled:cursor-not-allowed";

/* Tab "Data UMKM": ringkasan, filter RT/kategori, pencarian, tabel berhalaman */
export default function KelolaTab({
  data, rtKelola, setRtKelola, akunByUmkm, onTambah, onDetail, onUbah, onHapus, onBuatAkun,
}) {
  /* filter, pencarian, dan halaman diingat (lihat ingat.js) */
  const [cat, setCat] = useIngat("kelola:kategori", "Semua", (v) => v === "Semua" || KATEGORI.includes(v));
  const [q, setQ] = useIngat("kelola:cari", "", (v) => typeof v === "string");
  const [page, setPage] = useIngat("kelola:halaman", 1, (v) => Number.isInteger(v) && v >= 1);

  const qDebounced = useDebounce(q, 300);
  const qu = qDebounced.trim().toLowerCase();
  const diRt = data.filter((d) => rtKelola === "Semua" || rtOf(d) === rtKelola);
  const cocok = diRt.filter((d) => {
    const okCat = cat === "Semua" || d.kategori === cat;
    const okQ =
      !qu ||
      d.nama.toLowerCase().includes(qu) ||
      (d.pemilik || "").toLowerCase().includes(qu) ||
      (d.lokasi || "").toLowerCase().includes(qu);
    return okCat && okQ;
  });

  const totalPage = Math.max(1, Math.ceil(cocok.length / PER_PAGE));
  const curPage = Math.min(page, totalPage);
  const awal = (curPage - 1) * PER_PAGE;
  const tampil = cocok.slice(awal, awal + PER_PAGE);
  const adaFilter = cat !== "Semua" || qu !== "";

  const tanpaFoto = diRt.filter((d) => !d.foto).length;
  const jmlAkun = akunByUmkm ? diRt.filter((d) => akunByUmkm.has(d.id)).length : 0;

  return (
    <>
      <div className={HEADROW}>
        <div>
          <h1 className={TITLE}>Data UMKM</h1>
          <p className={SUBTITLE}>
            {diRt.length} usaha terdata{rtKelola === "Semua" ? "" : " di " + rtKelola}
            {tanpaFoto > 0 && <>, {tanpaFoto} belum punya foto</>}
            {akunByUmkm && <>, {jmlAkun} sudah punya akun</>}.
          </p>
        </div>
        <button type="button" className={BTN_PRIMARY + " " + HEAD_BTN} onClick={onTambah}>
          <HugeiconsIcon icon={Add01Icon} size={18} aria-hidden="true" />
          Tambah UMKM
        </button>
      </div>

      {/* pemilih RT */}
      <div className={SEG} role="group" aria-label="Pilih RT">
        {["Semua"].concat(RTS).map((r) => (
          <button
            key={r}
            type="button"
            className={segBtn(rtKelola === r)}
            aria-pressed={rtKelola === r}
            onClick={() => { setRtKelola(r); setPage(1); }}
          >
            {r === "Semua" ? "Semua RT" : r}
          </button>
        ))}
      </div>

      <section className={CARD} aria-label="Daftar UMKM">
        {/* pencarian + filter kategori */}
        <div className={BAR}>
          <label className={SEARCH}>
            <HugeiconsIcon icon={Search01Icon} size={18} className={SEARCH_ICO} aria-hidden="true" />
            <span className="sr-only">Cari UMKM</span>
            <input
              className={SEARCH_INPUT}
              type="search"
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Cari nama usaha, pemilik, atau lokasi"
            />
            {q && (
              <button type="button" className={SEARCH_X} aria-label="Hapus pencarian" onClick={() => { setQ(""); setPage(1); }}>
                <HugeiconsIcon icon={Cancel01Icon} size={16} aria-hidden="true" />
              </button>
            )}
          </label>
          <Pilihan
            className={PILIH_BAR}
            value={cat}
            ariaLabel="Filter kategori"
            onChange={(v) => { setCat(v); setPage(1); }}
            options={[{ value: "Semua", label: "Semua kategori" }].concat(KATEGORI)}
          />
        </div>

        <div className={SCROLL}>
          <table className={TABLE + " max-[760px]:block"}>
            <thead className="max-[760px]:hidden">
              <tr>
                <th className={TH + " w-[38%]"}>Usaha</th>
                <th className={TH}>Kategori</th>
                <th className={TH}>RT</th>
                <th className={TH}>Lokasi</th>
                <th className={TH}>Akun</th>
                <th className={TH + " w-[100px]"}><span className="sr-only">Aksi</span></th>
              </tr>
            </thead>
            <tbody className="max-[760px]:block">
              {cocok.length === 0 && (
                <tr className={TR + " max-[760px]:block"}>
                  <td colSpan={6} className={TD + " " + EMPTY_TD + " max-[760px]:block"}>
                    <strong className={EMPTY_JUDUL}>Tidak ada usaha yang cocok</strong>
                    <span className={EMPTY_KET}>
                      {adaFilter
                        ? "Coba kata kunci lain atau pilih kategori yang berbeda."
                        : "Belum ada UMKM" + (rtKelola === "Semua" ? "" : " di " + rtKelola) + ". Klik Tambah UMKM untuk mulai."}
                    </span>
                  </td>
                </tr>
              )}
              {tampil.map((d) => (
                <tr key={d.id} className={TR + " cursor-pointer " + TR_HP} onClick={() => onDetail(d.id)}>
                  <td className={TD + " " + TD_HP_UTAMA}>
                    <div className={BIZ_CELL}>
                      {d.foto ? (
                        <img className={BIZ_IMG} src={d.foto} alt="" />
                      ) : (
                        <span className={BIZ_AVA}><KategoriIcon kategori={d.kategori} size={20} /></span>
                      )}
                      <div className={BIZ_TEXT}>
                        <button
                          type="button"
                          className={
                            "block p-0 border-none bg-transparent text-left text-[14px] leading-[1.35] font-bold text-p-text cursor-pointer rounded-sm " +
                            "hover:text-p-green-dark hover:underline hover:underline-offset-[3px]"
                          }
                          onClick={(e) => { e.stopPropagation(); onDetail(d.id); }}
                        >
                          {d.nama}
                        </button>
                        {d.pemilik && <div className={BIZ_OWNER}>{d.pemilik}</div>}
                      </div>
                    </div>
                  </td>
                  <td data-label="Kategori" className={TD_LABEL}>{d.kategori}</td>
                  <td data-label="RT" className={TD_LABEL + " whitespace-nowrap"}>{rtOf(d)}</td>
                  <td data-label="Lokasi" className={TD_LABEL + " text-p-muted"}>
                    {d.lokasi || "-"}
                  </td>
                  <td data-label="Akun" className={TD_LABEL}>
                    {akunByUmkm && akunByUmkm.has(d.id) ? (
                      <span className={badge(akunByUmkm.get(d.id).aktif ? "ok" : "mati")}>
                        {akunByUmkm.get(d.id).aktif ? "Ada" : "Nonaktif"}
                      </span>
                    ) : (
                      <span className={badge("kosong")}>Belum</span>
                    )}
                  </td>
                  <td className={TD + " " + TD_HP_AKSI}>
                    <div className={PACTIONS}>
                      {akunByUmkm && !akunByUmkm.has(d.id) && (
                        <button
                          type="button" className={ICO_BTN_BIASA} title="Buatkan akun" aria-label={"Buatkan akun untuk " + d.nama}
                          onClick={(e) => { e.stopPropagation(); onBuatAkun(d.id); }}
                        >
                          <HugeiconsIcon icon={Key01Icon} size={18} aria-hidden="true" />
                        </button>
                      )}
                      <button
                        type="button" className={ICO_BTN_BIASA} title="Ubah" aria-label={"Ubah " + d.nama}
                        onClick={(e) => { e.stopPropagation(); onUbah(d.id); }}
                      >
                        <HugeiconsIcon icon={PencilEdit02Icon} size={18} aria-hidden="true" />
                      </button>
                      <button
                        type="button" className={ICO_BTN_HAPUS} title="Hapus" aria-label={"Hapus " + d.nama}
                        onClick={(e) => { e.stopPropagation(); onHapus(d.id); }}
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

        <div className={FOOT}>
          <span>
            {cocok.length === 0
              ? "0 usaha"
              : <>Menampilkan <b className="text-p-text font-bold">{awal + 1}&ndash;{awal + tampil.length}</b> dari <b className="text-p-text font-bold">{cocok.length}</b> usaha</>}
          </span>
          {totalPage > 1 && (
            <span className="inline-flex items-center gap-2 tabular-nums">
              <button
                type="button" className={PAGE_BTN} aria-label="Halaman sebelumnya"
                disabled={curPage <= 1} onClick={() => setPage(curPage - 1)}
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={18} aria-hidden="true" />
              </button>
              <span aria-live="polite">{curPage} / {totalPage}</span>
              <button
                type="button" className={PAGE_BTN} aria-label="Halaman berikutnya"
                disabled={curPage >= totalPage} onClick={() => setPage(curPage + 1)}
              >
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} aria-hidden="true" />
              </button>
            </span>
          )}
        </div>
      </section>
    </>
  );
}
