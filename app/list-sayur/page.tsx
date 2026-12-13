import SubPage from "@/components/layout/SubPage";
import VegetableList from "@/components/vegetables/VegetableList";

export const metadata = { title: "List Sayur — Allen Farm" };

export default function ListSayurPage() {
  return (
    <SubPage eyebrow="Untuk pelanggan" title="List Sayur">
      <VegetableList />
    </SubPage>
  );
}
