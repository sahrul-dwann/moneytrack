import { Plus } from "lucide-react";

import { useMoneyTrack } from "../../../providers/useMoneyTrack";

import AccountOverview from "../components/AccountOverview";
import AccountList from "../components/AccountList";
import AccountModal from "../components/AccountModal";

import { useAccountData } from "../hooks/useAccountData";
import { useAccountForm } from "../hooks/useAccountForm";
import { useAccountActions } from "../hooks/useAccountActions";

export default function AccountsPage() {
  const { accounts, setAccounts, transactions } = useMoneyTrack();

  const { totalBalance, accountCount } = useAccountData({
    accounts,
    transactions,
  });

  const accountForm = useAccountForm({
    setAccounts,
    transactions,
  });

  const { handleDelete } = useAccountActions({
    setAccounts,
    transactions,
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-black text-[#164B2B]">
            Rekening Saya
          </h1>

          <p className="mt-1 text-sm text-[#667267]">
            Kelola semua rekening dan saldo keuangan Anda.
          </p>
        </div>

        <button
          type="button"
          onClick={accountForm.openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 font-bold text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_#20251F] active:translate-x-0.75 active:translate-y-0.75 active:shadow-none"
        >
          <Plus size={20} />
          Tambah Rekening
        </button>
      </div>

      {/* Ringkasan rekening */}
      <AccountOverview
        totalBalance={totalBalance}
        accountCount={accountCount}
      />

      {/* Daftar rekening */}
      <AccountList
        accounts={accounts}
        onEdit={accountForm.openEditModal}
        onDelete={handleDelete}
        onAdd={accountForm.openAddModal}
      />

      {/* Modal rekening */}
      <AccountModal
        isOpen={accountForm.showModal}
        editingAccount={accountForm.editingAccount}
        name={accountForm.name}
        type={accountForm.type}
        balance={accountForm.balance}
        description={accountForm.description}
        hasTransactions={accountForm.hasTransactions}
        onNameChange={accountForm.setName}
        onTypeChange={accountForm.setType}
        onBalanceChange={accountForm.setBalance}
        onDescriptionChange={accountForm.setDescription}
        onSubmit={accountForm.handleSubmit}
        onClose={accountForm.closeModal}
      />
    </div>
  );
}