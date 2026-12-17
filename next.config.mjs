/* header keamanan untuk semua halaman & API:
   - frame-ancestors / X-Frame-Options: situs ini tidak boleh dibingkai situs lain (clickjacking panel)
   - nosniff: browser tidak menebak jenis file
   - Referrer-Policy: URL lengkap tidak bocor ke situs tujuan tautan
   - HSTS: hanya di produksi (HTTPS) */
const headerKeamanan = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]
    : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* paket database berjalan di Node, jangan di-bundle */
  serverExternalPackages: ["pg", "@electric-sql/pglite"],
  poweredByHeader: false,
  /* alamat lama login (sebelum ada akun UMKM); link lama di WhatsApp/bookmark tetap jalan */
  async redirects() {
    return [{ source: "/loginadmin", destination: "/login", permanent: true }];
  },
  async headers() {
    return [{ source: "/:path*", headers: headerKeamanan }];
  },
};

export default nextConfig;
