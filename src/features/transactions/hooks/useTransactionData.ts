import { useMemo } from "react";

import type {
  Account,
  Transaction,
} from "../../../providers/MoneyTrackContext";

type UseTransactionDataParams = {
  transactions: Transaction[];
  accounts: Account[];
  search: string;
};

export function useTransactionData({
  transactions,
  accounts,
  search,
}: UseTransactionDataParams) {
  const totalIncome = useMemo(() => {
    return transactions
      .filter((transaction) => transaction.type === "income")
      .reduce((total, transaction) => total + transaction.amount, 0);
  }, [transactions]);

  const totalExpense = useMemo(() => {
    return transactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((total, transaction) => total + transaction.amount, 0);
  }, [transactions]);

  const netCashFlow = totalIncome - totalExpense;

  const filteredTransactions = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return transactions;

    return transactions.filter((transaction) => {
      const transactionAccount =
        accounts.find((account) => account.id === transaction.accountId)
          ?.name ?? "";

      return (
        transaction.category.toLowerCase().includes(keyword) ||
        transaction.note.toLowerCase().includes(keyword) ||
        transactionAccount.toLowerCase().includes(keyword)
      );
    });
  }, [transactions, accounts, search]);

  return {
    totalIncome,
    totalExpense,
    netCashFlow,
    filteredTransactions,
  };
}