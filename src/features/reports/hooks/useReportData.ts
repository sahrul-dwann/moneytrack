
import { useMemo } from "react";
import type { Transaction } from "../../../providers/MoneyTrackContext";
import type {
  ChartItem,
  ReportFilters,
} from "../types/report.types";
import { getReportTitle, monthNames } from "../utils/reportFormatters";

type UseReportDataParams = {
  transactions: Transaction[];
  filters: ReportFilters;
};

export function useReportData({
  transactions,
  filters,
}: UseReportDataParams) {
  const {
    period,
    selectedDate,
    selectedMonth,
    selectedYear,
    selectedAccountId,
    selectedCategory,
  } = filters;

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesPeriod =
        period === "daily"
          ? transaction.date === selectedDate
          : period === "monthly"
            ? transaction.date.startsWith(selectedMonth)
            : transaction.date.startsWith(`${selectedYear}-`);

      const matchesAccount =
        selectedAccountId === "all"
          ? true
          : selectedAccountId === "none"
            ? transaction.accountId === null
            : String(transaction.accountId) === selectedAccountId;

      const matchesCategory =
        selectedCategory === "all" ||
        transaction.category === selectedCategory;

      return matchesPeriod && matchesAccount && matchesCategory;
    });
  }, [
    transactions,
    period,
    selectedDate,
    selectedMonth,
    selectedYear,
    selectedAccountId,
    selectedCategory,
  ]);

  const totalIncome = useMemo(() => {
    return filteredTransactions
      .filter((transaction) => transaction.type === "income")
      .reduce((total, transaction) => total + transaction.amount, 0);
  }, [filteredTransactions]);

  const totalExpense = useMemo(() => {
    return filteredTransactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((total, transaction) => total + transaction.amount, 0);
  }, [filteredTransactions]);

  const netCashFlow = totalIncome - totalExpense;

  const reportTitle = getReportTitle(period);

  const sortedTransactions = useMemo(() => {
    return [...filteredTransactions].sort((a, b) =>
      b.date.localeCompare(a.date),
    );
  }, [filteredTransactions]);

  const chartData = useMemo<ChartItem[]>(() => {
    if (period === "daily") {
      return [
        {
          label: "Pemasukan",
          income: totalIncome,
          expense: 0,
        },
        {
          label: "Pengeluaran",
          income: 0,
          expense: totalExpense,
        },
      ];
    }

    if (period === "monthly") {
      const [year, month] = selectedMonth.split("-").map(Number);
      const totalDays = new Date(year, month, 0).getDate();

      return Array.from({ length: totalDays }, (_, index) => {
        const day = String(index + 1).padStart(2, "0");
        const dateKey = `${selectedMonth}-${day}`;

        const dayTransactions = filteredTransactions.filter(
          (transaction) => transaction.date === dateKey,
        );

        return {
          label: String(index + 1),
          income: dayTransactions
            .filter((transaction) => transaction.type === "income")
            .reduce((total, transaction) => total + transaction.amount, 0),
          expense: dayTransactions
            .filter((transaction) => transaction.type === "expense")
            .reduce((total, transaction) => total + transaction.amount, 0),
        };
      });
    }

    return monthNames.map((monthName, index) => {
      const monthNumber = String(index + 1).padStart(2, "0");
      const monthKey = `${selectedYear}-${monthNumber}`;

      const monthTransactions = filteredTransactions.filter(
        (transaction) => transaction.date.startsWith(monthKey),
      );

      return {
        label: monthName,
        income: monthTransactions
          .filter((transaction) => transaction.type === "income")
          .reduce((total, transaction) => total + transaction.amount, 0),
        expense: monthTransactions
          .filter((transaction) => transaction.type === "expense")
          .reduce((total, transaction) => total + transaction.amount, 0),
      };
    });
  }, [
    period,
    selectedMonth,
    selectedYear,
    filteredTransactions,
    totalIncome,
    totalExpense,
  ]);

  const maxChartValue = Math.max(
    ...chartData.flatMap((item) => [item.income, item.expense]),
    1,
  );

  return {
    filteredTransactions,
    sortedTransactions,
    totalIncome,
    totalExpense,
    netCashFlow,
    reportTitle,
    chartData,
    maxChartValue,
  };
}
