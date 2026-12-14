"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { FavouriteIcon } from "@hugeicons/core-free-icons";
import { api } from "@/lib/api";

/* Tombol love: satu kali per device (cookie), tanpa login */
export default function LoveButton({ umkmId, initialCount = 0 }) {
  const [count, setCount] = useState(initialCount);
  const [loved, setLoved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pop, setPop] = useState(false);

  useEffect(() => {
    let batal = false;
    api("/umkm/" + umkmId + "/love")
      .then((r) => { if (!batal) { setCount(r.count); setLoved(r.loved); } })
      .catch(() => {});
    return () => { batal = true; };
  }, [umkmId]);

  async function toggle() {
    if (busy) return;
    const sebelum = { count, loved };
    const next = !loved;
    /* optimistis, dikembalikan bila gagal */
    setLoved(next);
    setCount((c) => Math.max(0, c + (next ? 1 : -1)));
    if (next) { setPop(true); setTimeout(() => setPop(false), 400); }
    setBusy(true);
    try {
      const r = await api("/umkm/" + umkmId + "/love", { method: next ? "POST" : "DELETE" });
      setCount(r.count);
      setLoved(r.loved);
    } catch {
      setCount(sebelum.count);
      setLoved(sebelum.loved);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      className={
        "inline-flex items-center gap-1.5 h-11 px-3.5 rounded-full border cursor-pointer text-[length:inherit] leading-[inherit] font-semibold " +
        "transition-[border-color,color,background] duration-150 ease-[ease] disabled:cursor-wait " +
        "focus-visible:outline-3 focus-visible:outline-[#e11d48] focus-visible:outline-offset-2 " +
        "max-[860px]:shadow-[0_4px_14px_rgba(23,36,29,0.15)] " +
        (loved
          ? "border-[#fecdd3] text-[#e11d48] bg-[#fff1f2]"
          : "border-line bg-white text-ink hover:border-[#e11d48] hover:text-[#e11d48] hover:bg-[#fff1f2]")
      }
      onClick={toggle}
      disabled={busy}
      aria-pressed={loved}
      aria-label={loved ? "Batalkan love" : "Beri love"}
      title={loved ? "Batalkan love" : "Beri love"}
    >
      <HugeiconsIcon
        icon={FavouriteIcon} size={20} strokeWidth={1.8} fill={loved ? "currentColor" : "none"}
        className={pop ? "animate-love-pop" : undefined} aria-hidden="true"
      />
      <span>{count}</span>
    </button>
  );
}
