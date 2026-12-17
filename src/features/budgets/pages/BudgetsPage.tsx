
import { CalendarDays } from "lucide-react";

import { useMoneyTrack } from "../../../providers/useMoneyTrack";

import BudgetOverview from "../components/BudgetOverview";
import BudgetForm from "../components/BudgetForm";
import BudgetProgress from "../components/BudgetProgress";

import { useBudgetData } from "../hooks/useBudgetData";
import { useBudgetForm } from "../hooks/useBudgetForm";

export default function BudgetsPage() {
  const {
    budgets,
    transactions,
    setMonthlyBudget,
  } = useMoneyTrack();

  // Mengolah data anggaran dan pengeluaran.
  const {
    currentMonth,
    currentYear,
    currentBudget,
    monthlyExpenses,
    budgetAmount,
    remainingBudget,
    progress,
    isExceeded,
    monthLabel,
  } = useBudgetData({
    budgets,
    transactions,
  });

  // Mengelola form anggaran.
  const {
    amount,
    setAmount,
    isEditing,
    handleSubmit,
    handleEdit,
    handleCancelEdit,
  } = useBudgetForm({
    currentMonth,
    currentYear,
    setMonthlyBudget,
  });

  return (
    <div className="mx-auto max-w-[1600px] space-y-7">
      {/* Page Heading */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center rounded-full border-2 border-[#20251F] bg-[#FFE1B8] px-3 py-1 text-xs font-black text-[#20251F]">
            FINANCIAL PLANNING
          </div>

          <h1 className="text-3xl font-black tracking-tight text-[#20251F]">
            Anggaran
          </h1>

          <p className="mt-2 text-sm font-medium text-[#667267]">
            Atur batas pengeluaran dan pantau kondisi keuanganmu.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 text-sm font-bold text-[#20251F] shadow-[3px_3px_0_#20251F]">
          <CalendarDays size={18} />
          {monthLabel}
        </div>
      </section>

      {/* Budget Overview */}
      <BudgetOverview
        budgetAmount={budgetAmount}
        monthlyExpenses={monthlyExpenses}
        remainingBudget={remainingBudget}
        isExceeded={isExceeded}
      />

      {/* Budget Management */}
      <BudgetForm
        budgetAmount={budgetAmount}
        hasBudget={Boolean(currentBudget)}
        amount={amount}
        isEditing={isEditing}
        onAmountChange={setAmount}
        onSubmit={handleSubmit}
        onEdit={() => handleEdit(currentBudget?.amount)}
        onCancel={handleCancelEdit}
      />

      {/* Budget Progress */}
      <BudgetProgress
        hasBudget={Boolean(currentBudget)}
        monthlyExpenses={monthlyExpenses}
        budgetAmount={budgetAmount}
        progress={progress}
        isExceeded={isExceeded}
      />
    </div>
  );
}
