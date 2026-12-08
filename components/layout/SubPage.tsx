import type { ReactNode } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "./Footer";
import Header from "./Header";
import { LABEL, PAGE_BACKGROUND } from "./pageStyles";

type SubPageProps = {
  eyebrow: string;
  title: string;
  compact?: boolean;
  children: ReactNode;
};

export default function SubPage({ eyebrow, title, compact = false, children }: SubPageProps) {
  return (
    <main className={`${PAGE_BACKGROUND} ${compact ? "flex flex-col" : ""}`}>
      <Header />

      <div className={`mx-auto w-full max-w-3xl px-4 sm:px-6 ${compact ? "flex flex-1 flex-col pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:pt-6" : "py-6 pb-14 sm:py-8 sm:pb-16"}`}>
        {compact ? (
          <h2 className="sr-only">{title}</h2>
        ) : (
          <section className="mb-5">
            <p className={LABEL}>{eyebrow}</p>
            <h2 className="mt-2 text-[2rem] font-black leading-[1.05] tracking-[-0.04em] sm:text-4xl">{title}</h2>
            <div className="mt-4 h-1 w-10 bg-emerald-600" />
          </section>
        )}

        <div className={compact ? "flex flex-1 flex-col" : "space-y-3"}>{children}</div>

        {!compact && <Footer />}
      </div>

      {/* Tombol tema melayang menutupi papan angka, jadi disembunyikan di mode compact.
          Di sana tema bisa diganti lewat menu. */}
      {!compact && <ThemeToggle />}
    </main>
  );
}
