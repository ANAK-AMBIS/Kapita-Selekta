"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, Image01Icon } from "@hugeicons/core-free-icons";
import { FOKUS_HIJAU } from "@/components/kelas";

/* tombol panah kiri/kanan */
const NAV =
  "absolute top-1/2 -translate-y-1/2 z-[2] grid place-items-center w-11 h-11 rounded-full border-none cursor-pointer " +
  "bg-[rgba(255,255,255,0.95)] text-ink shadow-[0_6px_18px_rgba(23,36,29,0.18)] transition-[background,color] duration-150 ease-[ease] " +
  "hover:bg-green hover:text-white max-[560px]:hidden " + FOKUS_HIJAU;

/* Carousel foto galeri UMKM: geser (scroll-snap), tombol panah, titik indikator */
export default function GaleriCarousel({ foto = [], nama }) {
  const track = useRef(null);
  const [aktif, setAktif] = useState(0);
  /* jumlah foto yang tampil sekaligus (3 desktop, 2 tablet, 1 ponsel) */
  const [perLayar, setPerLayar] = useState(1);
  /* jumlah posisi geser = jumlah titik, mis. 5 foto tampil 3 -> 3 titik */
  const posisi = Math.max(1, foto.length - perLayar + 1);

  function langkah() {
    const el = track.current;
    const first = el && el.querySelector("[data-i]");
    if (!first) return 0;
    return first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0);
  }

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ukur = () => {
      const step = langkah();
      if (step) setPerLayar(Math.max(1, Math.round((el.clientWidth + 16) / step)));
    };
    ukur();
    const ro = new ResizeObserver(ukur);
    ro.observe(el);
    return () => ro.disconnect();
  }, [foto.length]);

  useEffect(() => {
    setAktif((a) => Math.min(a, posisi - 1));
  }, [posisi]);

  /* posisi aktif dihitung dari posisi geser */
  function onScroll() {
    const el = track.current;
    const step = langkah();
    if (!step) return;
    setAktif(Math.min(posisi - 1, Math.round(el.scrollLeft / step)));
  }

  const ke = (i) => {
    const el = track.current;
    const idx = (i + posisi) % posisi;
    const slide = el && el.querySelector(`[data-i="${idx}"]`);
    if (!slide) return;
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior: "smooth" });
    setAktif(idx);
  };

  if (foto.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2.5 py-12 px-5 border border-dashed border-line rounded-[20px] bg-white text-muted text-[15px] text-center">
        <HugeiconsIcon icon={Image01Icon} size={32} strokeWidth={1.5} aria-hidden="true" />
        <p>Belum ada foto untuk usaha ini.</p>
      </div>
    );
  }

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={"Foto " + nama}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") ke(aktif - 1);
        if (e.key === "ArrowRight") ke(aktif + 1);
      }}
    >
      <div
        className={
          "flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
          "rounded-3xl outline-none focus-visible:shadow-[0_0_0_3px_var(--color-green)]"
        }
        ref={track} tabIndex={0} onScroll={onScroll}>
        {foto.map((src, i) => (
          <figure key={i} className={
            "flex-[0_0_calc((100%-32px)/3)] m-0 snap-start aspect-[4/3] rounded-[20px] overflow-hidden bg-surface " +
            "max-[860px]:basis-[calc((100%-16px)/2)] max-[560px]:basis-[88%]"
          }
          data-i={i} aria-label={`Foto ${i + 1} dari ${foto.length}`}>
            <img className="w-full h-full object-cover block" src={src} alt={`${nama} - foto ${i + 1}`} loading="lazy" />
          </figure>
        ))}
      </div>

      {posisi > 1 && (
        <>
          <button className={NAV + " left-3"} aria-label="Foto sebelumnya" onClick={() => ke(aktif - 1)}>
            <HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={2} aria-hidden="true" />
          </button>
          <button className={NAV + " right-3"} aria-label="Foto berikutnya" onClick={() => ke(aktif + 1)}>
            <HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={2} aria-hidden="true" />
          </button>
          <div className="flex justify-center gap-2 mt-4">
            {Array.from({ length: posisi }, (_, i) => (
              <button
                key={i}
                className={
                  "h-2 p-0 border-none rounded-full cursor-pointer transition-[width,background] duration-200 ease-[ease] " +
                  (i === aktif ? "w-6 bg-green" : "w-2 bg-[#C7D2CE]")
                }
                aria-label={"Ke posisi " + (i + 1) + " dari " + posisi}
                aria-current={i === aktif}
                onClick={() => ke(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
