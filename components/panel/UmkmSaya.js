"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { PencilEdit02Icon, Shield01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { RTS } from "@/lib/umkm";
import KategoriIcon from "@/components/KategoriIcon";
import { JOIN_BOX, JOIN_TITLE, JOIN_DESC, JOIN_BTN } from "@/components/kelas";
import {
  HEADROW, TITLE, SUBTITLE, HEAD_BTN, BTN_PRIMARY, SPIN, CARD, KODE, FORM, SECT, SECT_TITLE, FIELD, LABEL, NOTE, FIELD_ERR,
  ROW2, INPUT, SWITCH, SWITCH_INPUT, DATA_LIST, DATA_ROW, DATA_DT, DATA_DD,
} from "./kelas";

const KARTU = CARD + " pt-5 px-6 pb-6 max-[760px]:p-4";
const FOTO = "w-24 h-24 max-[760px]:w-[72px] max-[760px]:h-[72px] flex-none rounded-[14px] object-cover border border-p-line";

const MIN_PASS = 8;

/* Tab "UMKM Saya": satu usaha milik akun yang sedang login.
   Hanya data usahanya sendiri; RT dan penghapusan tetap urusan admin. */
export default function UmkmSaya({ umkm: d, akun, onUbah, onGantiSandi }) {
  const [lama, setLama] = useState("");
  const [baru, setBaru] = useState("");
  const [ulang, setUlang] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const [tampil, setTampil] = useState(false);

  const jmlProduk = Array.isArray(d.katalog) ? d.katalog.length : 0;
  const jmlGaleri = Array.isArray(d.galeri) ? d.galeri.length : 0;

  async function submitSandi(e) {
    e.preventDefault();
    if (sibuk) return;
    if (baru.length < MIN_PASS) { setErr("Kata sandi baru minimal " + MIN_PASS + " karakter."); return; }
    if (baru !== ulang) { setErr("Ulangan kata sandi baru tidak sama."); return; }
    if (baru === lama) { setErr("Kata sandi baru harus berbeda dari yang lama."); return; }
    setErr("");
    setOk("");
    setSibuk(true);
    const berhasil = await onGantiSandi(lama, baru);
    setSibuk(false);
    if (berhasil) {
      setLama(""); setBaru(""); setUlang("");
      setOk("Kata sandi berhasil diganti.");
      setTampil(false);
    }
  }

  return (
    <>
      <div className={HEADROW}>
        <div>
          <h1 className={TITLE}>UMKM Saya</h1>
          <p className={SUBTITLE}>Perbarui informasi usaha yang tampil di direktori publik Dusun 6.</p>
        </div>
        <button type="button" className={BTN_PRIMARY + " " + HEAD_BTN} onClick={onUbah}>
          <HugeiconsIcon icon={PencilEdit02Icon} size={18} aria-hidden="true" />
          Ubah data
        </button>
      </div>

      <section className={KARTU} aria-label="Profil usaha">
        <div className="flex items-center max-[760px]:items-start gap-4">
          {d.foto ? (
            <img className={FOTO} src={d.foto} alt={"Foto " + d.nama} />
          ) : (
            <span className={FOTO + " grid place-items-center bg-p-soft text-p-faint border-dashed"}>
              <KategoriIcon kategori={d.kategori} size={34} strokeWidth={1.4} />
            </span>
          )}
          <div className="min-w-0">
            <h2 className="text-[22px] max-[760px]:text-[19px] font-extrabold leading-[1.2] tracking-[-0.01em]">{d.nama}</h2>
            {d.pemilik && <p className="mt-1 text-[14px] text-p-muted">{d.pemilik}</p>}
            <p className="mt-1.5 text-[13px] text-p-faint">
              {d.kategori} &middot; {d.rt || RTS[0]}
            </p>
          </div>
        </div>

        <dl className={DATA_LIST + " !mt-[18px]"}>
          <div className={DATA_ROW}><dt className={DATA_DT}>Alamat usaha</dt><dd className={DATA_DD}>{d.lokasi || "-"}</dd></div>
          <div className={DATA_ROW}><dt className={DATA_DT}>Telepon / WhatsApp</dt><dd className={DATA_DD}>{d.telepon || "-"}</dd></div>
          <div className={DATA_ROW}>
            <dt className={DATA_DT}>Link Google Maps</dt>
            <dd className={DATA_DD}>
              {d.maps_url ? (
                <a href={d.maps_url} target="_blank" rel="noopener noreferrer">Buka di Google Maps</a>
              ) : "-"}
            </dd>
          </div>
          <div className={DATA_ROW}><dt className={DATA_DT}>Katalog produk</dt><dd className={DATA_DD}>{d.produk_aktif ? "Aktif (" + jmlProduk + " produk)" : "Nonaktif (" + jmlProduk + " produk tersimpan)"}</dd></div>
          <div className={DATA_ROW}><dt className={DATA_DT}>Foto galeri</dt><dd className={DATA_DD}>{jmlGaleri} foto</dd></div>
        </dl>

      </section>

      <section className={KARTU} aria-label="Keamanan akun">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-[16px] font-extrabold">
            <HugeiconsIcon icon={Shield01Icon} size={18} aria-hidden="true" />
            Keamanan akun
          </h2>
        </div>

        <div className="mt-4 flex flex-col gap-5">
          <div className={FIELD}>
            <span className={LABEL}>Nama pengguna</span>
            <code className={KODE}>{akun?.username || "-"}</code>
            <span className={NOTE}>Nama pengguna diatur admin dan tidak bisa diubah sendiri.</span>
          </div>

          <form className={FORM} onSubmit={submitSandi} noValidate aria-busy={sibuk}>
            <fieldset className={SECT}>
              <legend className={SECT_TITLE}>Ganti kata sandi</legend>
              <div className={FIELD}>
                <label className={LABEL} htmlFor="fSandiLama">Kata sandi sekarang</label>
                <input
                  id="fSandiLama" className={INPUT} type="password" value={lama}
                  autoComplete="current-password" data-autofocus
                  onChange={(e) => { setLama(e.target.value); setErr(""); setOk(""); }}
                />
              </div>
              <div className={ROW2}>
                <div className={FIELD}>
                  <label className={LABEL} htmlFor="fSandiBaru">Kata sandi baru</label>
                  <input
                    id="fSandiBaru" className={INPUT} type={tampil ? "text" : "password"} value={baru}
                    autoComplete="new-password"
                    onChange={(e) => { setBaru(e.target.value); setErr(""); setOk(""); }}
                  />
                </div>
                <div className={FIELD}>
                  <label className={LABEL} htmlFor="fSandiUlang">Ulangi kata sandi baru</label>
                  <input
                    id="fSandiUlang" className={INPUT} type={tampil ? "text" : "password"} value={ulang}
                    autoComplete="new-password"
                    onChange={(e) => { setUlang(e.target.value); setErr(""); setOk(""); }}
                  />
                </div>
              </div>
              <label className={SWITCH}>
                <input className={SWITCH_INPUT} type="checkbox" checked={tampil} onChange={(e) => setTampil(e.target.checked)} />
                <span>Tampilkan kata sandi</span>
              </label>
              {err && <span className={FIELD_ERR} role="alert">{err}</span>}
              {ok && (
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-p-green-dark" role="status">
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} aria-hidden="true" />
                  {ok}
                </span>
              )}
            </fieldset>

            <div className="flex justify-end">
              <button type="submit" className={BTN_PRIMARY} disabled={sibuk}>
                {sibuk && <span className={SPIN} aria-hidden="true" />}
                {sibuk ? "Menyimpan..." : "Simpan kata sandi"}
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mt-4" aria-label="Pindah atau menutup usaha">
        <div className={JOIN_BOX}>
          <div>
            <h2 className={JOIN_TITLE}>Ingin pindah RT atau menutup usaha?</h2>
            <p className={JOIN_DESC}>Hubungi Pengurus Dusun 6</p>
          </div>
          <a
            className={JOIN_BTN}
            href={"https://wa.me/6281234567890?text=" + encodeURIComponent("Halo, saya ingin pindah RT atau menutup usaha.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi via WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
