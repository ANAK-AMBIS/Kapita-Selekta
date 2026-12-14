import { AKAR } from "./kelas";

/* kerangka abu-abu berdenyut selagi data panel dimuat */
const BLOK = "bg-p-line rounded-lg animate-pulse motion-reduce:animate-none";

export default function PanelSkeleton() {
  return (
    <div className={AKAR} role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Memuat data panel...</span>
      <div className="h-16 border-b border-p-line bg-p-card flex items-center justify-between px-6 max-[760px]:px-4" aria-hidden="true">
        <div className={BLOK + " h-8 w-40"} />
        <div className="flex gap-3 max-[760px]:hidden">
          <div className={BLOK + " h-8 w-24"} />
          <div className={BLOK + " h-8 w-24"} />
          <div className={BLOK + " h-8 w-24"} />
        </div>
        <div className={BLOK + " h-8 w-20"} />
      </div>
      <div className="max-w-[1280px] mx-auto pt-8 px-6 pb-[72px] max-[760px]:pt-5 max-[760px]:px-4" aria-hidden="true">
        <div className={BLOK + " h-8 w-56"} />
        <div className={BLOK + " h-4 w-80 max-w-full mt-3"} />
        <div className="mt-6 bg-p-card border border-p-line rounded-[14px] overflow-hidden">
          <div className="p-4 border-b border-p-line flex gap-3">
            <div className={BLOK + " h-10 flex-1 max-w-[420px]"} />
            <div className={BLOK + " h-10 w-32"} />
          </div>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-p-line last:border-b-0">
              <div className={BLOK + " h-10 w-10 rounded-[10px] flex-none"} />
              <div className="flex-1 min-w-0">
                <div className={BLOK + " h-4 w-1/3"} />
                <div className={BLOK + " h-3 w-1/5 mt-2"} />
              </div>
              <div className={BLOK + " h-6 w-20 max-[760px]:hidden"} />
              <div className={BLOK + " h-8 w-24"} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
