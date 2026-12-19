import { useState } from "react";
import { useMoneyTrack } from "../../../providers/useMoneyTrack";

import TransactionHeader from "../components/TransactionHeader";
import TransactionOverview from "../components/TransactionOverview";
import TransactionList from "../components/TransactionList";
import TransactionModal from "../components/TransactionModal";

import { useTransactionData } from "../hooks/useTransactionData";
import { useTransactionForm } from "../hooks/useTransactionForm";
import { useTransactionActions } from "../hooks/useTransactionActions";

function TransactionsPage() {
  const {
    transactions,
    accounts,
    addTransaction,
    deleteTransaction,
  } = useMoneyTrack();

  // Search
  const [search, setSearch] = useState("");

  // Transaction data
  const {
    totalIncome,
    totalExpense,
    netCashFlow,
    filteredTransactions,
  } = useTransactionData({
    transactions,
    accounts,
    search,
  });

  // Transaction form
  const transactionForm = useTransactionForm({
    addTransaction,
  });

  // Transaction actions
  const { handleDelete } = useTransactionActions({
    deleteTransaction,
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <TransactionHeader
        onAdd={transactionForm.openModal}
      />

      {/* Summary */}
      <TransactionOverview
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        netCashFlow={netCashFlow}
      />

      {/* Transaction List */}
      <TransactionList
        transactions={filteredTransactions}
        accounts={accounts}
        search={search}
        onSearchChange={setSearch}
        onDelete={handleDelete}
        totalTransactions={transactions.length}
      />

      {/* Add Transaction Modal */}
      <TransactionModal
        isOpen={transactionForm.showModal}
        accounts={accounts}
        type={transactionForm.type}
        amount={transactionForm.amount}
        category={transactionForm.category}
        accountId={transactionForm.accountId}
        date={transactionForm.date}
        note={transactionForm.note}
        onTypeChange={transactionForm.handleTypeChange}
        onAmountChange={transactionForm.setAmount}
        onCategoryChange={transactionForm.setCategory}
        onAccountChange={transactionForm.setAccountId}
        onDateChange={transactionForm.setDate}
        onNoteChange={transactionForm.setNote}
        onSubmit={transactionForm.handleSubmit}
        onClose={transactionForm.closeModal}
      />
    </div>
  );
}

export default TransactionsPage;