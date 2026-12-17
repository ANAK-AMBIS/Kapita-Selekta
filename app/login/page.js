import LoginForm from "@/components/LoginForm";

export const metadata = { title: "Masuk Panel UMKM", robots: { index: false, follow: false } };

export default function LoginAdmin() {
  return (
    <main
      className={
        "min-h-screen grid place-items-center p-6 " +
        "[background:linear-gradient(180deg,rgba(8,30,20,0.55),rgba(8,30,20,0.7)),url(/img/hero-bg.jpg)_center/cover_no-repeat]"
      }
    >
      <div
        className={
          "w-full max-w-[420px] bg-white rounded-[24px] pt-10 px-9 pb-8 shadow-[0_30px_60px_rgba(0,0,0,0.35)] " +
          "flex flex-col gap-[18px] text-center"
        }
      >
        <img className="w-16 h-16 object-contain block mx-auto mb-1" src="/img/logo-wayhuwi.gif" alt="Logo Desa Way Huwi" width={64} height={64} />
        <div>
          <h1 className="text-[28px] font-extrabold tracking-[-0.02em] mt-1.5">Masuk ke Panel</h1>
          <p className="text-[14px] text-muted mt-2">
            UMKM Way Huwi - Dusun 6
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
