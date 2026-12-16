
import { useState, type ReactNode } from "react";
import {
  MoneyTrackContext,
  type Account,
  type Transaction,
  type Budget,
} from "./MoneyTrackContext";

const initialAccounts: Account[] = [
  {
    id: 1,
    name: "BCA",
    type: "bank",
    balance: 5000000,
    description: "Rekening tabungan utama",
  },
  {
    id: 2,
    name: "Dompet Tunai",
    type: "tunai",
    balance: 500000,
    description: "Uang tunai sehari-hari",
  },
  {
    id: 3,
    name: "GoPay",
    type: "dompet_digital",
    balance: 350000,
    description: "Dompet digital",
  },
];

export function MoneyTrackProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);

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

  function addTransaction(transaction: Transaction) {
    applyBalanceChange(transaction);

    setTransactions((previous) => [
      transaction,
      ...previous,
    ]);
  }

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
