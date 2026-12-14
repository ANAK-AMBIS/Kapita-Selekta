import { CONTAINER } from "@/components/kelas";

/* Footer halaman publik (beranda & detail UMKM) */
export default function PublicFooter() {
  return (
    <footer
      id="tentang"
      className="text-white [background:linear-gradient(180deg,rgba(8,30,20,0.88),rgba(8,30,20,0.95)),url(/img/hero-bg.jpg)_center/cover_no-repeat]"
    >
      <div className={CONTAINER + " flex flex-wrap justify-between items-start gap-8 pt-12 pb-8 max-[640px]:flex-col max-[640px]:gap-3"}>
        <div className="flex items-center gap-3">
          <img className="w-[52px] h-[52px] object-contain flex-none" src="/img/logo-wayhuwi.gif" alt="" width={52} height={52} />
          <div>
            <span className="block text-[18px] font-extrabold tracking-[-0.2px]">UMKM Way Huwi</span>
            <span className="block text-[12px] text-[rgba(255,255,255,0.8)]">Dusun 6 - Desa Way Huwi</span>
          </div>
        </div>
        <p className="max-w-[420px] text-[14px] text-[rgba(255,255,255,0.75)]">
          Direktori usaha milik warga Dusun 6, Desa Way Huwi, Kecamatan Jati Agung, Kabupaten Lampung Selatan.
        </p>
      </div>
      <div className={CONTAINER + " border-t border-[rgba(255,255,255,0.15)] pt-[18px] pb-[22px] text-[13px] text-[rgba(255,255,255,0.6)]"}>
        &copy; {new Date().getFullYear()} UMKM Way Huwi
      </div>
    </footer>
  );
}
