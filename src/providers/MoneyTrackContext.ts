
import {
  createContext,
  type Dispatch,
  type SetStateAction,
} from "react";

export type AccountType = "tunai" | "bank" | "dompet_digital";
export type TransactionType = "income" | "expense";

export type Account = {
  id: number;
  name: string;
  type: AccountType;
  balance: number;
  description: string;
};

export type Transaction = {
  id: number;
  type: TransactionType;
  amount: number;
  category: string;
  accountId: number | null;
  date: string;
  note: string;
};

export type Budget = {
  id: number;
  month: number;
  year: number;
  amount: number;
};

export type MoneyTrackContextType = {
  accounts: Account[];
  setAccounts: Dispatch<SetStateAction<Account[]>>;
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: number) => void;
  budgets: Budget[];
  setMonthlyBudget: (
    amount: number,
    month: number,
    year: number,
  ) => void;
};

export const MoneyTrackContext =
  createContext<MoneyTrackContextType | undefined>(undefined);
