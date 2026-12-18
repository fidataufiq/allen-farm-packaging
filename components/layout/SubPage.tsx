import type { ReactNode } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "./Footer";
import Header from "./Header";
import { LABEL, PAGE_BACKGROUND } from "./pageStyles";

type SubPageProps = {
  eyebrow: string;
  title: string;
  compact?: boolean;
  // Bar yang menempel di bawah layar (HP). Dirender langsung di dalam <main>,
  // di luar wadah konten, persis seperti di beranda.
  bottomBar?: ReactNode;
  children: ReactNode;
};

export default function SubPage({ eyebrow, title, compact = false, bottomBar, children }: SubPageProps) {
  return (
    <main className={`${PAGE_BACKGROUND} ${compact ? "flex flex-col" : ""}`}>
      <Header />

      <div className={`mx-auto w-full max-w-3xl px-3 sm:px-6 ${compact ? "flex flex-1 flex-col pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:pt-6" : "py-5 pb-14 sm:py-8 sm:pb-16"}`}>
        {compact ? (
          <h2 className="sr-only">{title}</h2>
        ) : (
          <section className="mb-4">
            <p className={LABEL}>{eyebrow}</p>
            <h2 className="mt-1 text-[1.45rem] font-extrabold tracking-[-0.035em] text-[#17251D] dark:text-white sm:text-2xl">{title}</h2>
          </section>
        )}

        <div className={compact ? "flex flex-1 flex-col" : "space-y-3"}>{children}</div>

        {!compact && <Footer />}
      </div>

      {/* Tombol tema melayang menutupi papan angka, jadi disembunyikan di mode compact.
          Di sana tema bisa diganti lewat menu. */}
      {!compact && <ThemeToggle />}

      {bottomBar}
    </main>
  );
}
