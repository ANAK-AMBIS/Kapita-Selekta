import PublicNavbar from "@/components/PublicNavbar";

/* Skeleton halaman detail UMKM, tampil selagi data dimuat */
const Sk = ({ w = "100%", h = 16, r = 8, style }) => (
  <span className="sk" style={{ width: w, height: h, borderRadius: r, ...style }} />
);

export default function Loading() {
  return (
    <div className="pwrap pub-page umkm-page" aria-busy="true" aria-label="Memuat UMKM">
      <PublicNavbar variant="solid" />
      <main className="container umkm-main">
        <Sk w={220} h={14} style={{ marginBottom: 20 }} />

        <article className="umkm-detail">
          <div className="umkm-media">
            <Sk h="auto" r={16} style={{ aspectRatio: "4 / 3" }} />
          </div>
          <div className="umkm-info" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Sk w="70%" h={34} />
            <Sk w="40%" h={16} />
            <Sk w="30%" h={20} style={{ marginTop: 12 }} />
            <Sk h={14} />
            <Sk h={14} />
            <Sk w="80%" h={14} />
            <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
              <Sk w={160} h={44} r={999} />
              <Sk w={140} h={44} r={999} />
            </div>
          </div>
        </article>

        <section className="umkm-produk">
          <Sk w={120} h={24} style={{ marginBottom: 16 }} />
          <div className="umkm-produk-grid">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Sk h="auto" r={12} style={{ aspectRatio: "1 / 1" }} />
                <Sk w="75%" h={16} />
                <Sk w="45%" h={14} />
              </div>
            ))}
          </div>
        </section>
      </main>

      <style>{`
        .sk { display: block; background: linear-gradient(90deg, #eceef1 0%, #f6f7f9 50%, #eceef1 100%);
              background-size: 200% 100%; animation: sk-shimmer 1.3s ease-in-out infinite; }
        @keyframes sk-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        @media (prefers-reduced-motion: reduce) { .sk { animation: none; } }
      `}</style>
    </div>
  );
}
