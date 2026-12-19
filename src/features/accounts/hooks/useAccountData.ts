import type {
  Account,
  Transaction,
} from "../../../providers/MoneyTrackContext";

type UseAccountDataParams = {
  accounts: Account[];
  transactions: Transaction[];
};

export function useAccountData({
  accounts,
  transactions,
}: UseAccountDataParams) {
  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0,
  );

  const accountCount = accounts.length;

  function hasTransactionHistory(accountId: number) {
    return transactions.some(
      (transaction) => transaction.accountId === accountId,
    );
  }

  return {
    totalBalance,
    accountCount,
    hasTransactionHistory,
  };
}