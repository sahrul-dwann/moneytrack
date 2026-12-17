
import ExcelJS from "exceljs";
import type { ReportExportData } from "../types/reportExport.types";
import {
  createDetailSheet,
  createSummarySheet,
} from "./reportExportSheets";

export default async function exportReportToExcel(data: ReportExportData) {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = "MoneyTrack";
  workbook.subject = "Laporan Keuangan";
  workbook.title = "Laporan Keuangan MoneyTrack";
  workbook.created = new Date();

  // Buat kedua sheet laporan.
  createSummarySheet(workbook, data);
  createDetailSheet(workbook, data);

  // Generate file Excel.
  const buffer = await workbook.xlsx.writeBuffer();

  const blob = new Blob([buffer as BlobPart], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  const periodValue =
    data.period === "daily"
      ? data.selectedDate
      : data.period === "monthly"
        ? data.selectedMonth
        : data.selectedYear;

  link.href = url;
  link.download = `Laporan-MoneyTrack-${data.period}-${periodValue}.xlsx`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
