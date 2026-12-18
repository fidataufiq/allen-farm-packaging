import type { VegetableGroup } from "@/data/vegetables";
import type { Counts } from "@/lib/vegetables";
import VegetableRow from "./VegetableRow";

type GroupSectionProps = {
  group: VegetableGroup;
  counts: Counts;
  onChange: (name: string, quantity: number) => void;
};

export default function GroupSection({ group, counts, onChange }: GroupSectionProps) {
  const available = group.items.filter((name) => (counts[name] ?? 0) > 0).length;

  return (
    <section className="pt-2">
      <header className="mb-2 flex items-center gap-3 px-1">
        <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#278052] dark:text-emerald-400">{group.title}</h3>
        <span aria-hidden="true" className="h-px flex-1 bg-[#CFD9CB] dark:bg-white/10" />
        <span className="font-mono text-xs font-semibold tabular-nums text-[#4F6055] dark:text-slate-400">
          {available}/{group.items.length}
        </span>
      </header>

      {/* Satu kolom, urutan sama persis dengan pesan WhatsApp */}
      <ul className="overflow-hidden rounded-2xl border-2 border-[#D5DDCF] bg-white/60 dark:border-white/10 dark:bg-white/[0.03]">
        {group.items.map((name) => (
          <VegetableRow key={name} name={name} value={counts[name] ?? 0} onChange={(quantity) => onChange(name, quantity)} />
        ))}
      </ul>
    </section>
  );
}
