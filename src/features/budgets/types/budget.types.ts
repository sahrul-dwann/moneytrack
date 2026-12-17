
export type BudgetRecord = {
  month: number;
  year: number;
  amount: number;
};

export type BudgetData = {
  budgetAmount: number;
  monthlyExpenses: number;
  remainingBudget: number;
  progress: number;
  isExceeded: boolean;
  monthLabel: string;
};
