import { useState } from "react";
import { hydroGreenhouses, organicGreenhouses } from "@/data/greenhouses";
import { formatReportDate, getLocalDateString } from "@/lib/date";
import { groupBySector, sortGreenhouses } from "@/lib/greenhouse";
import { buildReport } from "@/lib/report";
import type { GreenhouseType, Selection } from "@/types/greenhouse";

// Dihitung sekali saat modul dimuat, bukan setiap render
const SECTORS: Record<GreenhouseType, Record<string, string[]>> = {
  hydro: groupBySector(hydroGreenhouses),
  organic: groupBySector(organicGreenhouses),
};

const INITIAL_OPEN_SECTORS: Record<GreenhouseType, string[]> = {
  hydro: ["A"],
  organic: ["O"],
};

function toggleIn(list: string[], item: string) {
  return list.includes(item) ? list.filter((current) => current !== item) : [...list, item];
}

export function useHarvestReport() {
  const [selected, setSelected] = useState<Selection>({ hydro: [], organic: [] });
  const [openSectors, setOpenSectors] = useState(INITIAL_OPEN_SECTORS);
  const [selectedDate, setSelectedDate] = useState(getLocalDateString());
  const [activeCategory, setActiveCategory] = useState<GreenhouseType>("hydro");
  const [copied, setCopied] = useState(false);

  // ---------- Data turunan ----------
  const counts: Record<GreenhouseType, number> = {
    hydro: selected.hydro.length,
    organic: selected.organic.length,
  };
  const total = counts.hydro + counts.organic;

  const sorted: Selection = {
    hydro: sortGreenhouses(selected.hydro),
    organic: sortGreenhouses(selected.organic),
  };

  const formattedDate = formatReportDate(selectedDate);
  const report = buildReport(formattedDate, sorted);

  const sectors = Object.entries(SECTORS[activeCategory]);
  const allSectorsOpen = openSectors[activeCategory].length === sectors.length;

  // ---------- Aksi ----------
  function updateSelected(type: GreenhouseType, updater: (current: string[]) => string[]) {
    setSelected((current) => ({ ...current, [type]: updater(current[type]) }));
    setCopied(false);
  }

  function toggleGreenhouse(greenhouse: string, type: GreenhouseType) {
    updateSelected(type, (current) => toggleIn(current, greenhouse));
  }

  function removeGreenhouse(greenhouse: string, type: GreenhouseType) {
    updateSelected(type, (current) => current.filter((item) => item !== greenhouse));
  }

  function selectEntireSector(sector: string, type: GreenhouseType) {
    const sectorGreenhouses = SECTORS[type][sector];
    if (!sectorGreenhouses) return;

    updateSelected(type, (current) => {
      const allSelected = sectorGreenhouses.every((item) => current.includes(item));
      return allSelected ? current.filter((item) => !sectorGreenhouses.includes(item)) : Array.from(new Set([...current, ...sectorGreenhouses]));
    });
  }

  function toggleSector(sector: string, type: GreenhouseType) {
    setOpenSectors((current) => ({ ...current, [type]: toggleIn(current[type], sector) }));
  }

  function toggleAllSectors() {
    const names = Object.keys(SECTORS[activeCategory]);
    setOpenSectors((current) => ({
      ...current,
      [activeCategory]: current[activeCategory].length === names.length ? [] : names,
    }));
  }

  function clearAll() {
    setSelected({ hydro: [], organic: [] });
    setCopied(false);
  }

  function changeDate(value: string) {
    setSelectedDate(value);
    setCopied(false);
  }

  function setToday() {
    changeDate(getLocalDateString());
  }

  async function copyReport() {
    if (total === 0) return;

    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.alert("Laporan gagal disalin. Silakan coba lagi.");
    }
  }

  return {
    // state
    selectedDate,
    formattedDate,
    activeCategory,
    openSectors,
    copied,
    // turunan
    counts,
    total,
    sorted,
    report,
    sectors,
    allSectorsOpen,
    // aksi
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
  };
}
