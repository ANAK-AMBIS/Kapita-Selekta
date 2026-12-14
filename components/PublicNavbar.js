"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Cancel01Icon, Login03Icon } from "@hugeicons/core-free-icons";
import { CONTAINER, FOKUS_HIJAU } from "@/components/kelas";

/* ============================================================
   Navbar publik. variant="overlay": transparan di atas hero,
   berubah putih setelah di-scroll. variant="solid": selalu putih.
   ============================================================ */

const LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/#direktori", label: "Direktori" },
  { href: "/#tentang", label: "Tentang" },
];

export default function PublicNavbar({ variant = "overlay" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = variant === "solid" || scrolled || open;

  return (
    <header
      className={
        "fixed top-0 left-0 right-0 z-50 border-b transition-[background,box-shadow,border-color] duration-[250ms] ease-[ease] " +
        (solid
          ? "bg-[rgba(255,255,255,0.92)] backdrop-blur-[12px] border-line shadow-[0_6px_24px_rgba(23,36,29,0.06)]"
          : "bg-transparent border-transparent")
      }
    >
      <div className={CONTAINER + " flex items-center justify-between gap-6 h-[72px] max-[768px]:h-16"}>
        <Link
          href="/"
          className={"flex items-center gap-2.5 " + FOKUS_HIJAU + (solid ? " text-ink" : " text-white")}
          onClick={() => setOpen(false)}
        >
          <img
            className={
              "grid place-items-center w-10 h-10 object-contain text-white" +
              (solid ? "" : " drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]")
            }
            src="/img/logo-wayhuwi.gif" alt="" width={40} height={40}
          />
          <span className="flex flex-col leading-[1.2]">
            <b className="text-[16px] font-extrabold">UMKM Way Huwi</b>
            <small className={"text-[12px]" + (solid ? " text-muted" : " opacity-80")}>Dusun 6 - Desa Way Huwi</small>
          </span>
        </Link>

        <nav
          className={
            "flex items-center gap-1.5 max-[768px]:absolute max-[768px]:top-16 max-[768px]:left-0 max-[768px]:right-0 " +
            "max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-1 max-[768px]:px-4 max-[768px]:pt-3 max-[768px]:pb-[18px] " +
            "max-[768px]:bg-white max-[768px]:border-b max-[768px]:border-line max-[768px]:shadow-[0_16px_30px_rgba(23,36,29,0.1)]" +
            (open ? "" : " max-[768px]:hidden")
          }
          aria-label="Navigasi utama"
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                "px-3.5 py-2 max-[768px]:py-3 rounded-full text-[15px] font-semibold transition-[background,color] duration-150 ease-[ease] max-[768px]:text-ink " +
                FOKUS_HIJAU +
                (solid
                  ? " text-ink hover:bg-green-light hover:text-green-dark max-[768px]:hover:text-green-dark"
                  : " text-[rgba(255,255,255,0.92)] hover:bg-[rgba(255,255,255,0.15)] hover:text-white")
              }
              onClick={(e) => {
                setOpen(false);
                /* sudah di beranda: cukup gulir ke atas, tanpa minta ulang data ke server */
                if (l.href === "/" && pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/loginadmin"
            className={
              "inline-flex items-center gap-2 ml-2 px-[18px] py-2.5 rounded-full text-[14px] font-bold " +
              "transition-[background,color,transform] duration-150 ease-[ease] hover:-translate-y-px " +
              "max-[768px]:mt-1.5 max-[768px]:ml-0 max-[768px]:justify-center max-[768px]:bg-green max-[768px]:text-white " +
              FOKUS_HIJAU +
              (solid ? " bg-green text-white hover:bg-green-dark max-[768px]:hover:bg-green-dark" : " bg-white text-green-dark")
            }
            onClick={() => setOpen(false)}
          >
            <HugeiconsIcon icon={Login03Icon} size={17} strokeWidth={2} aria-hidden="true" />
            Masuk
          </Link>
        </nav>

        <button
          className={
            "hidden max-[768px]:grid place-items-center w-[42px] h-[42px] rounded-xl border-none cursor-pointer " +
            FOKUS_HIJAU +
            (solid ? " bg-green-light text-green-dark" : " bg-[rgba(255,255,255,0.18)] text-white")
          }
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={22} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
