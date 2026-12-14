"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

/* jumlah baris per halaman di semua tabel panel */
export const PER_HAL = 10;

/* tombol halaman sebelumnya / berikutnya */
const PAGE_BTN =
  "w-10 h-10 coarse:w-11 coarse:h-11 coarse:min-h-11 p-0 rounded-[10px] grid place-items-center border border-p-line-strong " +
  "bg-p-card text-p-text text-[13px] cursor-pointer enabled:hover:border-p-faint disabled:opacity-40 disabled:cursor-not-allowed";

/* potong daftar sesuai halaman; halaman di luar jangkauan dijepit ke halaman terakhir */
export function potongHalaman(list, page) {
  const totalPage = Math.max(1, Math.ceil(list.length / PER_HAL));
  const curPage = Math.min(Math.max(1, page), totalPage);
  const awal = (curPage - 1) * PER_HAL;
  return { totalPage, curPage, awal, tampil: list.slice(awal, awal + PER_HAL) };
}

/* teks "Menampilkan a–b dari n" */
export function InfoHalaman({ awal, jumlahTampil, total, satuan }) {
  if (total === 0) return <span>0 {satuan}</span>;
  return (
    <span>
      Menampilkan <b className="text-p-text font-bold">{awal + 1}&ndash;{awal + jumlahTampil}</b> dari{" "}
      <b className="text-p-text font-bold">{total}</b> {satuan}
    </span>
  );
}

export default function Halaman({ curPage, totalPage, setPage }) {
  if (totalPage <= 1) return null;
  return (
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
  );
}
