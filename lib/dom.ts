export const REPORT_PREVIEW_ID = "report-preview";

export function scrollToReportPreview() {
  document.getElementById(REPORT_PREVIEW_ID)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
