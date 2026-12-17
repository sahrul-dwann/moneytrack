
import type { Transaction } from "../../../providers/MoneyTrackContext";
import type { BudgetRecord } from "../types/budget.types";
import { monthFormatter } from "../utils/budgetFormatters";

type UseBudgetDataParams = {
  budgets: BudgetRecord[];
  transactions: Transaction[];
};

export function useBudgetData({
  budgets,
  transactions,
}: UseBudgetDataParams) {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const currentBudget = budgets.find(
    (budget) =>
      budget.month === currentMonth &&
      budget.year === currentYear,
  );

  const monthlyExpenses = transactions
    .filter((transaction) => {
      if (transaction.type !== "expense") return false;

      const transactionDate = new Date(
        `${transaction.date}T00:00:00`,
      );

      return (
        transactionDate.getMonth() === currentMonth &&
        transactionDate.getFullYear() === currentYear
      );
    })
    .reduce((total, transaction) => total + transaction.amount, 0);

  const budgetAmount = currentBudget?.amount ?? 0;
  const remainingBudget = budgetAmount - monthlyExpenses;

  const progress =
    budgetAmount > 0
      ? (monthlyExpenses / budgetAmount) * 100
      : 0;

  const isExceeded =
    budgetAmount > 0 && monthlyExpenses > budgetAmount;

  const monthLabel = monthFormatter.format(currentDate);

  return {
    currentMonth,
    currentYear,
    currentBudget,
    monthlyExpenses,
    budgetAmount,
    remainingBudget,
    progress,
    isExceeded,
    monthLabel,
  };
}
