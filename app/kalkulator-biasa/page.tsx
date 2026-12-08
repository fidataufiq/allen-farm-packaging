import BasicCalculator from "@/components/calculator/BasicCalculator";
import SubPage from "@/components/layout/SubPage";

export const metadata = { title: "Kalkulator — Allen Farm" };

export default function KalkulatorBiasaPage() {
  return (
    <SubPage eyebrow="Alat bantu" title="Kalkulator" compact>
      <BasicCalculator />
    </SubPage>
  );
}
