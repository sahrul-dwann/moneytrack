
import ExcelJS from "exceljs";
import type { ReportExportData } from "../types/reportExport.types";

const colors = {
  darkGreen: "164B2B",
  green: "2F8547",
  lightGreen: "DCEBDD",
  orange: "FF9D35",
  lightOrange: "FFE1B8",
  red: "C45B3D",
  lightRed: "FCE5DF",
  background: "F5F3E9",
  white: "FFFFFF",
  dark: "20251F",
  gray: "667267",
  border: "DCE3D9",
};

function getPeriodValue(data: ReportExportData) {
  if (data.period === "daily") return data.selectedDate;
  if (data.period === "monthly") return data.selectedMonth;
  return data.selectedYear;
}

function getAccountLabel(data: ReportExportData) {
  if (data.selectedAccountId === "all") return "Semua Rekening";
  if (data.selectedAccountId === "none") return "Tanpa Rekening";

  return (
    data.accounts.find(
      (account) => String(account.id) === data.selectedAccountId,
    )?.name ?? "Rekening"
  );
}

function getCategoryLabel(data: ReportExportData) {
  return data.selectedCategory === "all"
    ? "Semua Kategori"
    : data.selectedCategory;
}

function styleSectionHeader(
  cell: ExcelJS.Cell,
  color: string = colors.darkGreen,
) {
  cell.font = {
    bold: true,
    color: { argb: colors.white },
    size: 11,
  };

  cell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: color },
  };

  cell.alignment = {
    vertical: "middle",
    indent: 1,
  };
}

export function createSummarySheet(
  workbook: ExcelJS.Workbook,
  data: ReportExportData,
) {
  const sheet = workbook.addWorksheet("Ringkasan", {
    properties: {
      tabColor: { argb: colors.darkGreen },
    },
    views: [{ showGridLines: false }],
  });

  sheet.columns = [
    { width: 30 },
    { width: 24 },
    { width: 5 },
    { width: 30 },
    { width: 24 },
    { width: 5 },
  ];

  // Judul utama
  sheet.mergeCells("A1:F2");

  const titleCell = sheet.getCell("A1");
  titleCell.value = "MONEYTRACK";
  titleCell.font = {
    name: "Arial",
    size: 22,
    bold: true,
    color: { argb: colors.white },
  };
  titleCell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: colors.darkGreen },
  };
  titleCell.alignment = {
    vertical: "middle",
    horizontal: "left",
    indent: 1,
  };

  sheet.getRow(1).height = 30;
  sheet.getRow(2).height = 20;

  // Subjudul
  sheet.mergeCells("A3:F3");

  const subtitle = sheet.getCell("A3");
  subtitle.value = "LAPORAN KEUANGAN PERSONAL";
  subtitle.font = {
    name: "Arial",
    size: 10,
    bold: true,
    color: { argb: colors.gray },
  };
  subtitle.alignment = { vertical: "middle" };

  sheet.getRow(3).height = 25;

  // Informasi laporan
  sheet.mergeCells("A5:F5");

  const infoHeader = sheet.getCell("A5");
  infoHeader.value = "INFORMASI LAPORAN";
  styleSectionHeader(infoHeader);

  const metadata = [
    ["Jenis Laporan", data.reportTitle],
    ["Periode", getPeriodValue(data)],
    ["Rekening", getAccountLabel(data)],
    ["Kategori", getCategoryLabel(data)],
    ["Tanggal Ekspor", new Date().toISOString().slice(0, 10)],
  ];

  metadata.forEach(([label, value], index) => {
    const rowNumber = 6 + index;

    sheet.mergeCells(`B${rowNumber}:F${rowNumber}`);

    const labelCell = sheet.getCell(`A${rowNumber}`);
    const valueCell = sheet.getCell(`B${rowNumber}`);

    labelCell.value = label;
    valueCell.value = value;

    labelCell.font = {
      bold: true,
      color: { argb: colors.dark },
    };

    valueCell.font = {
      color: { argb: colors.gray },
    };

    [labelCell, valueCell].forEach((cell) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: {
          argb: rowNumber % 2 === 0 ? colors.background : colors.white,
        },
      };

      cell.border = {
        bottom: {
          style: "thin",
          color: { argb: colors.border },
        },
      };

      cell.alignment = {
        vertical: "middle",
        indent: 1,
      };
    });

    sheet.getRow(rowNumber).height = 25;
  });

  // Ringkasan keuangan
  sheet.mergeCells("A13:F13");

  const financeHeader = sheet.getCell("A13");
  financeHeader.value = "RINGKASAN KEUANGAN";
  styleSectionHeader(financeHeader);

  // Kartu ringkasan
  sheet.mergeCells("A15:B15");
  sheet.mergeCells("A16:B17");
  sheet.mergeCells("D15:E15");
  sheet.mergeCells("D16:E17");
  sheet.mergeCells("A19:B19");
  sheet.mergeCells("A20:B21");
  sheet.mergeCells("D19:E19");
  sheet.mergeCells("D20:E21");

  sheet.getCell("A15").value = "TOTAL PEMASUKAN";
  sheet.getCell("A16").value = data.totalIncome;

  sheet.getCell("D15").value = "TOTAL PENGELUARAN";
  sheet.getCell("D16").value = data.totalExpense;

  sheet.getCell("A19").value = "ARUS KAS BERSIH";
  sheet.getCell("A20").value = data.netCashFlow;

  sheet.getCell("D19").value = "JUMLAH TRANSAKSI";
  sheet.getCell("D20").value = data.filteredTransactions.length;

  const cards = [
    {
      label: "A15",
      value: "A16",
      color: colors.lightGreen,
      text: colors.darkGreen,
      format: '"Rp" #,##0;[Red]-"Rp" #,##0',
    },
    {
      label: "D15",
      value: "D16",
      color: colors.lightRed,
      text: colors.red,
      format: '"Rp" #,##0;[Red]-"Rp" #,##0',
    },
    {
      label: "A19",
      value: "A20",
      color: colors.lightOrange,
      text: colors.dark,
      format: '"Rp" #,##0;[Red]-"Rp" #,##0',
    },
    {
      label: "D19",
      value: "D20",
      color: colors.lightGreen,
      text: colors.darkGreen,
      format: "#,##0",
    },
  ];

  cards.forEach((card) => {
    const label = sheet.getCell(card.label);
    const value = sheet.getCell(card.value);

    label.font = {
      bold: true,
      size: 10,
      color: { argb: card.text },
    };

    label.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: card.color },
    };

    label.alignment = {
      vertical: "middle",
      horizontal: "center",
    };

    value.font = {
      bold: true,
      size: 17,
      color: { argb: card.text },
    };

    value.numFmt = card.format;

    value.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: card.color },
    };

    value.alignment = {
      vertical: "middle",
      horizontal: "center",
    };

    label.border = {
      top: { style: "thin", color: { argb: colors.white } },
      left: { style: "thin", color: { argb: colors.white } },
      right: { style: "thin", color: { argb: colors.white } },
    };

    value.border = {
      bottom: { style: "thin", color: { argb: colors.white } },
      left: { style: "thin", color: { argb: colors.white } },
      right: { style: "thin", color: { argb: colors.white } },
    };
  });

  sheet.getRow(15).height = 25;
  sheet.getRow(16).height = 28;
  sheet.getRow(17).height = 12;
  sheet.getRow(19).height = 25;
  sheet.getRow(20).height = 28;
  sheet.getRow(21).height = 12;

  // Catatan kaki
  sheet.mergeCells("A24:F24");

  const footer = sheet.getCell("A24");
  footer.value =
    "Dibuat secara otomatis oleh MoneyTrack Personal Finance Manager.";
  footer.font = {
    italic: true,
    size: 9,
    color: { argb: colors.gray },
  };
}

export function createDetailSheet(
  workbook: ExcelJS.Workbook,
  data: ReportExportData,
) {
  const sheet = workbook.addWorksheet("Rincian Transaksi", {
    properties: {
      tabColor: { argb: colors.orange },
    },
    views: [
      {
        state: "frozen",
        ySplit: 4,
        showGridLines: false,
      },
    ],
  });

  sheet.columns = [
    { key: "date", width: 18 },
    { key: "type", width: 18 },
    { key: "category", width: 25 },
    { key: "account", width: 23 },
    { key: "amount", width: 22 },
    { key: "note", width: 38 },
  ];

  // Judul sheet
  sheet.mergeCells("A1:F2");

  const title = sheet.getCell("A1");
  title.value = "RINCIAN TRANSAKSI MONEYTRACK";
  title.font = {
    name: "Arial",
    size: 18,
    bold: true,
    color: { argb: colors.white },
  };
  title.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: colors.darkGreen },
  };
  title.alignment = {
    vertical: "middle",
    horizontal: "left",
    indent: 1,
  };

  sheet.getRow(1).height = 27;
  sheet.getRow(2).height = 20;

  sheet.mergeCells("A3:F3");

  sheet.getCell("A3").value =
    `${data.reportTitle} • ${getPeriodValue(data)} • ${getAccountLabel(data)}`;

  sheet.getCell("A3").font = {
    italic: true,
    size: 10,
    color: { argb: colors.gray },
  };

  sheet.getRow(3).height = 24;

  // Header tabel
  const headerRow = sheet.getRow(4);

  headerRow.values = [
    "Tanggal",
    "Jenis",
    "Kategori",
    "Rekening",
    "Nominal",
    "Catatan",
  ];

  headerRow.height = 30;

  headerRow.eachCell((cell) => {
    cell.font = {
      bold: true,
      color: { argb: colors.white },
      size: 10,
    };

    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: colors.darkGreen },
    };

    cell.alignment = {
      horizontal: "center",
      vertical: "middle",
    };

    cell.border = {
      bottom: {
        style: "medium",
        color: { argb: colors.orange },
      },
    };
  });

  // Data transaksi
  data.sortedTransactions.forEach((transaction, index) => {
    const account = data.accounts.find(
      (item) => item.id === transaction.accountId,
    );

    const isIncome = transaction.type === "income";

    const row = sheet.addRow({
      date: transaction.date,
      type: isIncome ? "Pemasukan" : "Pengeluaran",
      category: transaction.category,
      account: account?.name ?? "Tanpa rekening",
      amount: transaction.amount,
      note: transaction.note || "-",
    });

    row.height = 25;

    row.eachCell((cell) => {
      cell.font = {
        name: "Arial",
        size: 10,
        color: { argb: colors.dark },
      };

      cell.alignment = {
        vertical: "middle",
      };

      cell.border = {
        bottom: {
          style: "thin",
          color: { argb: colors.border },
        },
      };

      if (index % 2 === 1) {
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: colors.background },
        };
      }
    });

    row.getCell(1).numFmt = "@";

    const typeCell = row.getCell(2);
    typeCell.font = {
      bold: true,
      color: {
        argb: isIncome ? colors.green : colors.red,
      },
    };
    typeCell.alignment = {
      horizontal: "center",
      vertical: "middle",
    };

    const amountCell = row.getCell(5);
    amountCell.numFmt = '"Rp" #,##0;[Red]-"Rp" #,##0';
    amountCell.font = {
      bold: true,
      color: {
        argb: isIncome ? colors.green : colors.red,
      },
    };
    amountCell.alignment = {
      horizontal: "right",
      vertical: "middle",
    };
  });

  // Filter tabel
  sheet.autoFilter = {
    from: "A4",
    to: "F4",
  };

  // Kondisi kosong
  if (data.sortedTransactions.length === 0) {
    sheet.mergeCells("A5:F5");

    sheet.getCell("A5").value =
      "Tidak ada transaksi pada periode dan filter yang dipilih.";

    sheet.getCell("A5").font = {
      italic: true,
      color: { argb: colors.gray },
    };

    sheet.getCell("A5").alignment = {
      horizontal: "center",
      vertical: "middle",
    };

    sheet.getRow(5).height = 35;
  }
}
