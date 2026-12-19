type UseTransactionActionsParams = {
  deleteTransaction: (id: number) => void;
};

export function useTransactionActions({
  deleteTransaction,
}: UseTransactionActionsParams) {
  function handleDelete(transactionId: number) {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin menghapus transaksi ini?",
    );

    if (!confirmed) return;

    deleteTransaction(transactionId);
  }

  return { handleDelete };
}