import { CONTAINER, JOIN_BOX, JOIN_TITLE, JOIN_DESC, JOIN_BTN } from "@/components/kelas";

// Kotak ajakan menghubungi pengurus (landing & halaman detail). Ganti nomor WA di sini.
const WA = "6281234567890";

export default function JoinCta({ title, desc, pesan }) {
  return (
    <section className="pb-20 max-[720px]:pb-14">
      <div className={CONTAINER}>
        <div className={JOIN_BOX}>
          <div>
            <h2 className={JOIN_TITLE}>{title}</h2>
            <p className={JOIN_DESC}>{desc}</p>
          </div>
          <a
            className={JOIN_BTN}
            href={`https://wa.me/${WA}?text=${encodeURIComponent(pesan)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
