import Link from "next/link";
import PublicNavbar from "@/components/PublicNavbar";
import { CONTAINER } from "@/components/kelas";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-page flex flex-col">
      <PublicNavbar variant="solid" />
      <main className={CONTAINER + " flex-1 pt-[100px] pb-[72px] max-[560px]:pt-[84px]"}>
        <div className="flex flex-col items-center gap-3 text-center py-16">
          <h1 className="text-[32px] font-extrabold tracking-[-0.02em] max-[768px]:text-[26px]">UMKM tidak ditemukan</h1>
          <p className="text-[15px] text-muted">Data usaha ini mungkin sudah dihapus atau tautannya salah.</p>
          <Link
            href="/#direktori"
            className={
              "inline-flex items-center gap-3 mt-1.5 py-3.5 px-8 rounded-full bg-white text-ink text-[15px] font-bold " +
              "shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-[translate,box-shadow] duration-150 ease-[ease] " +
              "hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)]"
            }
          >
            Lihat Daftar UMKM
          </Link>
        </div>
      </main>
    </div>
  );
}
