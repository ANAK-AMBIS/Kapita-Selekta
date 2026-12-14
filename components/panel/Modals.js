"use client";

import { useRef, useState } from "react";
import { KATEGORI } from "@/data/umkm";
import { RTS } from "@/lib/umkm";
import Modal, { MODAL_HEAD, MODAL_TITLE } from "./Modal";
import {
  BTN_PRIMARY, BTN_GHOST, BTN_DANGER, BTN_DANGER_SOLID, SPIN, ICO_BTN_BIASA, KODE, FORM, SECT, SECT_LANJUT, SECT_TITLE,
  FIELD, LABEL, OPSI, NOTE, FIELD_ERR, ROW2, INPUT, SWITCH, SWITCH_INPUT, INFO_BOX, INFO_NAMA, INFO_BULAN, ACTIONS, KIRI,
  STICKY, HAPUS_TXT,
} from "./kelas";
import Pilihan from "./Pilihan";

import KategoriIcon from "@/components/KategoriIcon";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, PencilEdit02Icon, Add01Icon, Image01Icon } from "@hugeicons/core-free-icons";

const MAKS_GALERI = 8;
const MAKS_PRODUK = 20;
const NOMINAL_CEPAT = [5000, 10000, 20000, 50000];

/* ---------- Kelas khusus modal UMKM ---------- */
const DET_FOTO = "block w-full h-[230px] max-[640px]:h-[180px] object-cover border-b border-line";
const DET_ROW = "flex justify-between gap-4 py-3 border-b border-p-line";
const DET_DT = "text-[13px] font-medium tracking-normal normal-case text-p-muted";
const DET_DD = "text-[14px] font-semibold text-right text-ink";

/* pratinjau foto utama */
const FOTO_PREV =
  "w-[88px] h-[88px] rounded-[10px] object-cover border border-p-line-strong grid place-items-center " +
  "text-[12px] text-p-faint bg-p-soft";
/* tombol hapus kecil di pojok foto galeri / produk */
const GAL_DEL =
  "absolute top-1 right-1 grid place-items-center border-none text-white cursor-pointer " +
  "bg-[rgba(23,36,29,0.7)] hover:bg-[#C0392B] ";
/* input dalam kartu produk */
const INPUT_KAT = INPUT;

/* ---------- Detail UMKM ---------- */
export function DetailModal({ umkm: d, akun, onClose, onUbah, onBuatAkun }) {
  return (
    <Modal title={d.nama} onClose={onClose} ukuran="pdet" hideHead>
      {d.foto ? (
        <img className={DET_FOTO} src={d.foto} alt={"Foto " + d.nama} />
      ) : (
        <div
          className={
            DET_FOTO + " !h-[140px] object-cover flex flex-col items-center justify-center gap-2 bg-p-soft text-p-muted text-[13px]"
          }
        >
          <KategoriIcon kategori={d.kategori} size={40} strokeWidth={1.4} />
          <span>Belum ada foto</span>
        </div>
      )}
      <div className={MODAL_HEAD + " pt-5 px-6"}>
        <h2 className={MODAL_TITLE}>{d.nama}</h2>
        <button type="button" className={ICO_BTN_BIASA} aria-label="Tutup" onClick={onClose}><HugeiconsIcon icon={Cancel01Icon} size={18} aria-hidden="true" /></button>
      </div>
      {d.pemilik && <p className="px-6 mt-0.5 text-[14px] text-muted">{d.pemilik}</p>}
      <dl className="mt-4 mx-6 mb-0 px-4 flex flex-col gap-0 bg-p-soft border border-p-line rounded-[10px]">
        <div className={DET_ROW}><dt className={DET_DT}>Kategori</dt><dd className={DET_DD}>{d.kategori}</dd></div>
        <div className={DET_ROW}><dt className={DET_DT}>RT</dt><dd className={DET_DD}>{d.rt || "-"}</dd></div>
        <div className={DET_ROW}><dt className={DET_DT}>Alamat usaha</dt><dd className={DET_DD}>{d.lokasi || "-"}</dd></div>
        <div className={DET_ROW}><dt className={DET_DT}>Katalog</dt><dd className={DET_DD}>{d.produk_aktif ? "Aktif" : "Nonaktif"}</dd></div>
        {akun && (
          <div className={DET_ROW}>
            <dt className={DET_DT}>Akun panel</dt>
            <dd className={DET_DD}><code className={KODE}>{akun.username}</code>{akun.aktif ? "" : " (nonaktif)"}</dd>
          </div>
        )}
      </dl>
      <div className={ACTIONS + " pt-5 px-6 pb-6"}>
        <button type="button" className={BTN_GHOST} onClick={onClose}>Tutup</button>
        {!akun && onBuatAkun && (
          <button type="button" className={BTN_GHOST} onClick={onBuatAkun}>Buatkan akun</button>
        )}
        <button type="button" className={BTN_PRIMARY} onClick={onUbah}>
          <HugeiconsIcon icon={PencilEdit02Icon} size={18} aria-hidden="true" />
          Ubah data
        </button>
      </div>
    </Modal>
  );
}

/* ---------- Tambah / Ubah UMKM ---------- */

/* perkecil foto (sisi terpanjang maks `maks` px) supaya hemat ruang di database */
function kecilkanFoto(file, done, maks = 400) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new window.Image();
    img.onload = () => {
      const s = Math.min(1, maks / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * s));
      c.height = Math.max(1, Math.round(img.height * s));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      done(c.toDataURL("image/jpeg", 0.75));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

/* tombol pemilih file yang bisa dijangkau keyboard (input file-nya disembunyikan) */
function PilihFile({ className, multiple = false, onPilih, ariaLabel, children }) {
  const input = useRef(null);
  return (
    <>
      <button type="button" className={className} aria-label={ariaLabel} onClick={() => input.current.click()}>
        {children}
      </button>
      <input ref={input} type="file" accept="image/*" multiple={multiple} hidden tabIndex={-1} onChange={onPilih} />
    </>
  );
}

const kosongkanProduk = () => ({ nama: "", harga: "", keterangan: "", foto: "" });

/* awal: data UMKM yang diubah, atau null untuk tambah baru.
   kunciRt: role umkm tidak boleh memindah RT (hanya admin). */
export function UmkmFormModal({ awal, rtDefault, kunciRt = false, onSimpan, onClose }) {
  const [f, setF] = useState(() => ({
    nama: awal?.nama || "",
    pemilik: awal?.pemilik || "",
    kategori: awal?.kategori || KATEGORI[0],
    rt: awal?.rt || rtDefault,
    lokasi: awal?.lokasi || "",
    maps_url: awal?.maps_url || "",
    foto: awal?.foto || "",
    galeri: Array.isArray(awal?.galeri) ? awal.galeri : [],
    produk_aktif: awal?.produk_aktif === true,
    katalog: Array.isArray(awal?.katalog)
      ? awal.katalog.map((p) => ({ nama: p.nama || "", harga: p.harga ?? "", keterangan: p.keterangan || "", foto: p.foto || "" }))
      : [],
  }));
  const [awalJson] = useState(() => JSON.stringify(f));
  const [errNama, setErrNama] = useState("");
  const [errProduk, setErrProduk] = useState(-1); /* indeks produk tanpa nama */
  const [sibuk, setSibuk] = useState(false);
  const ubah = (k) => (e) => setF({ ...f, [k]: e.target.value });

  /* jangan buang isian tanpa bertanya */
  function tutup() {
    if (sibuk) return;
    if (JSON.stringify(f) !== awalJson && !window.confirm("Perubahan belum disimpan. Tutup dan buang perubahan?")) return;
    onClose();
  }

  function pilihFoto(e) {
    const file = e.target.files && e.target.files[0];
    e.target.value = ""; /* agar file sama bisa dipilih lagi */
    if (file) kecilkanFoto(file, (foto) => setF((prev) => ({ ...prev, foto })));
  }

  function tambahGaleri(e) {
    const files = Array.from(e.target.files || []).slice(0, MAKS_GALERI - f.galeri.length);
    e.target.value = "";
    files.forEach((file) =>
      kecilkanFoto(file, (foto) => setF((prev) => (
        prev.galeri.length >= MAKS_GALERI ? prev : { ...prev, galeri: [...prev.galeri, foto] }
      )), 1000)
    );
  }
  const ubahProduk = (i, k, v) => setF((prev) => ({
    ...prev, katalog: prev.katalog.map((p, j) => (j === i ? { ...p, [k]: v } : p)),
  }));
  const tambahProduk = () => setF((prev) => (
    prev.katalog.length >= MAKS_PRODUK ? prev : { ...prev, katalog: [...prev.katalog, kosongkanProduk()] }
  ));
  const hapusProduk = (i) => { setErrProduk(-1); setF((prev) => ({ ...prev, katalog: prev.katalog.filter((_, j) => j !== i) })); };
  function fotoProduk(i, e) {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (file) kecilkanFoto(file, (foto) => ubahProduk(i, "foto", foto), 600);
  }

  const hapusGaleri = (i) => setF((prev) => ({ ...prev, galeri: prev.galeri.filter((_, j) => j !== i) }));

  async function submit(e) {
    e.preventDefault();
    if (sibuk) return;
    const tanpaNama = f.katalog.findIndex((p) => !p.nama.trim());
    setErrNama(f.nama.trim() ? "" : "Isi nama usaha, misalnya Warung Bu Sari.");
    setErrProduk(tanpaNama);
    /* fokus ke kolom pertama yang salah */
    if (!f.nama.trim()) { document.getElementById("fNama")?.focus(); return; }
    if (tanpaNama >= 0) { document.getElementById("fProduk" + tanpaNama)?.focus(); return; }

    setSibuk(true);
    const ok = await onSimpan({
      nama: f.nama.trim(), pemilik: f.pemilik.trim(), kategori: f.kategori,
      rt: f.rt, lokasi: f.lokasi.trim(), maps_url: f.maps_url.trim(), foto: f.foto || null, galeri: f.galeri,
      produk_aktif: f.produk_aktif,
      katalog: f.katalog.map((p) => ({
        nama: p.nama.trim(),
        harga: p.harga === "" ? null : Math.round(Number(p.harga)),
        keterangan: p.keterangan.trim(),
        foto: p.foto || null,
      })),
    });
    if (!ok) setSibuk(false);
  }

  return (
    <Modal title={awal ? "Ubah UMKM" : "Tambah UMKM"} onClose={tutup}>
      <form onSubmit={submit} className={FORM} noValidate aria-busy={sibuk}>
        <fieldset className={SECT}>
        <legend className={SECT_TITLE}>Info usaha</legend>
        <div className={FIELD}>
          <label className={LABEL} htmlFor="fNama">Nama usaha</label>
          <input
            id="fNama" className={INPUT} value={f.nama} placeholder="Contoh: Warung Bu Sari" data-autofocus
            onChange={(e) => { ubah("nama")(e); if (errNama && e.target.value.trim()) setErrNama(""); }}
            aria-invalid={errNama ? true : undefined}
            aria-describedby={errNama ? "errNama" : undefined}
          />
          {errNama && <span className={FIELD_ERR} id="errNama" role="alert">{errNama}</span>}
        </div>
        <div className={FIELD}>
          <label className={LABEL} htmlFor="fPemilik">Nama pemilik <span className={OPSI}>(opsional)</span></label>
          <input id="fPemilik" className={INPUT} value={f.pemilik} onChange={ubah("pemilik")} placeholder="Contoh: Sari Wulandari" autoComplete="off" />
        </div>
        <div className={ROW2}>
          <div className={FIELD}>
            <span className={LABEL} id="lblKategori">Kategori</span>
            <Pilihan id="fKategori" labelId="lblKategori" value={f.kategori} options={KATEGORI} onChange={(v) => setF({ ...f, kategori: v })} />
          </div>
          <div className={FIELD}>
            <span className={LABEL} id="lblRt">RT</span>
            {kunciRt ? (
              <>
                <div
                  className="min-h-11 flex items-center px-3 border border-dashed border-p-line-strong rounded-[10px] text-p-muted text-[14px]"
                  aria-labelledby="lblRt">{f.rt}</div>
                <span className={NOTE}>RT hanya bisa diubah admin. Hubungi admin bila usaha pindah RT.</span>
              </>
            ) : (
              <Pilihan id="fRt" labelId="lblRt" value={f.rt} options={RTS} onChange={(v) => setF({ ...f, rt: v })} />
            )}
          </div>
        </div>
        <div className={FIELD}>
          <label className={LABEL} htmlFor="fLokasi">Alamat <span className={OPSI}>(opsional)</span></label>
          <input id="fLokasi" className={INPUT} value={f.lokasi} onChange={ubah("lokasi")} placeholder="Contoh: Jl. Raya Way Huwi" autoComplete="off" />
        </div>
        <div className={FIELD}>
          <label className={LABEL} htmlFor="fMaps">Link Google Maps <span className={OPSI}>(opsional)</span></label>
          <input id="fMaps" className={INPUT} type="url" inputMode="url" value={f.maps_url} onChange={ubah("maps_url")} placeholder="https://maps.app.goo.gl/..." aria-describedby="noteMaps" />
          <span className={NOTE} id="noteMaps">Di Google Maps, buka lokasi usaha, tekan Bagikan, lalu tempel tautannya di sini.</span>
        </div>
        </fieldset>
        <fieldset className={SECT_LANJUT}>
        <legend className={SECT_TITLE}>Foto</legend>
        <div className={FIELD}>
          <span className={LABEL}>Foto utama <span className={OPSI}>(opsional)</span></span>
          <div className="flex items-center gap-3.5 max-[640px]:flex-col max-[640px]:items-start">
            {f.foto ? (
              <img className={FOTO_PREV} src={f.foto} alt="Pratinjau foto usaha" width={88} height={88} />
            ) : (
              <span className={FOTO_PREV + " shrink-0 border-dashed"}><HugeiconsIcon icon={Image01Icon} size={28} aria-hidden="true" /></span>
            )}
            <div className="flex flex-col gap-2">
              <PilihFile className={BTN_GHOST + " !min-h-10 coarse:!min-h-11 w-fit"} onPilih={pilihFoto}>
                {f.foto ? "Ganti foto" : "Pilih foto"}
              </PilihFile>
              {f.foto && (
                <button type="button" className={BTN_DANGER} onClick={() => setF({ ...f, foto: "" })}>Hapus foto</button>
              )}
            </div>
          </div>
          <span className={NOTE}>Ukuran foto dikecilkan otomatis jadi maksimal 400px.</span>
        </div>
        <div className={FIELD}>
          <span className={LABEL}>Galeri <span className={OPSI}>({f.galeri.length} dari {MAKS_GALERI})</span></span>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-2">
            {f.galeri.map((src, i) => (
              <div key={i} className="relative aspect-square rounded-[10px] overflow-hidden border border-line">
                <img className="w-full h-full object-cover block" src={src} alt={"Foto galeri " + (i + 1)} />
                <button
                  type="button"
                  className={GAL_DEL + "w-7 h-7 coarse:w-9 coarse:h-9 rounded-full"}
                  aria-label={"Hapus foto galeri " + (i + 1)} onClick={() => hapusGaleri(i)}>
                  <HugeiconsIcon icon={Cancel01Icon} size={14} aria-hidden="true" />
                </button>
              </div>
            ))}
            {f.galeri.length < MAKS_GALERI && (
              <PilihFile
                className={
                  "flex flex-col items-center justify-center justify-items-center gap-0.5 aspect-square border border-dashed border-p-line-strong rounded-[10px] " +
                  "text-[13px] leading-[normal] font-semibold text-p-green-dark cursor-pointer bg-surface " +
                  "hover:border-p-green hover:bg-green-light"
                }
                multiple onPilih={tambahGaleri} ariaLabel="Tambah foto galeri">
                <HugeiconsIcon icon={Add01Icon} size={20} aria-hidden="true" />
                Tambah
              </PilihFile>
            )}
          </div>
          <span className={NOTE}>Muncul sebagai slide foto di halaman detail usaha (maksimal 1000px).</span>
        </div>
        </fieldset>
        <fieldset className={SECT_LANJUT}>
        <legend className={SECT_TITLE}>Katalog produk</legend>
        <div className={FIELD}>
          <span className={LABEL}>Produk <span className={OPSI}>({f.katalog.length} dari {MAKS_PRODUK})</span></span>
          <label className={SWITCH}>
            <input className={SWITCH_INPUT} type="checkbox" checked={f.produk_aktif} onChange={(e) => setF({ ...f, produk_aktif: e.target.checked })} />
            <span>Tampilkan katalog di halaman detail</span>
          </label>
          <div className="flex flex-col gap-2.5">
            {f.katalog.map((p, i) => (
              <div
                key={i}
                className={
                  "flex gap-2.5 items-start p-2.5 border rounded-xl bg-p-soft " +
                  (errProduk === i ? "border-p-red" : "border-p-line")
                }
              >
                <PilihFile
                  className={
                    "flex-none grid place-items-center w-[72px] h-[72px] p-0 overflow-hidden cursor-pointer " +
                    "border border-dashed border-p-line-strong rounded-[10px] bg-p-card " +
                    "text-[12px] leading-[normal] font-medium text-p-muted hover:border-p-green"
                  }
                  onPilih={(e) => fotoProduk(i, e)} ariaLabel={(p.foto ? "Ganti" : "Pilih") + " foto produk " + (i + 1)}>
                  {p.foto ? <img className="w-full h-full object-cover" src={p.foto} alt="" /> : <span aria-hidden="true">+ Foto</span>}
                </PilihFile>
                <div className="flex-1 min-w-0 grid grid-cols-[1fr_1fr] max-[520px]:grid-cols-[1fr] gap-1.5">
                  <input
                    id={"fProduk" + i} className={INPUT} value={p.nama} placeholder="Nama produk" maxLength={80}
                    aria-label={"Nama produk " + (i + 1)}
                    aria-invalid={errProduk === i ? true : undefined}
                    aria-describedby={errProduk === i ? "errProduk" : undefined}
                    onChange={(e) => { ubahProduk(i, "nama", e.target.value); if (errProduk === i && e.target.value.trim()) setErrProduk(-1); }}
                  />
                  <input className={INPUT} type="number" inputMode="numeric" min="0" step="500" value={p.harga} onChange={(e) => ubahProduk(i, "harga", e.target.value)} placeholder="Harga (Rp, opsional)" aria-label={"Harga produk " + (i + 1)} />
                  <input className={INPUT_KAT + " col-[1/-1]"} value={p.keterangan} onChange={(e) => ubahProduk(i, "keterangan", e.target.value)} placeholder="Keterangan singkat (opsional)" aria-label={"Keterangan produk " + (i + 1)} maxLength={300} />
                  {errProduk === i && (
                    <span className={FIELD_ERR + " col-[1/-1]"} id="errProduk" role="alert">Produk nomor {i + 1} belum diberi nama. Isi namanya atau hapus produk ini.</span>
                  )}
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  {p.foto && <button type="button" className={BTN_GHOST} onClick={() => ubahProduk(i, "foto", "")}>Hapus foto</button>}
                  <button type="button" className={GAL_DEL + "w-9 h-9 coarse:w-11 coarse:h-11 rounded-[10px]"} aria-label={"Hapus produk " + (i + 1)} onClick={() => hapusProduk(i)}>
                    <HugeiconsIcon icon={Cancel01Icon} size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {f.katalog.length < MAKS_PRODUK && (
            <button type="button" className={BTN_GHOST + " mt-2 self-start"} onClick={tambahProduk}>
              <HugeiconsIcon icon={Add01Icon} size={18} aria-hidden="true" />
              Tambah produk
            </button>
          )}
          <span className={NOTE}>
            {f.produk_aktif ? "Pengunjung bisa melihat daftar produk ini." : "Produk tetap tersimpan, tapi pengunjung hanya melihat tulisan bahwa katalog belum aktif."}
          </span>
        </div>
        </fieldset>
        <div className={ACTIONS + " " + STICKY}>
          <button type="button" className={BTN_GHOST} onClick={tutup} disabled={sibuk}>Batal</button>
          <button type="submit" className={BTN_PRIMARY} disabled={sibuk}>
            {sibuk && <span className={SPIN} aria-hidden="true" />}
            {sibuk ? "Menyimpan..." : awal ? "Simpan perubahan" : "Simpan"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

/* ---------- Konfirmasi hapus ---------- */
export function HapusModal({ umkm: d, jmlIuran, onHapus, onClose }) {
  const [sibuk, setSibuk] = useState(false);
  async function hapus() {
    setSibuk(true);
    const ok = await onHapus();
    if (!ok) setSibuk(false);
  }
  return (
    <Modal title="Hapus UMKM?" onClose={() => { if (!sibuk) onClose(); }} ukuran="small">
      <p className={HAPUS_TXT}>
        <b>{d.nama}</b> akan dihapus dari direktori.
        {jmlIuran > 0 && <> Sebanyak <b>{jmlIuran} catatan iuran</b> milik usaha ini juga ikut terhapus.</>}
        {" "}Tindakan ini tidak bisa dibatalkan.
      </p>
      <div className={ACTIONS}>
        <button type="button" className={BTN_GHOST} onClick={onClose} data-autofocus disabled={sibuk}>Batal</button>
        <button type="button" className={BTN_DANGER_SOLID} onClick={hapus} disabled={sibuk}>
          {sibuk && <span className={SPIN} aria-hidden="true" />}
          {sibuk ? "Menghapus..." : "Ya, hapus"}
        </button>
      </div>
    </Modal>
  );
}

/* ---------- Bayar iuran ---------- */
export function IuranModal({ paying, nilaiAwal, onSimpan, onHapus, onClose }) {
  const [nominal, setNominal] = useState(nilaiAwal > 0 ? nilaiAwal : 10000);
  const [sibuk, setSibuk] = useState(""); /* "", "simpan", atau "hapus" */
  const [err, setErr] = useState("");

  async function jalankan(jenis, fn) {
    if (sibuk) return;
    setSibuk(jenis);
    const ok = await fn();
    if (!ok) setSibuk("");
  }
  function simpan(e) {
    e.preventDefault();
    const v = Math.max(0, Number(nominal) || 0);
    if (v <= 0) {
      setErr(nilaiAwal > 0
        ? "Isi nominal lebih dari 0. Untuk membatalkan pembayaran, pakai tombol Hapus catatan."
        : "Isi nominal lebih dari 0.");
      document.getElementById("fNominal")?.focus();
      return;
    }
    jalankan("simpan", () => onSimpan(v));
  }

  return (
    <Modal title={nilaiAwal > 0 ? "Ubah iuran" : "Catat iuran"} onClose={() => { if (!sibuk) onClose(); }} ukuran="small">
      <div className={INFO_BOX}>
        <div className={INFO_NAMA}>{paying.nama}</div>
        <div className={INFO_BULAN}>{paying.bulanTeks}</div>
      </div>
      <form className={FORM} onSubmit={simpan} noValidate aria-busy={!!sibuk}>
      <div className={FIELD}>
        <label className={LABEL} htmlFor="fNominal">Nominal (Rp)</label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Nominal cepat">
          {NOMINAL_CEPAT.map((n) => (
            <button
              key={n} type="button"
              className={
                "min-h-10 coarse:min-h-11 px-3.5 rounded-[10px] border text-[13px] leading-[normal] font-semibold cursor-pointer tabular-nums " +
                (Number(nominal) === n
                  ? "bg-p-green-soft border-p-green text-p-green-dark"
                  : "bg-p-card border-p-line-strong text-p-text hover:border-p-faint")
              }
              aria-pressed={Number(nominal) === n}
              onClick={() => { setNominal(n); setErr(""); }}
            >
              {n.toLocaleString("id-ID")}
            </button>
          ))}
        </div>
        <input
          id="fNominal" className={INPUT} type="number" inputMode="numeric" min={0} step={500}
          value={nominal}
          onChange={(e) => { setNominal(e.target.value); setErr(""); }}
          onFocus={(e) => e.target.select()}
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? "errNominal" : undefined}
          data-autofocus
        />
        {err && <span className={FIELD_ERR} id="errNominal" role="alert">{err}</span>}
      </div>
      <div className={ACTIONS}>
        {nilaiAwal > 0 && (
          <button type="button" className={BTN_DANGER + " " + KIRI} disabled={!!sibuk} onClick={() => jalankan("hapus", onHapus)}>
            {sibuk === "hapus" ? "Menghapus..." : "Hapus catatan"}
          </button>
        )}
        <button type="button" className={BTN_GHOST} onClick={onClose} disabled={!!sibuk}>Batal</button>
        <button type="submit" className={BTN_PRIMARY} disabled={!!sibuk}>
          {sibuk === "simpan" && <span className={SPIN} aria-hidden="true" />}
          {sibuk === "simpan" ? "Menyimpan..." : "Simpan"}
        </button>
      </div>
      </form>
    </Modal>
  );
}
