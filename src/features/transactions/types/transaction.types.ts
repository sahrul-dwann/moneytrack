import type {
  Transaction,
  TransactionType,
} from "../../../providers/MoneyTrackContext";

export type TransactionFormValues = {
  type: TransactionType;
  amount: string;
  category: string;
  accountId: string;
  date: string;
  note: string;
};

export type TransactionSummary = {
  totalIncome: number;
  totalExpense: number;
  netCashFlow: number;
};

export type TransactionItemProps = {
  transaction: Transaction;
};

export type {
  Transaction,
  TransactionType,
};