
export type ReportPeriod = "daily" | "monthly" | "yearly";

export type ChartItem = {
  label: string;
  income: number;
  expense: number;
};

export type ReportFilters = {
  period: ReportPeriod;
  selectedDate: string;
  selectedMonth: string;
  selectedYear: string;
  selectedAccountId: string;
  selectedCategory: string;
};

export type ReportSummary = {
  totalIncome: number;
  totalExpense: number;
  netCashFlow: number;
  transactionCount: number;
};
