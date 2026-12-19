
import { useState, type FormEvent } from "react";

import type {
  Account,
  AccountType,
} from "../../../providers/MoneyTrackContext";

type UseAccountFormParams = {
  setAccounts: React.Dispatch<React.SetStateAction<Account[]>>;
  transactions: {
    accountId: number | null;
  }[];
};

export function useAccountForm({
  setAccounts,
  transactions,
}: UseAccountFormParams) {
  const [showModal, setShowModal] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(
    null,
  );

  const [name, setName] = useState("");
  const [type, setType] = useState<AccountType>("bank");
  const [balance, setBalance] = useState("");
  const [description, setDescription] = useState("");

  const hasTransactions = editingAccount
    ? transactions.some(
        (transaction) =>
          transaction.accountId === editingAccount.id,
      )
    : false;

  function resetForm() {
    setName("");
    setType("bank");
    setBalance("");
    setDescription("");
    setEditingAccount(null);
  }

  function openAddModal() {
    resetForm();
    setShowModal(true);
  }

  function openEditModal(account: Account) {
    setEditingAccount(account);
    setName(account.name);
    setType(account.type);
    setBalance(String(account.balance));
    setDescription(account.description);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    resetForm();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedBalance = Number(balance);

    if (!name.trim() || !Number.isFinite(parsedBalance)) {
      window.alert("Mohon lengkapi informasi rekening dengan benar.");
      return;
    }

    const accountData: Account = {
      id: editingAccount ? editingAccount.id : Date.now(),
      name: name.trim(),
      type,
      balance: parsedBalance,
      description: description.trim(),
    };

    if (editingAccount) {
      setAccounts((previous) =>
        previous.map((account) =>
          account.id === editingAccount.id
            ? {
                ...accountData,
                // Pertahankan saldo berjalan jika sudah ada transaksi.
                balance: hasTransactions
                  ? account.balance
                  : accountData.balance,
              }
            : account,
        ),
      );
    } else {
      setAccounts((previous) => [...previous, accountData]);
    }

    closeModal();
  }

  return {
    showModal,
    editingAccount,
    name,
    type,
    balance,
    description,
    hasTransactions,

    setName,
    setType,
    setBalance,
    setDescription,

    openAddModal,
    openEditModal,
    closeModal,
    handleSubmit,
  };
}
