import { useState, type FormEvent } from "react";

import {
  type Transaction,
  type TransactionType,
} from "../../../providers/MoneyTrackContext";

import { transactionCategories } from "../utils/transactionCategories";
import { getTodayDate } from "../utils/transactionFormatters";

type UseTransactionFormParams = {
  addTransaction: (transaction: Transaction) => void;
};

export function useTransactionForm({
  addTransaction,
}: UseTransactionFormParams) {
  const [showModal, setShowModal] = useState(false);

  const [type, setType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(
    transactionCategories.expense[0],
  );
  const [accountId, setAccountId] = useState("");
  const [date, setDate] = useState(getTodayDate());
  const [note, setNote] = useState("");

  function resetForm() {
    setType("expense");
    setAmount("");
    setCategory(transactionCategories.expense[0]);
    setAccountId("");
    setDate(getTodayDate());
    setNote("");
  }

  function openModal() {
    resetForm();
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    resetForm();
  }

  function handleTypeChange(newType: TransactionType) {
    setType(newType);
    setCategory(transactionCategories[newType][0]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (
      amount.trim() === "" ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      window.alert("Masukkan nominal transaksi yang valid.");
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      type,
      amount: numericAmount,
      category,
      accountId: accountId ? Number(accountId) : null,
      date,
      note: note.trim(),
    };

    addTransaction(newTransaction);
    closeModal();
  }

  return {
    showModal,
    type,
    amount,
    category,
    accountId,
    date,
    note,

    setAmount,
    setCategory,
    setAccountId,
    setDate,
    setNote,

    openModal,
    closeModal,
    handleTypeChange,
    handleSubmit,
  };
}