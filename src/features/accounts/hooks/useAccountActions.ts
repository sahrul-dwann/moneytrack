
import type { Account, Transaction } from "../../../providers/MoneyTrackContext";

type UseAccountActionsParams = {
  setAccounts: React.Dispatch<React.SetStateAction<Account[]>>;
  transactions: Transaction[];
};

export function useAccountActions({
  setAccounts,
  transactions,
}: UseAccountActionsParams) {
  function handleDelete(accountId: number) {
    const hasHistory = transactions.some(
      (transaction) => transaction.accountId === accountId,
    );

    if (hasHistory) {
      window.alert(
        "Rekening ini memiliki riwayat transaksi. Rekening tidak dapat dihapus.",
      );

      return;
    }

    const confirmed = window.confirm(
      "Apakah Anda yakin ingin menghapus rekening ini?",
    );

    if (!confirmed) return;

    setAccounts((previous) =>
      previous.filter((account) => account.id !== accountId),
    );
  }

  return {
    handleDelete,
  };
}
