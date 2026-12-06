"use client";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import CategoryPicker from "@/components/report/CategoryPicker";
import CopyCard from "@/components/report/CopyCard";
import DateCard from "@/components/report/DateCard";
import ReportPreviewCard from "@/components/report/ReportPreviewCard";
import SectorCard from "@/components/report/SectorCard";
import SelectionSummary from "@/components/report/SelectionSummary";
import StickyActionBar from "@/components/report/StickyActionBar";
import ThemeToggle from "@/components/ThemeToggle";
import { useHarvestReport } from "@/hooks/useHarvestReport";
import { scrollToReportPreview } from "@/lib/dom";

export default function Page() {
  const {
    selectedDate,
    formattedDate,
    activeCategory,
    openSectors,
    copied,
    counts,
    total,
    sorted,
    report,
    sectors,
    allSectorsOpen,
    setActiveCategory,
    toggleGreenhouse,
    removeGreenhouse,
    selectEntireSector,
    toggleSector,
    toggleAllSectors,
    clearAll,
    changeDate,
    setToday,
    copyReport,
  } = useHarvestReport();

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_rgba(194,226,202,0.52),_transparent_34%),radial-gradient(ellipse_at_top_right,_rgba(229,211,164,0.28),_transparent_30%),linear-gradient(180deg,#F4F7F2_0%,#F8F9F6_48%,#EEF3ED_100%)] pb-36 text-[#17251D] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(16,80,48,0.35),_transparent_34%),radial-gradient(ellipse_at_top_right,_rgba(120,90,20,0.18),_transparent_30%),linear-gradient(180deg,#0B1210_0%,#0D1511_48%,#0A100D_100%)] dark:text-slate-100 sm:pb-10">
      <Header hasSelection={total > 0} onReset={clearAll} />

      <div className="mx-auto max-w-3xl px-3 py-5 sm:px-6 sm:py-8">
        <section className="mb-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#278052] dark:text-emerald-400">Laporan harian</p>
          <h2 className="mt-1 text-[1.45rem] font-extrabold tracking-[-0.035em] text-[#17251D] dark:text-white sm:text-2xl">Pilih greenhouse yang dipanen</h2>
        </section>

        <DateCard formattedDate={formattedDate} value={selectedDate} onChange={changeDate} onToday={setToday} />

        <SelectionSummary sorted={sorted} counts={counts} total={total} onRemove={removeGreenhouse} onPreview={scrollToReportPreview} />

        <CategoryPicker active={activeCategory} counts={counts} allOpen={allSectorsOpen} onChange={setActiveCategory} onToggleAll={toggleAllSectors} />

        <section className="mb-5 space-y-2.5">
          {sectors.map(([sector, greenhouses]) => (
            <SectorCard
              key={`${activeCategory}-${sector}`}
              sector={sector}
              greenhouses={greenhouses}
              type={activeCategory}
              isOpen={openSectors[activeCategory].includes(sector)}
              selected={sorted[activeCategory]}
              onToggleOpen={() => toggleSector(sector, activeCategory)}
              onSelectAll={() => selectEntireSector(sector, activeCategory)}
              onToggleGreenhouse={(greenhouse) => toggleGreenhouse(greenhouse, activeCategory)}
            />
          ))}
        </section>

        <ReportPreviewCard report={report} hasSelection={total > 0} copied={copied} onCopy={copyReport} />

        <CopyCard copied={copied} disabled={total === 0} onCopy={copyReport} />

        <Footer />
      </div>

      <ThemeToggle />

      <StickyActionBar total={total} copied={copied} onPreview={scrollToReportPreview} onCopy={copyReport} />
    </main>
  );
}
