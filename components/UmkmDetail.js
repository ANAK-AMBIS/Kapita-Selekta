import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Location01Icon,
  Clock01Icon,
  Home01Icon,
  PackageIcon,
  MapsLocation01Icon,
  WhatsappIcon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { KATEGORI } from "@/data/umkm";
import { gradClass } from "@/lib/umkm";
import PublicNavbar from "@/components/PublicNavbar";
import PublicFooter from "@/components/PublicFooter";
import JoinCta from "@/components/JoinCta";
import KategoriIcon from "@/components/KategoriIcon";
import UmkmCard from "@/components/UmkmCard";
import ShareButton from "@/components/ShareButton";
import LoveButton from "@/components/LoveButton";
import GaleriCarousel from "@/components/GaleriCarousel";
import { CONTAINER, FOKUS_HIJAU, IKON_KATEGORI } from "@/components/kelas";

/* nomor lokal "0857-..." → "62857..." untuk tautan WhatsApp */
const nomorWa = (tel) => tel.replace(/[^0-9]/g, "").replace(/^0/, "62");

/* link Google Maps tersimpan, atau pencarian dari alamat usaha + wilayah desa */
const linkMaps = (d) =>
  d.maps_url ||
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent([d.nama, d.lokasi, "Way Huwi, Jati Agung, Lampung Selatan"].filter(Boolean).join(", "));

/* alamat + wilayah desa tanpa mengulang "Way Huwi" */
const alamatLengkap = (lokasi) =>
  /way\s*hu?wi/i.test(lokasi) ? lokasi + ", Jati Agung, Lampung Selatan" : lokasi + ", Way Huwi, Jati Agung, Lampung Selatan";

/* peta embed resmi Google Maps (tanpa API key): titik koordinat bila ada, selain itu pencarian */
const embedMaps = (d) => {
  const q = d.lat != null && d.lng != null
    ? d.lat + "," + d.lng
    : [d.nama, d.lokasi, "Way Huwi, Jati Agung, Lampung Selatan"].filter(Boolean).join(", ");
  return "https://www.google.com/maps?q=" + encodeURIComponent(q) + "&z=17&hl=id&output=embed";
};

const rupiah = (n) => "Rp " + Number(n).toLocaleString("id-ID");

const Ico = ({ icon, size = 20, className }) => (
  <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} className={className} aria-hidden="true" />
);

/* kelas yang dipakai berulang di halaman ini */
const KEPALA = "flex items-end justify-between gap-4 mb-5";
const JUDUL = "text-[26px] tracking-[-0.01em] text-ink";
const JUMLAH = "text-[14px] text-muted";
const LIHAT_SEMUA = "inline-flex items-center gap-1 text-[14px] font-bold text-green-dark hover:underline";
const KOTAK_IKON = "flex-none grid place-items-center w-11 h-11 rounded-[14px] bg-green-light text-green-dark";
const TOMBOL =
  "inline-flex items-center gap-2 py-[13px] px-5 rounded-full text-[15px] font-bold whitespace-nowrap " +
  "transition-[background,border-color,color,translate] duration-150 ease-[ease] hover:-translate-y-px " +
  "max-[560px]:flex-1 max-[560px]:justify-center " + FOKUS_HIJAU;

/* Halaman detail satu UMKM: /umkm/<id> (data diambil di server) */
export default function UmkmDetail({ umkm: d, lainnya = [], love = 0 }) {
  const info = [
    { icon: Location01Icon, label: "Alamat", value: d.lokasi },
    { icon: Home01Icon, label: "Wilayah", value: d.rt ? d.rt + ", Dusun 6" : null },
    { icon: Clock01Icon, label: "Jam buka", value: d.jam },
  ].filter((x) => x.value);
  const katalog = d.produk_aktif && Array.isArray(d.katalog) ? d.katalog : [];
  const linkWa = (pesan) => "https://wa.me/" + nomorWa(d.telepon) + "?text=" + encodeURIComponent(pesan);

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <PublicNavbar variant="solid" />

      <main className={CONTAINER + " flex-1 pt-[100px] pb-[72px] max-[560px]:pt-[84px]"}>
        <nav className="flex items-center gap-1.5 flex-wrap mb-6 text-[14px] text-muted" aria-label="Breadcrumb">
          <Link href="/" className="text-muted hover:text-green-dark">Beranda</Link>
          <Ico icon={ArrowRight01Icon} size={14} />
          <Link href="/#direktori" className="text-muted hover:text-green-dark">Direktori</Link>
          <Ico icon={ArrowRight01Icon} size={14} />
          <span aria-current="page" className="text-ink font-semibold">{d.nama}</span>
        </nav>

        <article
          className={
            "relative grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-12 items-stretch p-5 bg-white border border-line rounded-[28px] " +
            "shadow-[0_18px_50px_rgba(23,36,29,0.07)] max-[860px]:grid-cols-1 max-[860px]:gap-5 max-[860px]:p-3.5 max-[860px]:rounded-[22px]"
          }
        >
          <div className="absolute top-5 right-5 z-[5] flex gap-2 items-center max-[860px]:top-6 max-[860px]:right-6">
            <LoveButton umkmId={d.id} initialCount={love} />
            <ShareButton title={d.nama + " - UMKM Way Huwi"} text={"Cek " + d.nama + " di direktori UMKM Way Huwi:"} />
          </div>
          <div>
            {d.foto ? (
              <img className="w-full aspect-[4/3] object-cover rounded-[20px] grid place-items-center" src={d.foto} alt={d.nama} />
            ) : (
              <div className={"w-full aspect-[4/3] object-cover rounded-[20px] grid place-items-center text-[64px] " + gradClass(d.kategori, KATEGORI)}>
                <KategoriIcon kategori={d.kategori} size={110} strokeWidth={1.3} className={IKON_KATEGORI} />
              </div>
            )}
          </div>

          <div
            className={
              "flex flex-col items-start justify-center gap-0 py-4 pr-6 pl-0 " +
              "max-[860px]:pt-1 max-[860px]:px-2 max-[860px]:pb-3"
            }
          >
            <h1 className="text-[36px] leading-[1.12] tracking-[-0.02em] text-ink pr-[150px] max-[860px]:text-[28px] max-[860px]:pr-0">
              {d.nama}
            </h1>
            {d.pemilik && (
              <p className="inline-flex items-center gap-1.5 mt-2 text-[15px] text-muted">
                Pemilik: <b className="text-ink font-bold">{d.pemilik}</b>
              </p>
            )}

            {d.deskripsi && (
              <div className="w-full mt-[22px] pt-5 border-t border-line">
                <h2 className="text-[13px] font-bold tracking-[0.06em] uppercase text-muted mb-2">Tentang usaha</h2>
                <p className="m-0 text-[17px] leading-[1.75] text-ink">{d.deskripsi}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-2.5 mt-6 max-[560px]:flex-col max-[560px]:items-stretch max-[560px]:w-full">
              {d.telepon && (
                <a
                  className={TOMBOL + " bg-green text-white shadow-[0_8px_20px_rgba(22,155,98,0.28)] hover:bg-green-dark"}
                  href={"https://wa.me/" + nomorWa(d.telepon)} target="_blank" rel="noopener noreferrer"
                >
                  <Ico icon={WhatsappIcon} /> Chat WhatsApp
                </a>
              )}
              <a
                className={TOMBOL + " border border-line text-ink bg-white hover:border-green hover:text-green-dark"}
                href={linkMaps(d)} target="_blank" rel="noopener noreferrer"
              >
                <Ico icon={MapsLocation01Icon} /> Lihat di Google Maps
              </a>
            </div>
          </div>
        </article>

        <section className="mt-12">
          <div className={KEPALA}>
            <h2 className={JUDUL}>Produk</h2>
            {katalog.length > 0 && <span className={JUMLAH}>{katalog.length} produk</span>}
          </div>
          {katalog.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4">
              {katalog.map((p, i) => (
                <div key={i} className="flex flex-col overflow-hidden bg-white border border-line rounded-[20px]">
                  {p.foto ? (
                    <img className="grid place-items-center w-full aspect-[4/3] object-cover" src={p.foto} alt={p.nama} loading="lazy" />
                  ) : (
                    <div className={"grid place-items-center w-full aspect-[4/3] object-cover text-[64px] " + gradClass(d.kategori, KATEGORI)}>
                      <KategoriIcon kategori={d.kategori} size={56} strokeWidth={1.3} className={IKON_KATEGORI} />
                    </div>
                  )}
                  <div className="flex flex-col gap-1 pt-3.5 px-4 pb-4 flex-1">
                    <h3 className="m-0 text-[16px] font-bold leading-[1.35] text-ink">{p.nama}</h3>
                    <p className="m-0 text-[15px] font-extrabold text-green-dark">{p.harga != null ? rupiah(p.harga) : "Tanya harga"}</p>
                    {p.keterangan && <p className="mt-0.5 text-[14px] leading-[1.5] text-muted">{p.keterangan}</p>}
                    {d.telepon && (
                      <a
                        className={
                          "self-start mt-2.5 inline-flex items-center gap-1.5 py-2 px-3.5 rounded-full text-[14px] font-bold " +
                          "bg-green-light text-green-dark hover:bg-green hover:text-white"
                        }
                        href={linkWa(`Halo ${d.nama}, saya mau pesan "${p.nama}".`)} target="_blank" rel="noopener noreferrer"
                      >
                        <Ico icon={WhatsappIcon} size={16} /> Pesan
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-start gap-3.5 p-5 bg-white border border-dashed border-line rounded-[20px]">
              <span className={KOTAK_IKON}><Ico icon={PackageIcon} /></span>
              <div>
                <p className="mb-1 font-bold text-ink">Katalog produk belum diaktifkan oleh penjual.</p>
                {d.produk && <p className="mt-0.5 text-[14px] text-muted">Menjual: <b>{d.produk}</b></p>}
                {d.telepon && <p className="mt-0.5 text-[14px] text-muted">Tanyakan produk dan harga langsung lewat WhatsApp.</p>}
              </div>
            </div>
          )}
        </section>

        <section className="mt-12">
          <div className={KEPALA}>
            <h2 className={JUDUL}>Galeri foto</h2>
            {d.galeri?.length > 0 && <span className={JUMLAH}>{d.galeri.length} foto</span>}
          </div>
          <GaleriCarousel foto={d.galeri || []} nama={d.nama} />
        </section>

        {info.length > 0 && (
          <section
            className="grid grid-cols-3 gap-4 mt-6 max-[1024px]:grid-cols-2 max-[560px]:grid-cols-1"
            aria-label="Informasi usaha"
          >
            {info.map((x) => (
              <div key={x.label} className="flex items-start gap-3.5 p-5 bg-white border border-line rounded-[20px]">
                <span className={KOTAK_IKON}><Ico icon={x.icon} /></span>
                <div>
                  <span className="block text-[13px] text-muted mb-[3px]">{x.label}</span>
                  <span className="block text-[15px] font-bold leading-[1.4] text-ink">{x.value}</span>
                </div>
              </div>
            ))}
          </section>
        )}

        <section className="mt-12">
          <div className={KEPALA}>
            <h2 className={JUDUL}>Lokasi</h2>
            <a href={linkMaps(d)} className={LIHAT_SEMUA} target="_blank" rel="noopener noreferrer">
              Buka di Google Maps <Ico icon={ArrowRight01Icon} size={16} />
            </a>
          </div>
          <div
            className={
              "relative aspect-[21/8] min-h-[280px] rounded-3xl overflow-hidden border border-line bg-surface " +
              "max-[560px]:aspect-[4/3] max-[560px]:min-h-0 max-[560px]:rounded-[18px]"
            }
          >
            <iframe
              className="absolute inset-0 w-full h-full border-none"
              title={"Peta lokasi " + d.nama}
              src={embedMaps(d)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          {d.lokasi && (
            <p className="flex items-center gap-1.5 mt-3 text-[14px] text-muted">
              <Ico icon={Location01Icon} size={16} className="text-green flex-none" /> {alamatLengkap(d.lokasi)}
            </p>
          )}
        </section>

        {lainnya.length > 0 && (
          <section className="mt-16">
            <div className={KEPALA}>
              <h2 className={JUDUL}>UMKM Serupa</h2>
              <Link href="/#direktori" className={LIHAT_SEMUA}>
                Lihat semua <Ico icon={ArrowRight01Icon} size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-8 max-[1024px]:gap-6 max-[860px]:grid-cols-2 max-[560px]:grid-cols-1">
              {lainnya.map((u) => <UmkmCard key={u.id} umkm={u} />)}
            </div>
          </section>
        )}

        <Link href="/#direktori" className="inline-flex items-center gap-1.5 mt-10 text-[14px] font-semibold text-green-dark hover:underline">
          <Ico icon={ArrowLeft01Icon} size={16} /> Kembali ke direktori
        </Link>
      </main>

      <JoinCta
        title="Apakah ini usahamu?"
        desc="Hubungi pengurus Dusun 6 untuk memperbarui atau melengkapi informasi usaha ini, seperti foto, jam buka, dan nomor kontak."
        pesan={`Halo, saya pemilik usaha "${d.nama}" di direktori UMKM Way Huwi`}
      />

      <PublicFooter />
    </div>
  );
}
