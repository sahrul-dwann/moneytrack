
import { useMoneyTrack } from "../../../providers/useMoneyTrack";

import ReportHeader from "../components/ReportHeader";
import ReportFilters from "../components/ReportFilters";
import ReportSummaryCards from "../components/ReportSummaryCards";
import ReportChart from "../components/ReportChart";
import ReportTransactionList from "../components/ReportTransactionList";

import { useReportFilters } from "../hooks/useReportFilters";
import { useReportData } from "../hooks/useReportData";

import exportReportToExcel from "../utils/reportExportExcel";


export default function ReportsPage() {
  const { accounts, transactions } = useMoneyTrack();

  // Mengatur filter laporan.
  const {
    filters,
    setPeriod,
    setSelectedDate,
    setSelectedMonth,
    setSelectedYear,
    setSelectedAccountId,
    setSelectedCategory,
    availableCategories,
  } = useReportFilters(transactions);

  // Mengolah transaksi berdasarkan filter.
  const {
    filteredTransactions,
    sortedTransactions,
    totalIncome,
    totalExpense,
    netCashFlow,
    reportTitle,
    chartData,
    maxChartValue,
  } = useReportData({
    transactions,
    filters,
  });

  // Mengatur ekspor laporan Excel.
  const handleExportExcel = async () => {
    await exportReportToExcel({
      ...filters,
      reportTitle,
      totalIncome,
      totalExpense,
      netCashFlow,
      filteredTransactions,
      sortedTransactions,
      accounts,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header laporan */}
      <ReportHeader
        reportTitle={reportTitle}
        onExport={handleExportExcel}
      />

      {/* Filter laporan */}
      <ReportFilters
        period={filters.period}
        selectedDate={filters.selectedDate}
        selectedMonth={filters.selectedMonth}
        selectedYear={filters.selectedYear}
        selectedAccountId={filters.selectedAccountId}
        selectedCategory={filters.selectedCategory}
        accounts={accounts}
        availableCategories={availableCategories}
        onPeriodChange={setPeriod}
        onDateChange={setSelectedDate}
        onMonthChange={setSelectedMonth}
        onYearChange={setSelectedYear}
        onAccountChange={setSelectedAccountId}
        onCategoryChange={setSelectedCategory}
      />

      {/* Ringkasan keuangan */}
      <ReportSummaryCards
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        netCashFlow={netCashFlow}
      />

      {/* Grafik laporan */}
      <ReportChart
        period={filters.period}
        chartData={chartData}
        maxChartValue={maxChartValue}
      />

      {/* Daftar transaksi */}
      <ReportTransactionList
        transactions={sortedTransactions}
        accounts={accounts}
      />
    </div>
  );
}
