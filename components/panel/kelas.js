/* ============================================================
   Class Tailwind bersama untuk panel admin (/panel).

   Alasan keputusan desain panel:
   - Warna: hijau desa dipakai hanya untuk aksi utama, pilihan aktif,
     dan sel iuran yang sudah dibayar. Sisanya netral (token p-*).
   - Bayangan: hanya untuk lapisan yang benar-benar melayang (modal, dropdown).
   - Radius: 10px untuk kontrol, 14px untuk panel, 18px untuk modal.
   ============================================================ */

/* cincin fokus hijau panel */
export const CINCIN = "shadow-[0_0_0_3px_rgba(22,155,98,0.3)]";

/* pembungkus halaman panel */
export const AKAR =
  "min-h-dvh bg-p-bg text-p-text text-[15px] " +
  /* header sticky tidak boleh menutupi elemen yang sedang difokus keyboard */
  "[html:has(&)]:scroll-pt-20 max-[760px]:[html:has(&)]:scroll-pt-[124px] " +
  "[&_:is(button,a,input)]:touch-manipulation [&_button:disabled]:cursor-not-allowed " +
  "[&_:is(button,a,input,select,[tabindex]):focus-visible]:outline-none " +
  "[&_:is(button,a,input,select,[tabindex]):focus-visible]:shadow-[0_0_0_3px_rgba(22,155,98,0.3)] " +
  "motion-reduce:[&_*]:![animation-duration:0.01ms] motion-reduce:[&_*]:![transition-duration:0.01ms] " +
  "motion-reduce:[&_*::before]:![animation-duration:0.01ms] motion-reduce:[&_*::before]:![transition-duration:0.01ms] " +
  "motion-reduce:[&_*::after]:![animation-duration:0.01ms] motion-reduce:[&_*::after]:![transition-duration:0.01ms]";

/* ---------- Tombol ---------- */
const TOMBOL =
  "inline-flex items-center justify-center gap-2 min-h-11 px-[18px] rounded-[10px] border " +
  "text-[14px] leading-none font-semibold whitespace-nowrap cursor-pointer " +
  "[transition:background_0.15s_var(--ease-p),border-color_0.15s,color_0.15s,translate_0.1s] " +
  "active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed ";

export const BTN_PRIMARY =
  TOMBOL + "bg-p-btn text-white border-p-btn enabled:hover:bg-p-green-dark enabled:hover:border-p-green-dark";
export const BTN_GHOST = TOMBOL + "bg-p-card text-p-text border-p-line-strong hover:bg-p-soft hover:border-p-faint";
export const BTN_DANGER = TOMBOL + "bg-p-card text-p-red border-[#E7B4AE] hover:bg-p-red-soft";
export const BTN_DANGER_SOLID = TOMBOL + "bg-p-red text-white border-p-red hover:bg-[#8F1C13] hover:border-[#8F1C13]";

/* putaran kecil di tombol saat menyimpan */
export const SPIN = "w-4 h-4 rounded-full border-2 border-[rgba(255,255,255,0.45)] border-t-white animate-pspin";

/* tombol ikon persegi (ubah, hapus, tutup) */
export const ICO_BTN =
  "w-10 h-10 coarse:w-11 coarse:h-11 coarse:min-h-11 grid place-items-center rounded-[10px] border border-transparent " +
  "bg-transparent text-p-muted text-[14px] cursor-pointer transition-[background,color,border-color] duration-150 ease-[ease] ";
export const ICO_BTN_BIASA = ICO_BTN + "hover:bg-p-card hover:border-p-line-strong hover:text-p-text";
export const ICO_BTN_HAPUS = ICO_BTN + "hover:bg-p-red-soft hover:border-[#E7B4AE] hover:text-p-red";

/* ---------- Judul halaman ---------- */
export const HEADROW =
  "flex flex-wrap items-end justify-between gap-4 max-[760px]:items-stretch max-[760px]:flex-col";
export const TITLE = "text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] max-[760px]:text-[24px]";
export const SUBTITLE = "mt-1.5 text-[14px] text-p-muted";
/* tombol utama di baris judul melebar penuh di HP */
export const HEAD_BTN = "max-[760px]:w-full";

/* ---------- Pilihan RT / status (segmented) ---------- */
export const SEG =
  "mt-6 inline-flex flex-wrap gap-0.5 p-[3px] bg-p-card border border-p-line rounded-[10px] " +
  "max-[760px]:flex max-[760px]:flex-nowrap max-[760px]:overflow-x-auto max-[760px]:w-full " +
  "max-[760px]:[scrollbar-width:none] max-[760px]:[&::-webkit-scrollbar]:hidden";
/* rapat: tombol filter status bayar, dibagi rata di HP */
export const segBtn = (aktif, rapat = false) =>
  "min-h-9 coarse:min-h-11 px-3.5 border-none rounded-lg text-[13px] leading-none font-semibold whitespace-nowrap cursor-pointer " +
  "transition-[background,color] duration-150 ease-[ease] " +
  (rapat ? "max-[760px]:flex-[1_1_0%] max-[760px]:min-w-0 max-[760px]:px-1.5 " : "max-[760px]:flex-[1_0_auto] ") +
  (aktif ? "bg-p-btn text-white" : "bg-transparent text-p-muted hover:text-p-text hover:bg-p-soft");

/* ---------- Kartu & toolbar ---------- */
export const CARD = "mt-4 bg-p-card border border-p-line rounded-[14px] overflow-visible";
export const BAR =
  "m-0 py-3.5 px-4 max-[760px]:p-3 border-b border-p-line flex flex-wrap items-center gap-3";
export const BAR_INFO = "ml-auto max-[760px]:ml-0 text-[13px] text-p-muted whitespace-nowrap";

/* kolom pencarian */
export const SEARCH =
  "flex-[1_1_300px] max-w-[480px] max-[760px]:max-w-none h-11 px-3 flex items-center gap-2.5 cursor-text " +
  "bg-p-card border border-p-line-strong rounded-[10px] transition-[border-color,box-shadow] duration-150 ease-[ease] " +
  "hover:border-p-faint focus-within:border-p-green focus-within:shadow-[0_0_0_3px_rgba(22,155,98,0.3)]";
export const SEARCH_ICO = "text-p-faint flex-none";
export const SEARCH_INPUT =
  "flex-1 min-w-0 h-full border-none outline-none bg-transparent text-[14px] max-[760px]:text-[16px] font-normal text-p-text " +
  "placeholder:text-p-faint focus-visible:!shadow-none [&::-webkit-search-cancel-button]:appearance-none";
export const SEARCH_X =
  "flex-none w-8 h-8 -mr-1.5 coarse:w-11 coarse:h-11 coarse:-mr-3 border-none rounded-lg grid place-items-center " +
  "bg-transparent text-p-muted cursor-pointer hover:bg-p-soft hover:text-p-text";

/* area tabel yang bisa digeser */
export const SCROLL =
  "overflow-x-auto rounded-b-[14px] [scrollbar-width:thin] [scrollbar-color:#C7D2CE_transparent] " +
  "[&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:bg-[#C7D2CE] [&::-webkit-scrollbar-thumb]:rounded-full " +
  "[&::-webkit-scrollbar-track]:bg-transparent";

/* ---------- Tabel ---------- */
export const TABLE = "w-full border-separate border-spacing-0 text-[14px]";
export const TH =
  "bg-p-soft text-p-muted text-[12px] font-semibold tracking-normal normal-case text-left py-2.5 px-4 " +
  "border-b border-p-line whitespace-nowrap";
/* baris tabel: <tr className={TR}> + <td className={TD}> */
export const TR = "group/row";
export const TD =
  "py-3 px-4 border-b border-p-line align-middle group-last/row:border-b-0 group-hover/row:bg-p-soft";

export const EMPTY = "text-center py-12 px-5 text-p-muted";
/* sel tabel kosong: padding tetap mengikuti sel tabel biasa */
export const EMPTY_TD = "text-center text-p-muted";
export const EMPTY_JUDUL = "block text-p-text text-[15px] mb-1";
export const EMPTY_KET = "text-[14px]";

export const FOOT =
  "flex items-center justify-between gap-3 py-2.5 px-4 max-[760px]:px-3 max-[640px]:flex-col " +
  "border-t border-p-line bg-p-soft rounded-b-[14px] text-[13px] text-p-muted";

/* tabel jadi daftar kartu di HP (dipakai tabel UMKM & akun) */
export const TR_HP =
  "max-[760px]:grid max-[760px]:grid-cols-[1fr_auto] max-[760px]:gap-x-3 max-[760px]:gap-y-1 max-[760px]:items-center " +
  "max-[760px]:p-3 max-[760px]:border-b max-[760px]:border-p-line max-[760px]:last:border-b-0";
export const TD_HP = "max-[760px]:block max-[760px]:p-0 max-[760px]:border-none max-[760px]:!bg-transparent";
export const TD_HP_UTAMA = TD_HP + " max-[760px]:col-start-1 max-[760px]:row-start-1";
export const TD_HP_AKSI = TD_HP + " max-[760px]:col-start-2 max-[760px]:row-start-1";
export const TD_HP_LABEL =
  TD_HP + " max-[760px]:col-[1/-1] max-[760px]:flex max-[760px]:gap-2 max-[760px]:text-[13px] max-[760px]:text-p-muted " +
  "max-[760px]:before:content-[attr(data-label)] max-[760px]:before:text-p-faint";

/* ---------- Usaha di sel tabel ---------- */
export const BIZ_CELL = "flex items-center gap-3";
export const BIZ_IMG = "w-10 h-10 rounded-[10px] flex-none object-cover border border-p-line";
export const BIZ_AVA =
  "w-10 h-10 rounded-[10px] flex-none grid place-items-center bg-p-soft border border-p-line text-p-faint text-[19px]";
export const BIZ_TEXT = "min-w-0";
export const BIZ_OWNER = "mt-0.5 text-[13px] text-p-muted";

/* lencana status akun */
export const badge = (jenis) =>
  "inline-flex items-center min-h-6 px-2.5 rounded-[99px] border text-[12px] font-bold whitespace-nowrap " +
  ({
    ok: "bg-p-green-soft border-[#BFE3D0] text-p-green-dark",
    mati: "bg-p-red-soft border-[#E7B4AE] text-p-red",
    kosong: "bg-transparent border-dashed border-p-line text-p-faint",
  }[jenis] || "bg-p-soft border-p-line text-p-muted");

/* nama pengguna ditampilkan sebagai kode agar mudah disalin */
export const KODE =
  "font-kode text-[13px] py-0.5 px-1.5 rounded-md bg-p-soft border border-p-line text-p-text wrap-anywhere";

export const PACTIONS = "flex justify-end gap-1";

/* ---------- Ringkasan iuran ---------- */
export const RINGKAS =
  "mt-4 grid grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] max-[1024px]:grid-cols-1 gap-0 " +
  "bg-p-card border border-p-line rounded-[14px]";
export const RINGKAS_UTAMA =
  "py-5 px-6 border-r border-p-line max-[1024px]:border-r-0 max-[1024px]:border-b max-[760px]:p-4";
export const RINGKAS_ANGKA = "text-[15px] text-p-muted";
export const RINGKAS_STRONG =
  "text-[32px] max-[760px]:text-[24px] font-extrabold leading-none tracking-[-0.02em] text-p-text mr-1 tabular-nums";
export const RINGKAS_KET = "mt-1.5 text-[13px] text-p-faint";
export const RINGKAS_HP = "hidden max-[760px]:inline";
export const PROGRESS =
  "block mt-3.5 max-[760px]:mt-2.5 h-2 rounded-[99px] bg-p-soft border border-p-line overflow-hidden";
export const PROGRESS_ISI = "block h-full bg-p-green transition-[width] duration-[400ms] ease-p";
export const RINGKAS_SISI = "grid grid-cols-3 max-[760px]:hidden max-[760px]:grid-cols-[1fr]";
export const ringkasSel = (i) =>
  "py-5 px-6 flex flex-col justify-center gap-1.5 " +
  "max-[760px]:flex-row max-[760px]:justify-between max-[760px]:items-baseline max-[760px]:py-3 max-[760px]:px-4" +
  (i > 0 ? " border-l border-p-line max-[760px]:border-l-0 max-[760px]:border-t" : "");
export const RINGKAS_DT = "text-[13px] text-p-muted";
export const RINGKAS_DD = "text-[18px] max-[760px]:text-[15px] font-bold text-p-text tabular-nums whitespace-nowrap";

/* pilihan periode (bulan / tahun) */
export const PERIODE = "flex gap-2.5 max-[760px]:w-full";
export const PERIODE_ITEM = "flex flex-col gap-1 text-[13px] font-semibold text-p-muted max-[760px]:flex-1";

/* ---------- Modal & formulir ---------- */
export const FORM = "flex flex-col gap-[18px]";
export const SECT = "border-none p-0 m-0 min-w-0 flex flex-col gap-3.5";
export const SECT_LANJUT = "border-0 border-t border-p-line pt-5 p-0 m-0 min-w-0 flex flex-col gap-3.5";
export const SECT_TITLE = "float-left w-full p-0 m-0 text-[16px] font-bold text-p-text [&+*]:clear-both";
export const FIELD = "flex flex-col gap-1.5";
export const LABEL = "text-[14px] font-semibold text-p-text";
export const OPSI = "font-normal text-p-muted";
export const NOTE = "text-[13px] leading-[1.45] text-p-muted";
export const FIELD_ERR = "text-[13px] font-semibold text-p-red";
export const ROW2 = "grid grid-cols-[1fr_1fr] gap-3";
export const INPUT =
  "w-full min-h-11 py-3 px-3.5 border border-p-line-strong rounded-[10px] bg-white text-[15px] max-[760px]:text-[16px] text-ink " +
  "placeholder:text-[#9AA8A0] transition-[border-color,box-shadow] duration-200 ease-[ease] hover:border-p-faint " +
  "focus:outline-none focus:border-p-green focus:shadow-[0_0_0_3px_rgba(22,155,98,0.3)] " +
  "aria-invalid:border-p-red aria-invalid:focus:border-p-red aria-invalid:focus:!shadow-[0_0_0_3px_rgba(180,35,24,0.22)]";

/* sakelar centang */
export const SWITCH = "flex items-center gap-2 min-h-8 coarse:min-h-11 mb-2 text-[14px] cursor-pointer";
export const SWITCH_INPUT = "w-[18px] h-[18px] accent-p-green cursor-pointer";

/* kotak info (nama usaha + bulan) */
export const INFO_BOX = "bg-p-soft border border-p-line rounded-[10px] py-3 px-3.5 text-[14px]";
export const INFO_NAMA = "font-bold text-[15px]";
export const INFO_BULAN = "mt-0.5 text-muted text-[13px]";

/* deretan tombol bawah modal */
export const ACTIONS =
  "flex justify-end gap-2.5 mt-1 max-[760px]:flex-wrap max-[760px]:[&>button]:flex-1";
/* tombol yang menempel di kiri (mis. "Hapus catatan") */
export const KIRI = "mr-auto max-[760px]:!basis-full max-[760px]:mr-0 max-[760px]:order-3";
/* deretan tombol yang menempel di bawah modal saat isi panjang */
export const STICKY =
  "sticky -bottom-6 z-[2] !mt-0 -mx-6 -mb-6 py-4 px-6 bg-p-card border-t border-p-line " +
  "max-[760px]:-bottom-5 max-[760px]:-mx-5 max-[760px]:-mb-5 max-[760px]:pt-3.5 max-[760px]:px-5 " +
  "max-[760px]:pb-[calc(14px+env(safe-area-inset-bottom))]";

export const HAPUS_TXT = "text-[15px] leading-[1.6] text-p-muted [&_b]:text-p-text";

/* daftar label–nilai (profil & kredensial) */
export const DATA_LIST =
  "mt-4 mx-0 mb-0 px-4 flex flex-col bg-p-soft border border-p-line rounded-[10px]";
export const DATA_ROW =
  "flex items-baseline justify-between gap-4 py-3 border-b border-p-line last:border-b-0 " +
  "max-[760px]:flex-col max-[760px]:gap-0.5";
export const DATA_DT = "text-[13px] text-p-muted";
export const DATA_DD = "text-[14px] font-semibold text-right text-p-text wrap-anywhere max-[760px]:text-left";

/* dropdown Pilihan: lebar per tempat pakai */
export const PILIH_BAR = "w-[220px] max-[760px]:w-full";
