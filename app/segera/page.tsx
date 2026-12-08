import SubPage from "@/components/layout/SubPage";
import StatusScreen from "@/components/status/StatusScreen";

export const metadata = { title: "Segera hadir — Allen Farm" };

export default function SegeraPage() {
  return (
    <SubPage eyebrow="Segera hadir" title="Dalam pembangunan" compact>
      <StatusScreen preset="construction" />
    </SubPage>
  );
}
