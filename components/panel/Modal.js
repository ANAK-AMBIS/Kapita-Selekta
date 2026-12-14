"use client";

import { useEffect, useRef } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { ICO_BTN_BIASA } from "./kelas";

/* ukuran kartu modal: biasa (600px), kecil (420px), detail (420px tanpa padding) */
const UKURAN = {
  biasa: "max-w-[600px] p-6 gap-[18px] overflow-y-auto max-[760px]:p-5",
  small: "max-w-[420px] p-6 gap-[18px] overflow-y-auto max-[760px]:p-5",
  pdet: "max-w-[420px] p-0 gap-0 overflow-x-hidden overflow-y-auto",
};

export const MODAL_HEAD = "flex items-center justify-between gap-3";
export const MODAL_TITLE = "text-[20px] font-extrabold tracking-[-0.01em]";

const FOKUSABEL = 'button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';

/* Kerangka modal: tutup lewat klik latar, tombol ✕, atau Esc.
   Fokus dikunci di dalam modal (Tab tidak keluar ke halaman di belakang),
   halaman dikunci dari scroll, dan fokus dikembalikan saat modal ditutup. */
export default function Modal({ title, onClose, ukuran = "biasa", children, hideHead = false }) {
  const kartu = useRef(null);
  const tutup = useRef(onClose);
  tutup.current = onClose;
  /* dicatat saat render pertama, sebelum fokus pindah ke dalam modal */
  const pembuka = useRef(typeof document !== "undefined" ? document.activeElement : null);

  useEffect(() => {
    const asal = pembuka.current;
    const onKey = (e) => {
      if (e.key === "Escape") { tutup.current(); return; }
      if (e.key !== "Tab" || !kartu.current) return;
      const el = [...kartu.current.querySelectorAll(FOKUSABEL)].filter((x) => x.offsetParent !== null);
      if (el.length === 0) return;
      const pertama = el[0], terakhir = el[el.length - 1];
      if (e.shiftKey && (document.activeElement === pertama || document.activeElement === kartu.current)) {
        e.preventDefault(); terakhir.focus();
      } else if (!e.shiftKey && document.activeElement === terakhir) {
        e.preventDefault(); pertama.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    /* fokus awal: elemen bertanda data-autofocus, atau kartu modal itu sendiri */
    if (kartu.current) (kartu.current.querySelector("[data-autofocus]") || kartu.current).focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      if (asal && asal.focus) asal.focus();
    };
  }, []);

  return (
    <div
      className={
        "fixed inset-0 z-50 bg-[rgba(15,26,20,0.5)] flex items-center justify-center p-6 animate-pfade " +
        "max-[760px]:p-0 max-[760px]:items-end"
      }
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={kartu}
        tabIndex={-1}
        className={
          "w-full bg-white rounded-[18px] shadow-[0_24px_64px_rgba(15,26,20,0.25)] flex flex-col " +
          "max-h-[calc(100vh-48px)] outline-none animate-pnaik " +
          "max-[760px]:max-h-[92vh] max-[760px]:rounded-[18px_18px_0_0] max-[760px]:animate-pnaikbawah " +
          UKURAN[ukuran]
        }
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {!hideHead && (
          <div className={MODAL_HEAD}>
            <h2 className={MODAL_TITLE}>{title}</h2>
            <button type="button" className={ICO_BTN_BIASA} aria-label="Tutup" onClick={onClose}>
              <HugeiconsIcon icon={Cancel01Icon} size={18} aria-hidden="true" />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
