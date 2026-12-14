/* ============================================================
   Kumpulan class Tailwind yang dipakai berulang di halaman publik.
   Disimpan sebagai string supaya satu perubahan berlaku di semua tempat.
   ============================================================ */

/* pembungkus konten selebar 1184px dengan jarak tepi responsif */
export const CONTAINER = "max-w-[1184px] mx-auto px-8 max-[1024px]:px-6 max-[768px]:px-5";

/* cincin fokus keyboard hijau */
export const FOKUS_HIJAU = "focus-visible:outline-3 focus-visible:outline-green focus-visible:outline-offset-2";

/* warna ikon kategori di atas latar gradien */
export const IKON_KATEGORI = "text-[rgba(23,36,29,0.55)]";

/* kotak ajakan hijau "Hubungi via WhatsApp" (landing, detail, panel UMKM) */
export const JOIN_BOX =
  "flex items-center justify-between gap-8 py-10 px-12 rounded-[24px] text-white shadow-[0_8px_24px_rgba(23,36,29,0.08)] " +
  "bg-[linear-gradient(135deg,var(--color-green)_0%,var(--color-green-dark)_100%)] " +
  "max-[720px]:flex-col max-[720px]:items-start max-[720px]:py-7 max-[720px]:px-6 max-[720px]:gap-5";
export const JOIN_TITLE = "text-[28px] font-extrabold tracking-[-0.5px] mb-2 max-[720px]:text-[22px]";
export const JOIN_DESC = "max-w-[600px] text-[rgba(255,255,255,0.9)]";
export const JOIN_BTN =
  "inline-flex items-center justify-center gap-2 py-4 px-8 border border-transparent rounded-full shrink-0 " +
  "bg-white text-green-dark text-[16px] font-semibold whitespace-nowrap cursor-pointer " +
  "[transition:background_0.2s_ease,color_0.2s_ease,border-color_0.2s_ease,translate_0.15s_ease,box-shadow_0.2s_ease] " +
  "hover:bg-green-light hover:-translate-y-0.5 max-[720px]:w-full";
