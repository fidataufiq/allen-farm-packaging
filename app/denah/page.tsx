import Image from "next/image";
import SubPage from "@/components/layout/SubPage";
import { CARD } from "@/components/layout/pageStyles";

export const metadata = { title: "Denah Greenhouse — Allen Farm" };

export default function DenahPage() {
  return (
    <SubPage eyebrow="Peta lokasi" title="Denah Greenhouse">
      <section className={CARD}>
        <Image src="/denah-greenhouse.png" alt="Denah greenhouse Allen Farm" width={1600} height={1200} priority className="h-auto w-full rounded-2xl" />
      </section>

      <a
        href="/denah-greenhouse.png"
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center rounded-xl bg-[#EAF4EC] px-4 text-sm font-extrabold text-[#236942] transition active:scale-[0.99] dark:bg-emerald-500/10 dark:text-emerald-300"
      >
        Buka gambar penuh (bisa di-zoom) ↗
      </a>
    </SubPage>
  );
}
