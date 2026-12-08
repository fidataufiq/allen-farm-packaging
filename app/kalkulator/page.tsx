import PackCalculator from "@/components/calculator/PackCalculator";
import SubPage from "@/components/layout/SubPage";

export const metadata = { title: "Kalkulator Pack — Allen Farm" };

export default function KalkulatorPage() {
  return (
    <SubPage eyebrow="Alat bantu" title="Kalkulator Pack" compact>
      <PackCalculator />
    </SubPage>
  );
}
