
import { useState, type FormEvent } from "react";

type UseBudgetFormParams = {
  currentMonth: number;
  currentYear: number;
  setMonthlyBudget: (
    amount: number,
    month: number,
    year: number,
  ) => void;
};

export function useBudgetForm({
  currentMonth,
  currentYear,
  setMonthlyBudget,
}: UseBudgetFormParams) {
  const [amount, setAmount] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      window.alert("Masukkan nominal anggaran yang valid.");
      return;
    }

    setMonthlyBudget(parsedAmount, currentMonth, currentYear);

    setAmount("");
    setIsEditing(false);
  }

  function handleEdit(currentBudgetAmount?: number) {
    setAmount(
      currentBudgetAmount !== undefined
        ? String(currentBudgetAmount)
        : "",
    );

    setIsEditing(true);
  }

  function handleCancelEdit() {
    setAmount("");
    setIsEditing(false);
  }

  return {
    amount,
    setAmount,
    isEditing,
    handleSubmit,
    handleEdit,
    handleCancelEdit,
  };
}
