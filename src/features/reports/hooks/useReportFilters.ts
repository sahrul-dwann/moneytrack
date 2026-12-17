
import { useMemo, useState } from "react";
import type { Transaction } from "../../../providers/MoneyTrackContext";
import type { ReportFilters, ReportPeriod } from "../types/report.types";
import {
  getLocalDateString,
  getLocalMonthString,
} from "../utils/reportFormatters";

export function useReportFilters(transactions: Transaction[]) {
  const [period, setPeriod] = useState<ReportPeriod>("monthly");
  const [selectedDate, setSelectedDate] = useState(getLocalDateString());
  const [selectedMonth, setSelectedMonth] = useState(getLocalMonthString());
  const [selectedYear, setSelectedYear] = useState(
    String(new Date().getFullYear()),
  );

  const [selectedAccountId, setSelectedAccountId] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const availableCategories = useMemo(() => {
    return Array.from(
      new Set(transactions.map((transaction) => transaction.category)),
    ).sort((a, b) => a.localeCompare(b, "id"));
  }, [transactions]);

  const filters: ReportFilters = {
    period,
    selectedDate,
    selectedMonth,
    selectedYear,
    selectedAccountId,
    selectedCategory,
  };

  return {
    filters,
    setPeriod,
    setSelectedDate,
    setSelectedMonth,
    setSelectedYear,
    setSelectedAccountId,
    setSelectedCategory,
    availableCategories,
  };
}
