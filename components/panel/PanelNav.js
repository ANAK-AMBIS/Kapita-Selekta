import { HugeiconsIcon } from "@hugeicons/react";
import { Store01Icon, Wallet01Icon, Logout03Icon, UserAccountIcon } from "@hugeicons/core-free-icons";

const IKON = {
  kelola: Store01Icon,
  iuran: Wallet01Icon,
  akun: UserAccountIcon,
  saya: Store01Icon,
  "iuran-saya": Wallet01Icon,
};

const TAB_ADMIN = [
  ["kelola", "Data UMKM"],
  ["iuran", "Iuran Bulanan"],
  ["akun", "Akun UMKM"],
];

const TAB_UMKM = [
  ["saya", "UMKM Saya"],
  ["iuran-saya", "Iuran Saya"],
];

const LABEL_ROLE = { admin: "Admin", umkm: "UMKM" };

/* tab utama: garis bawah, menandai halaman yang sedang dibuka */
const tabKelas = (aktif, hp) =>
  "relative inline-flex items-center gap-2 h-full px-3 border-none rounded-none bg-transparent " +
  "text-[14px] leading-none cursor-pointer whitespace-nowrap transition-[color] duration-150 ease-p " +
  "after:content-[''] after:absolute after:left-3 after:right-3 after:-bottom-px after:h-0.5 after:rounded-[2px_2px_0_0] " +
  (hp ? "max-[760px]:flex-1 max-[760px]:justify-center max-[760px]:h-12 " : "") +
  (aktif
    ? "text-p-green-dark font-bold after:bg-p-green"
    : "text-p-muted font-semibold hover:text-p-text after:bg-transparent");

function Tabs({ tab, setTab, daftar, hp = false }) {
  return daftar.map(([id, label]) => (
    <button
      key={id}
      type="button"
      className={tabKelas(tab === id, hp)}
      aria-current={tab === id ? "page" : undefined}
      onClick={() => setTab(id)}
    >
      <HugeiconsIcon icon={IKON[id]} size={18} aria-hidden="true" />
      {label}
    </button>
  ));
}

export default function PanelNav({ tab, setTab, user, role = "admin", onKeluar }) {
  const daftar = role === "admin" ? TAB_ADMIN : TAB_UMKM;

  return (
    <header className="sticky top-0 z-40 bg-p-card border-b border-p-line">
      <div className="max-w-[1280px] mx-auto h-16 px-6 flex items-center justify-start gap-5 max-[760px]:h-[60px] max-[760px]:px-4 max-[760px]:gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <img src="/img/logo-wayhuwi.gif" alt="" width={36} height={36} className="w-[34px] h-[34px] object-contain flex-none" />
          <div className="min-w-0">
            <span className="block overflow-hidden text-ellipsis whitespace-nowrap text-[15px] font-extrabold leading-[1.25] tracking-[-0.2px] text-p-text">
              Panel UMKM Way Huwi
            </span>
            <span className="block text-[12px] leading-[1.3] text-p-muted max-[420px]:hidden">Dusun 6</span>
          </div>
        </div>
        <nav className="flex items-stretch gap-2 h-full max-[760px]:hidden" aria-label="Menu panel">
          <Tabs tab={tab} setTab={setTab} daftar={daftar} />
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <div className="flex items-center gap-2 border-none rounded-[999px] bg-transparent p-0" title={"Masuk sebagai " + user}>
            <span
              className="w-8 h-8 rounded-full grid place-items-center bg-p-soft border border-p-line text-p-text text-[13px] font-bold uppercase"
              aria-hidden="true"
            >
              {(user[0] || "?").toUpperCase()}
            </span>
            <span className="block text-[14px] font-semibold leading-[1.35] text-p-text max-[760px]:hidden">{user}</span>
            <span
              className={
                "py-[3px] px-2 rounded-[99px] border text-[11px] font-extrabold tracking-[0.02em] uppercase max-[1200px]:hidden " +
                (role === "umkm"
                  ? "bg-p-green-soft border-[#BFE3D0] text-p-green-dark"
                  : "bg-p-soft border-p-line text-p-muted")
              }
            >
              {LABEL_ROLE[role] || role}
            </span>
          </div>
          <button
            type="button"
            className={
              "inline-flex items-center gap-1.5 h-10 px-3 rounded-[10px] border border-p-line bg-p-card text-p-muted " +
              "text-[14px] leading-none font-semibold whitespace-nowrap cursor-pointer " +
              "transition-[border-color,color,background] duration-150 ease-[ease] " +
              "hover:border-p-line-strong hover:bg-p-soft hover:text-p-text " +
              "max-[420px]:w-10 max-[420px]:p-0 max-[420px]:justify-center"
            }
            onClick={onKeluar}
          >
            <HugeiconsIcon icon={Logout03Icon} size={18} aria-hidden="true" />
            <span className="max-[420px]:hidden">Keluar</span>
          </button>
        </div>
      </div>
      <nav
        className="hidden max-[760px]:flex gap-5 px-5 pb-3 max-[760px]:px-4 max-[760px]:pb-0 max-[760px]:border-t max-[760px]:border-p-line max-[640px]:justify-center"
        aria-label="Menu panel"
      >
        <Tabs tab={tab} setTab={setTab} daftar={daftar} hp />
      </nav>
    </header>
  );
}
