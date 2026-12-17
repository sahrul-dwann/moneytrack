
import type {
  Account,
  Transaction,
} from "../../../providers/MoneyTrackContext";
import type { ReportPeriod } from "./report.types";

export type ReportExportData = {
  period: ReportPeriod;
  selectedDate: string;
  selectedMonth: string;
  selectedYear: string;
  selectedAccountId: string;
  selectedCategory: string;
  reportTitle: string;
  totalIncome: number;
  totalExpense: number;
  netCashFlow: number;
  filteredTransactions: Transaction[];
  sortedTransactions: Transaction[];
  accounts: Account[];
};
