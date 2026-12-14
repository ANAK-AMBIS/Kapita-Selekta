"use client";

import { useIngat } from "./ingat";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon, Clock01Icon } from "@hugeicons/core-free-icons";
import { MONTHS, iuranKey, rp, totalTahun } from "@/lib/umkm";
import Pilihan from "./Pilihan";
import {
  HEADROW, TITLE, SUBTITLE, PERIODE, PERIODE_ITEM, RINGKAS, RINGKAS_UTAMA, RINGKAS_ANGKA, RINGKAS_STRONG, RINGKAS_KET,
  RINGKAS_HP, PROGRESS, PROGRESS_ISI, RINGKAS_SISI, ringkasSel, RINGKAS_DT, RINGKAS_DD, CARD, BAR, BAR_INFO,
} from "./kelas";

/* status bayar per bulan */
const STATUS = "inline-flex items-center gap-1.5 text-[13px] font-semibold tabular-nums ";

const BULAN_PANJANG = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

/* pilihan tahun: tahun berjalan ±, plus tahun yang sudah punya catatan */
function opsiTahun(iuran, id, year) {
  const ys = new Set([year, new Date().getFullYear()]);
  for (const k of Object.keys(iuran)) {
    const [kid, bulan] = k.split("|");
    if (kid === String(id)) ys.add(Number(bulan.slice(0, 4)));
  }
  for (let y = year - 2; y <= year + 1; y++) ys.add(y);
  return [...ys].filter((x) => x >= 2020 && x <= 2100).sort((a, b) => a - b);
}

/* Tab "Iuran Saya": riwayat iuran bulanan milik UMKM yang login (hanya baca). */
export default function IuranSaya({ umkm, iuran }) {
  const now = new Date();
  const [year, setYear] = useIngat("iuran-saya:tahun", now.getFullYear(), (v) => Number.isInteger(v) && v >= 2020 && v <= 2100);

  const total = totalTahun(iuran, umkm.id, year);
  const lunas = MONTHS.map((_, m) => (iuran[iuranKey(umkm.id, year, m)] || 0) > 0);
  const jmlLunas = lunas.filter(Boolean).length;
  const bulanIni = now.getMonth();
  const tahunIni = now.getFullYear();
  const persen = Math.round((jmlLunas / 12) * 100);

  let statusBulanIni = "Belum ada catatan untuk bulan ini.";
  if (year === tahunIni) {
    const v = iuran[iuranKey(umkm.id, year, bulanIni)] || 0;
    statusBulanIni = v > 0
      ? BULAN_PANJANG[bulanIni] + ": sudah dibayar Rp " + rp(v) + "."
      : BULAN_PANJANG[bulanIni] + ": belum ada catatan pembayaran.";
  }

  return (
    <>
      <div className={HEADROW}>
        <div>
          <h1 className={TITLE}>Iuran Saya</h1>
          <p className={SUBTITLE}>Riwayat iuran bulanan {umkm.nama} yang dicatat admin desa.</p>
        </div>
        <div className={PERIODE}>
          <div className={PERIODE_ITEM}>
            <span id="lblTahunSaya">Tahun</span>
            <Pilihan
              id="pilTahunSaya" labelId="lblTahunSaya" value={year} onChange={setYear}
              options={opsiTahun(iuran, umkm.id, year)}
              className="w-[110px] max-[760px]:!w-full"
            />
          </div>
        </div>
      </div>

      <section className={RINGKAS} aria-label={"Ringkasan iuran " + year}>
        <div className={RINGKAS_UTAMA}>
          <p className={RINGKAS_ANGKA}>
            <strong className={RINGKAS_STRONG}>{jmlLunas}</strong> dari 12 bulan sudah dibayar
          </p>
          <p className={RINGKAS_KET}>
            Tahun {year}
            <span className={RINGKAS_HP}> &middot; Rp {rp(total)} total</span>
          </p>
          <div
            className={PROGRESS} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={persen}
            aria-label={persen + "% bulan sudah dibayar"}
          >
            <span className={PROGRESS_ISI} style={{ width: persen + "%" }} />
          </div>
        </div>
        <dl className={RINGKAS_SISI}>
          <div className={ringkasSel(0)}>
            <dt className={RINGKAS_DT}>Total {year}</dt>
            <dd className={RINGKAS_DD}>Rp {rp(total)}</dd>
          </div>
          <div className={ringkasSel(1)}>
            <dt className={RINGKAS_DT}>Sudah dibayar</dt>
            <dd className={RINGKAS_DD}>{jmlLunas} bulan</dd>
          </div>
          <div className={ringkasSel(2)}>
            <dt className={RINGKAS_DT}>Belum dibayar</dt>
            <dd className={RINGKAS_DD}>{12 - jmlLunas} bulan</dd>
          </div>
        </dl>
      </section>

      <p className="mt-3 text-[13px] text-p-muted">{statusBulanIni}</p>

      <section className={CARD} aria-label={"Rincian iuran " + year}>
        <div className={BAR}>
          <span className={BAR_INFO} style={{ marginLeft: 0 }}>
            Data diisi admin desa. Hubungi admin bila ada pembayaran yang belum tercatat.
          </span>
        </div>
        <ul className="list-none m-0 p-0">
          {MONTHS.map((mn, m) => {
            const v = iuran[iuranKey(umkm.id, year, m)] || 0;
            const iniBulan = year === tahunIni && m === bulanIni;
            return (
              <li
                key={mn}
                className={
                  "flex items-center justify-between gap-3 py-3 px-4 border-b border-p-line last:border-b-0" +
                  (iniBulan ? " bg-p-green-soft" : "")
                }
              >
                <span className="flex items-center gap-2 text-[14px] font-semibold">
                  {BULAN_PANJANG[m]}
                  {iniBulan && <span className="py-0.5 px-2 rounded-[99px] bg-white border border-[#BFE3D0] text-p-green-dark text-[11px] font-bold tracking-[0.03em] uppercase">bulan ini</span>}
                </span>
                {v > 0 ? (
                  <span className={STATUS + "text-p-green-dark"}>
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} aria-hidden="true" />
                    Rp {rp(v)}
                  </span>
                ) : (
                  <span className={STATUS + "text-p-faint"}>
                    <HugeiconsIcon icon={Clock01Icon} size={16} aria-hidden="true" />
                    Belum dicatat
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
