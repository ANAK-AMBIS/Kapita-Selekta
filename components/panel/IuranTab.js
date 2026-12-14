"use client";

import { useState } from "react";
import { useIngat } from "./ingat";
import Halaman, { potongHalaman, InfoHalaman } from "./Halaman";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { RTS, MONTHS, rp, iuranKey, rtOf, totalTahun } from "@/lib/umkm";
import { useDebounce } from "@/lib/useDebounce";
import Pilihan from "./Pilihan";
import {
  HEADROW, TITLE, SUBTITLE, PERIODE, PERIODE_ITEM, SEG, segBtn, RINGKAS, RINGKAS_UTAMA, RINGKAS_ANGKA, RINGKAS_STRONG,
  RINGKAS_KET, RINGKAS_HP, PROGRESS, PROGRESS_ISI, RINGKAS_SISI, ringkasSel, RINGKAS_DT, RINGKAS_DD, CARD, BAR, SEARCH,
  SEARCH_ICO, SEARCH_INPUT, SEARCH_X, EMPTY, EMPTY_TD, EMPTY_JUDUL, EMPTY_KET, BTN_PRIMARY, BTN_GHOST, SCROLL, TABLE, FOOT,
} from "./kelas";

/* ---------- Buku iuran (tabel 12 bulan) ---------- */
const TH =
  "bg-p-soft text-p-muted text-[12px] font-semibold tracking-normal normal-case text-center py-2.5 px-1 " +
  "border-b border-p-line whitespace-nowrap";
const TR = "group/row";
const TD =
  "py-1.5 px-1 border-b border-p-line align-middle whitespace-nowrap group-last/row:border-b-0 group-hover/row:bg-p-soft";
/* kolom nomor & nama menempel di kiri, kolom jumlah menempel di kanan saat tabel digeser */
const NO = "sticky left-0 w-11 min-w-11 text-center text-p-faint tabular-nums !pl-2 !pr-1";
const NAMA = "sticky left-11 !pl-3 !pr-4 shadow-[1px_0_0_var(--color-p-line)] w-[220px] !whitespace-normal";
const JUM = "sticky right-0 shadow-[-1px_0_0_var(--color-p-line)] !text-right w-28 !text-p-text";
const JUM_TD = JUM + " z-[2] bg-p-soft font-bold tabular-nums !pt-1.5 !pr-4 !pb-1.5 !pl-3";
const BLN = "w-[72px]";
const IU_NAMA = "text-[14px] font-bold leading-[1.3] wrap-anywhere";
const IU_PEMILIK = "text-[12px] leading-[1.3] text-p-muted mt-0.5";
/* sel bulan: tombol berisi nominal */
const sel = (terisi) =>
  "w-full h-[34px] coarse:h-11 px-1.5 rounded-lg border border-transparent text-[13px] leading-[normal] cursor-pointer tabular-nums " +
  "transition-[background,border-color,color] duration-150 ease-[ease] " +
  (terisi
    ? "bg-p-green-soft text-p-green-dark font-bold hover:border-p-green"
    : "bg-transparent text-p-faint font-medium hover:border-p-line-strong hover:text-p-text hover:bg-p-card");
/* baris "Jumlah" di bawah tabel */
const BARIS_JUMLAH = "bg-p-soft border-t border-p-line";

const BULAN_PANJANG = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

/* pilihan tahun: tahun berjalan ±, plus tahun yang punya catatan iuran */
function opsiTahun(iuran, year) {
  const ys = new Set([year, new Date().getFullYear()]);
  for (const k of Object.keys(iuran)) ys.add(Number(k.split("|")[1].slice(0, 4)));
  for (let y = year - 3; y <= year + 1; y++) ys.add(y);
  return [...ys].filter((x) => x >= 2020 && x <= 2100).sort((a, b) => a - b);
}

/* Tab "Iuran Bulanan": ringkasan bulan terpilih + buku iuran per RT */
export default function IuranTab({ data, iuran, onBukaIuran }) {
  const now = new Date();
  /* RT, periode, pencarian, dan filter status diingat (lihat ingat.js) */
  const [rt, setRt] = useIngat("iuran:rt", "Semua", (v) => v === "Semua" || RTS.includes(v));
  const [year, setYear] = useIngat("iuran:tahun", now.getFullYear(), (v) => Number.isInteger(v) && v >= 2020 && v <= 2100);
  const [bulan, setBulan] = useIngat("iuran:bulan", now.getMonth(), (v) => Number.isInteger(v) && v >= 0 && v <= 11);
  const [q, setQ] = useIngat("iuran:cari", "", (v) => typeof v === "string");
  const [status, setStatus] = useIngat("iuran:status", "semua", (v) => ["semua", "belum", "sudah"].includes(v)); /* untuk bulan terpilih */

  const semua = rt === "Semua";
  const rtLabel = semua ? "Semua RT" : rt;
  /* "Semua RT": urutkan per RT agar buku iuran tetap rapi */
  const listRt = semua
    ? [...data].sort((a, b) => RTS.indexOf(rtOf(a)) - RTS.indexOf(rtOf(b)))
    : data.filter((d) => rtOf(d) === rt);
  const rtTotal = listRt.reduce((acc, d) => acc + totalTahun(iuran, d.id, year), 0);
  const bulanBerjalan = now.getFullYear() === year ? now.getMonth() : -1;

  /* pencarian dan filter status hanya menyaring daftar; ringkasan tetap menghitung seluruh RT */
  const qu = useDebounce(q, 200).trim().toLowerCase();
  const hasilCari = qu
    ? listRt.filter((d) => d.nama.toLowerCase().includes(qu) || (d.pemilik || "").toLowerCase().includes(qu))
    : listRt;
  const lunas = (d) => (iuran[iuranKey(d.id, year, bulan)] || 0) > 0;
  const jmlSudah = hasilCari.filter(lunas).length;
  const opsiStatus = [
    ["semua", "Semua", hasilCari.length],
    ["belum", "Belum", hasilCari.length - jmlSudah],
    ["sudah", "Sudah", jmlSudah],
  ];
  const tersaring = status === "semua" ? hasilCari : hasilCari.filter((d) => (status === "sudah") === lunas(d));
  /* halaman kembali ke 1 setiap kali RT, pencarian, status, atau periode berganti */
  const kunciHal = [rt, qu, status, year, bulan].join("|");
  const [hal, setHal] = useState({ kunci: kunciHal, page: 1 });
  const { totalPage, curPage, awal, tampil } = potongHalaman(tersaring, hal.kunci === kunciHal ? hal.page : 1);
  const setPage = (p) => setHal({ kunci: kunciHal, page: p });

  /* pesan saat daftar kosong, sesuai penyebabnya */
  let kosongJudul, kosongKet;
  if (hasilCari.length === 0 && qu) {
    kosongJudul = <>Tidak ada usaha bernama &ldquo;{q.trim()}&rdquo;</>;
    kosongKet = "Periksa ejaan, atau pilih Semua RT kalau usahanya ada di RT lain.";
  } else if (hasilCari.length === 0) {
    kosongJudul = "Belum ada usaha" + (semua ? "" : " di " + rt);
    kosongKet = "Tambahkan dulu lewat menu Data UMKM.";
  } else if (status === "belum") {
    kosongJudul = "Semua sudah bayar " + BULAN_PANJANG[bulan] + " " + year;
    kosongKet = "Tidak ada yang perlu ditagih untuk bulan ini.";
  } else {
    kosongJudul = "Belum ada yang bayar " + BULAN_PANJANG[bulan] + " " + year;
    kosongKet = "Pilih Belum bayar untuk melihat daftar yang perlu ditagih.";
  }

  /* ringkasan bulan terpilih */
  let sumBulan = 0, sudah = 0;
  for (const d of listRt) {
    const v = iuran[iuranKey(d.id, year, bulan)] || 0;
    if (v > 0) sudah++;
    sumBulan += v;
  }
  const persen = listRt.length ? Math.round((sudah / listRt.length) * 100) : 0;
  const blnName = BULAN_PANJANG[bulan] + " " + year;

  const sumPerBulan = MONTHS.map((_, m) =>
    tersaring.reduce((acc, d) => acc + (iuran[iuranKey(d.id, year, m)] || 0), 0)
  );
  const totalTampil = tersaring.reduce((acc, d) => acc + totalTahun(iuran, d.id, year), 0);

  return (
    <>
      <div className={HEADROW}>
        <div>
          <h1 className={TITLE}>Iuran Bulanan</h1>
          <p className={SUBTITLE}>
            <span className="max-[760px]:hidden">Klik sel bulan di tabel untuk mencatat atau mengubah pembayaran.</span>
            <span className="hidden max-[760px]:block">Pilih bulan, lalu ketuk Catat di samping nama usaha.</span>
          </p>
        </div>
        <div className={PERIODE}>
          <div className={PERIODE_ITEM}>
            <span id="lblBulan">Bulan</span>
            <Pilihan
              id="pilBulan" labelId="lblBulan" value={bulan} onChange={setBulan} className="w-40 max-[760px]:!w-full"
              options={BULAN_PANJANG.map((mn, m) => ({ value: m, label: mn }))}
            />
          </div>
          <div className={PERIODE_ITEM}>
            <span id="lblTahun">Tahun</span>
            <Pilihan
              id="pilTahun" labelId="lblTahun" value={year} onChange={setYear} options={opsiTahun(iuran, year)}
              className="w-[110px] max-[760px]:!w-full"
            />
          </div>
        </div>
      </div>

      <div className={SEG} role="group" aria-label="Pilih RT">
        {["Semua"].concat(RTS).map((r) => (
          <button
            key={r}
            type="button"
            className={segBtn(rt === r)}
            aria-pressed={rt === r}
            onClick={() => setRt(r)}
          >
            {r === "Semua" ? "Semua RT" : r}
          </button>
        ))}
      </div>

      <section className={RINGKAS} aria-label={"Ringkasan " + blnName}>
        <div className={RINGKAS_UTAMA}>
          <p className={RINGKAS_ANGKA}>
            <strong className={RINGKAS_STRONG}>{sudah}</strong> dari {listRt.length} usaha sudah bayar
          </p>
          <p className={RINGKAS_KET}>
            {blnName}, {rtLabel}
            <span className={RINGKAS_HP}> · Rp {rp(sumBulan)} terkumpul</span>
          </p>
          <div
            className={PROGRESS} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={persen}
            aria-label={persen + "% sudah bayar"}
          >
            <span className={PROGRESS_ISI} style={{ width: persen + "%" }} />
          </div>
        </div>
        <dl className={RINGKAS_SISI}>
          <div className={ringkasSel(0)}>
            <dt className={RINGKAS_DT}>Terkumpul {BULAN_PANJANG[bulan]}</dt>
            <dd className={RINGKAS_DD}>Rp {rp(sumBulan)}</dd>
          </div>
          <div className={ringkasSel(1)}>
            <dt className={RINGKAS_DT}>Belum bayar</dt>
            <dd className={RINGKAS_DD}>{listRt.length - sudah} usaha</dd>
          </div>
          <div className={ringkasSel(2)}>
            <dt className={RINGKAS_DT}>Total {year}</dt>
            <dd className={RINGKAS_DD}>Rp {rp(rtTotal)}</dd>
          </div>
        </dl>
      </section>

      <section className={CARD} aria-label={"Buku iuran " + rtLabel + " tahun " + year}>
        <div className={BAR}>
          <label className={SEARCH}>
            <HugeiconsIcon icon={Search01Icon} size={18} className={SEARCH_ICO} aria-hidden="true" />
            <span className="sr-only">Cari usaha di buku iuran</span>
            <input
              className={SEARCH_INPUT}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari nama usaha atau pemilik"
            />
            {q && (
              <button type="button" className={SEARCH_X} aria-label="Hapus pencarian" onClick={() => setQ("")}>
                <HugeiconsIcon icon={Cancel01Icon} size={16} aria-hidden="true" />
              </button>
            )}
          </label>
          <div className={SEG + " !mt-0 ml-auto max-[760px]:ml-0"} role="group" aria-label={"Saring status bayar " + blnName}>
            {opsiStatus.map(([id, label, n]) => (
              <button
                key={id}
                type="button"
                className={segBtn(status === id, true)}
                aria-pressed={status === id}
                onClick={() => setStatus(id)}
              >
                {label}{id !== "semua" && <span className="max-[760px]:hidden"> bayar</span>}{" "}
                <span
                  className={
                    "inline-block min-w-5 ml-1 px-1.5 rounded-md text-[12px] leading-5 tabular-nums " +
                    (status === id ? "bg-[rgba(255,255,255,0.22)] text-white" : "bg-p-soft text-p-text")
                  }
                >
                  {n}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* HP: daftar per usaha untuk bulan terpilih (tabel 12 bulan terlalu lebar untuk layar kecil) */}
        <div className="hidden max-[760px]:block">
          <p className="pt-3 px-3 pb-1 text-[13px] font-bold text-p-muted">Iuran {blnName}</p>
          {tampil.length === 0 ? (
            <div className={EMPTY}>
              <strong className={EMPTY_JUDUL}>{kosongJudul}</strong>
              <span className={EMPTY_KET}>{kosongKet}</span>
            </div>
          ) : (
            <ul className="list-none m-0 p-0">
              {tampil.map((d) => {
                const key = iuranKey(d.id, year, bulan);
                const v = iuran[key] || 0;
                return (
                  <li key={d.id} className="flex items-center justify-between gap-3 p-3 border-b border-p-line">
                    <div className="min-w-0">
                      <div className={IU_NAMA}>{d.nama}</div>
                      <div className={IU_PEMILIK}>{[rtOf(d), d.pemilik].filter(Boolean).join(" · ")}</div>
                      <div className={"mt-1.5 text-[13px] font-semibold " + (v > 0 ? "text-p-green-dark" : "text-p-muted")}>
                        {v > 0 ? "Sudah bayar Rp " + rp(v) : "Belum bayar"}
                      </div>
                    </div>
                    <button
                      type="button"
                      className={(v > 0 ? BTN_GHOST : BTN_PRIMARY) + " flex-none min-w-[84px]"}
                      aria-label={(v > 0 ? "Ubah iuran " : "Catat iuran ") + d.nama + ", " + blnName}
                      onClick={() => onBukaIuran(key, d.nama, blnName)}
                    >
                      {v > 0 ? "Ubah" : "Catat"}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="p-3 text-[13px] text-p-muted bg-p-soft">Ganti bulan lewat pilihan Bulan di atas. Tabel setahun penuh tampil di layar yang lebih lebar.</p>
        </div>

        <div className={SCROLL + " max-[760px]:hidden"}>
          <table className={TABLE + " table-fixed min-w-[1240px]"}>
            <thead>
              <tr>
                <th className={TH + " " + NO + " z-[3]"}>No</th>
                <th className={TH + " " + NAMA + " z-[3] !text-left"}>Nama usaha</th>
                {MONTHS.map((mn, m) => (
                  <th
                    key={m}
                    className={
                      TH + " " + BLN + " " +
                      (m === bulan
                        ? "!text-p-green-dark !font-extrabold shadow-[inset_0_-2px_0_var(--color-p-green)]"
                        : m === bulanBerjalan ? "!text-p-text !font-extrabold" : "")
                    }
                  >
                    {mn}
                  </th>
                ))}
                <th className={TH + " " + JUM + " z-[3] !pr-4"}>Jumlah</th>
              </tr>
            </thead>
            <tbody>
              {tampil.length === 0 && (
                <tr className={TR}>
                  <td colSpan={15} className={TD + " " + EMPTY_TD}>
                    <strong className={EMPTY_JUDUL}>{kosongJudul}</strong>
                    <span className={EMPTY_KET}>{kosongKet}</span>
                  </td>
                </tr>
              )}
              {tampil.map((d, idx) => (
                <tr key={d.id} className={TR}>
                  <td className={TD + " " + NO + " z-[2] bg-p-card"}>{awal + idx + 1}</td>
                  <td className={TD + " " + NAMA + " z-[2] bg-p-card"}>
                    <div className={IU_NAMA}>{d.nama}</div>
                    {(d.pemilik || semua) && (
                      <div className={IU_PEMILIK}>
                        {[semua && rtOf(d), d.pemilik].filter(Boolean).join(" · ")}
                      </div>
                    )}
                  </td>
                  {MONTHS.map((mn, m) => {
                    const key = iuranKey(d.id, year, m);
                    const v = iuran[key] || 0;
                    return (
                      <td key={key} className={TD + " " + BLN + " text-center text-[13px] cursor-default transition-[background] duration-200 ease-[ease]"}>
                        <button
                          type="button"
                          className={sel(v > 0)}
                          aria-label={d.nama + ", " + BULAN_PANJANG[m] + " " + year + ": " + (v > 0 ? "Rp " + rp(v) : "belum bayar")}
                          onClick={() => onBukaIuran(key, d.nama, BULAN_PANJANG[m] + " " + year)}
                        >
                          {v > 0 ? rp(v) : "–"}
                        </button>
                      </td>
                    );
                  })}
                  <td className={TD + " " + JUM_TD}>{rp(totalTahun(iuran, d.id, year))}</td>
                </tr>
              ))}
              {tampil.length > 0 && (
                <tr className={TR}>
                  <td className={TD + " " + NO + " z-[2] " + BARIS_JUMLAH}></td>
                  <td className={TD + " " + NAMA + " z-[2] " + BARIS_JUMLAH + " text-[13px] font-bold text-p-text normal-case tracking-normal"}>{qu || status !== "semua" ? "Jumlah yang tampil" : "Jumlah"}</td>
                  {sumPerBulan.map((sum, m) => (
                    <td key={m} className={TD + " " + BLN + " " + BARIS_JUMLAH + " text-center text-[13px] font-bold tabular-nums"}>{sum > 0 ? rp(sum) : "–"}</td>
                  ))}
                  <td className={TD + " " + JUM_TD + " border-t"}>{rp(totalTampil)}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className={FOOT}>
          <InfoHalaman awal={awal} jumlahTampil={tampil.length} total={tersaring.length} satuan="usaha" />
          <Halaman curPage={curPage} totalPage={totalPage} setPage={setPage} />
        </div>
      </section>
    </>
  );
}
