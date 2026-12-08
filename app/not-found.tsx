import SubPage from "@/components/layout/SubPage";
import StatusScreen from "@/components/status/StatusScreen";

export default function NotFound() {
  return (
    <SubPage eyebrow="Error 404" title="Halaman tidak ditemukan" compact>
      <StatusScreen preset="notFound" />
    </SubPage>
  );
}
