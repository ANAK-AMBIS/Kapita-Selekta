import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Location01Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { KATEGORI_META } from "@/data/umkm";
import KategoriIcon from "@/components/KategoriIcon";
import { FOKUS_HIJAU, IKON_KATEGORI } from "@/components/kelas";

const GAMBAR = "h-[180px] transition-[scale] duration-[350ms] ease-[ease] group-hover:scale-[1.04]";
const LOKASI = "inline-flex items-center gap-[5px] text-[13px] text-muted";

/* Kartu satu UMKM → /umkm/<id> (dipakai di direktori & "UMKM lainnya") */
export default function UmkmCard({ umkm: d }) {
  const meta = KATEGORI_META[d.kategori] || KATEGORI_META["Lainnya"];
  return (
    <Link
      href={"/umkm/" + d.id}
      className={
        "group flex flex-col overflow-hidden rounded-[22px] bg-white border border-line text-left cursor-pointer " +
        "shadow-[0_8px_24px_rgba(23,36,29,0.06)] transition-[translate,box-shadow] duration-200 ease-[ease] " +
        "hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(23,36,29,0.14)] " + FOKUS_HIJAU
      }
    >
      {d.foto ? (
        <img className={GAMBAR + " block w-full object-cover"} src={d.foto} alt={d.nama} loading="lazy" decoding="async" />
      ) : (
        <div className={GAMBAR + " flex items-center justify-center " + meta.img}>
          <KategoriIcon kategori={d.kategori} size={56} className={IKON_KATEGORI} />
        </div>
      )}
      <div className="relative flex flex-1 flex-col items-start gap-1.5 bg-white pt-5 px-[22px] pb-[22px]">
        <span className="text-[18px] font-extrabold tracking-[-0.02em]">{d.nama}</span>
        {d.pemilik && <span className={LOKASI}>{d.pemilik}</span>}
        <div className="flex items-center justify-between gap-3 w-full mt-auto pt-2">
          <span className={LOKASI}>
            <HugeiconsIcon icon={Location01Icon} size={15} strokeWidth={1.8} className="flex-none text-green" aria-hidden="true" />
            {d.lokasi || d.rt || "Dusun 6"}
          </span>
          <span className="inline-flex items-center gap-2 flex-none text-[14px] font-bold text-green-dark" aria-label="Lihat detail">
            <span
              className={
                "inline-grid place-items-center w-[30px] h-[30px] rounded-full bg-green-light text-green-dark " +
                "transition-[background,color,translate] duration-200 ease-[ease] " +
                "group-hover:bg-green group-hover:text-white group-hover:translate-x-[3px]"
              }
            >
              <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2} aria-hidden="true" />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
