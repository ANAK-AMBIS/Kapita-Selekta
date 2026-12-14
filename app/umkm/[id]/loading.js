import PublicNavbar from "@/components/PublicNavbar";
import { CONTAINER } from "@/components/kelas";

/* Skeleton halaman detail UMKM, tampil selagi data dimuat.
   Ukuran tiap balok berbeda-beda, jadi lebar/tinggi/radius tetap lewat prop. */
const Sk = ({ w = "100%", h = 16, r = 8, className = "", style }) => (
  <span
    className={
      "block bg-[linear-gradient(90deg,#eceef1_0%,#f6f7f9_50%,#eceef1_100%)] bg-[length:200%_100%] " +
      "animate-sk motion-reduce:animate-none " + className
    }
    style={{ width: w, height: h, borderRadius: r, ...style }}
  />
);

export default function Loading() {
  return (
    <div className="min-h-screen bg-page flex flex-col" aria-busy="true" aria-label="Memuat UMKM">
      <PublicNavbar variant="solid" />
      <main className={CONTAINER + " flex-1 pt-[100px] pb-[72px] max-[560px]:pt-[84px]"}>
        <Sk w={220} h={14} className="mb-5" />

        <article
          className={
            "relative grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-12 items-stretch p-5 bg-white border border-line rounded-[28px] " +
            "shadow-[0_18px_50px_rgba(23,36,29,0.07)] max-[860px]:grid-cols-1 max-[860px]:gap-5 max-[860px]:p-3.5 max-[860px]:rounded-[22px]"
          }
        >
          <div>
            <Sk h="auto" r={16} className="aspect-[4/3]" />
          </div>
          <div
            className={
              "flex flex-col items-start justify-center gap-3.5 py-4 pr-6 pl-0 " +
              "max-[860px]:pt-1 max-[860px]:px-2 max-[860px]:pb-3"
            }
          >
            <Sk w="70%" h={34} />
            <Sk w="40%" h={16} />
            <Sk w="30%" h={20} className="mt-3" />
            <Sk h={14} />
            <Sk h={14} />
            <Sk w="80%" h={14} />
            <div className="flex gap-3 mt-3">
              <Sk w={160} h={44} r={999} />
              <Sk w={140} h={44} r={999} />
            </div>
          </div>
        </article>

        <section className="mt-12">
          <Sk w={120} h={24} className="mb-4" />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col gap-2.5">
                <Sk h="auto" r={12} className="aspect-square" />
                <Sk w="75%" h={16} />
                <Sk w="45%" h={14} />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
