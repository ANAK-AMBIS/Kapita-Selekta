"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

const LABEL = "text-[13px] font-semibold text-ink";
const INPUT =
  "w-full py-3 px-3.5 border border-line rounded-xl bg-white text-[14px] text-ink placeholder:text-[#9AA8A0] " +
  "transition-[border-color,box-shadow] duration-200 ease-[ease] " +
  "focus:outline-none focus:border-green focus:shadow-[0_0_0_3px_rgba(22,155,98,0.15)]";
const TOMBOL =
  "inline-flex items-center justify-center gap-2 w-full py-4 px-8 border border-transparent rounded-full " +
  "bg-green text-white text-[16px] font-semibold whitespace-nowrap cursor-pointer " +
  "[transition:background_0.2s_ease,color_0.2s_ease,border-color_0.2s_ease,translate_0.15s_ease,box-shadow_0.2s_ease] " +
  "hover:bg-green-dark hover:shadow-[0_6px_16px_rgba(22,155,98,0.3)] hover:-translate-y-0.5";

/* Form login admin → POST /api/auth/login → /panel */
export default function LoginForm() {
  const [nama, setNama] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  /* sudah login → langsung ke panel */
  useEffect(() => {
    api("/auth/me").then(() => router.replace("/panel")).catch(() => {});
  }, [router]);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api("/auth/login", { method: "POST", body: { username: nama, password: pass } });
      router.push("/panel");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <form className="flex flex-col gap-4 text-left" onSubmit={submit}>
      <div className="flex flex-col gap-1.5">
        <label className={LABEL} htmlFor="nama">Nama Pengguna</label>
        <input
          className={INPUT} id="nama" type="text"
          placeholder="Contoh: pemdes" autoComplete="username"
          value={nama} onChange={(e) => setNama(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={LABEL} htmlFor="password">Kata Sandi</label>
        <input
          className={INPUT} id="password" type="password"
          placeholder="••••••••" autoComplete="current-password"
          value={pass} onChange={(e) => setPass(e.target.value)}
        />
      </div>

      {error && <div className="text-[13px] font-semibold text-[#C0392B] bg-[#FDECEA] border border-[#E5B4AE] rounded-[10px] py-2.5 px-3.5">{error}</div>}

      <div className="flex flex-col gap-3 mt-1">
        <button className={TOMBOL} type="submit" disabled={loading}>{loading ? "Memeriksa..." : <>Masuk &rarr;</>}</button>
      </div>
    </form>
  );
}
