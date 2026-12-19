import { useState, type ReactNode } from "react";

import {
  MoneyTrackContext,
  type Account,
  type Transaction,
  type Budget,
} from "./MoneyTrackContext";

export function MoneyTrackProvider({
  children,
}: {
  children: ReactNode;
}) {
  // Data rekening dimulai dalam keadaan kosong
  const [accounts, setAccounts] = useState<Account[]>([]);

  // Data transaksi dimulai dalam keadaan kosong
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Data anggaran dimulai dalam keadaan kosong
  const [budgets, setBudgets] = useState<Budget[]>([]);

  // Memperbarui saldo rekening berdasarkan transaksi
  function applyBalanceChange(
    transaction: Transaction,
    reverse = false,
  ) {
    if (transaction.accountId === null) return;

    const multiplier = reverse ? -1 : 1;

    const balanceChange =
      transaction.type === "income"
        ? transaction.amount * multiplier
        : -transaction.amount * multiplier;

    setAccounts((previous) =>
      previous.map((account) =>
        account.id === transaction.accountId
          ? {
              ...account,
              balance: account.balance + balanceChange,
            }
          : account,
      ),
    );
  }

  // Menambahkan transaksi
  function addTransaction(transaction: Transaction) {
    applyBalanceChange(transaction);

    setTransactions((previous) => [
      transaction,
      ...previous,
    ]);
  }

  // Menghapus transaksi dan mengembalikan perubahan saldo
  function deleteTransaction(id: number) {
    const transaction = transactions.find(
      (item) => item.id === id,
    );

    if (!transaction) return;

    applyBalanceChange(transaction, true);

    setTransactions((previous) =>
      previous.filter((item) => item.id !== id),
    );
  }

  // Menambahkan atau memperbarui anggaran bulanan
  function setMonthlyBudget(
    amount: number,
    month: number,
    year: number,
  ) {
    setBudgets((previous) => {
      const existingBudget = previous.find(
        (budget) =>
          budget.month === month && budget.year === year,
      );

      if (existingBudget) {
        return previous.map((budget) =>
          budget.month === month && budget.year === year
            ? { ...budget, amount }
            : budget,
        );
      }

      return [
        ...previous,
        {
          id: Date.now(),
          month,
          year,
          amount,
        },
      ];
    });
  }

  return (
    <MoneyTrackContext.Provider
      value={{
        accounts,
        setAccounts,
        transactions,
        addTransaction,
        deleteTransaction,
        budgets,
        setMonthlyBudget,
      }}
    >
      {children}
    </MoneyTrackContext.Provider>
  );
}