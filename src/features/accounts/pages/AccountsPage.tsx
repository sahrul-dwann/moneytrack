
import { useState, type FormEvent } from 'react'
import {
  Plus,
  Wallet,
  Building2,
  Smartphone,
  Banknote,
  Pencil,
  Trash2,
  X,
  CreditCard,
} from 'lucide-react'

import { useMoneyTrack } from '../../../providers/useMoneyTrack'
import {
  type Account,
  type AccountType,
} from '../../../providers/MoneyTrackContext'

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

function getAccountIcon(type: AccountType) {
  switch (type) {
    case 'bank':
      return Building2
    case 'tunai':
      return Banknote
    case 'dompet_digital':
      return Smartphone
  }
}

function getAccountTypeLabel(type: AccountType) {
  switch (type) {
    case 'bank':
      return 'Rekening Bank'
    case 'tunai':
      return 'Tunai'
    case 'dompet_digital':
      return 'Dompet Digital'
  }
}

function AccountsPage() {
  const { accounts, setAccounts, transactions } = useMoneyTrack()

  const [showModal, setShowModal] = useState(false)
  const [editingAccount, setEditingAccount] = useState<Account | null>(null)

  const [name, setName] = useState('')
  const [type, setType] = useState<AccountType>('bank')
  const [balance, setBalance] = useState('')
  const [description, setDescription] = useState('')

  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0,
  )

  const totalAccounts = accounts.length

  const hasTransactions = editingAccount
    ? transactions.some(
        (transaction) => transaction.accountId === editingAccount.id,
      )
    : false

  function resetForm() {
    setName('')
    setType('bank')
    setBalance('')
    setDescription('')
    setEditingAccount(null)
  }

  function openAddModal() {
    resetForm()
    setShowModal(true)
  }

  function openEditModal(account: Account) {
    setEditingAccount(account)
    setName(account.name)
    setType(account.type)
    setBalance(String(account.balance))
    setDescription(account.description)
    setShowModal(true)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const accountData: Account = {
      id: editingAccount ? editingAccount.id : Date.now(),
      name: name.trim(),
      type,
      balance: Number(balance),
      description: description.trim(),
    }

    if (editingAccount) {
      setAccounts((previous) =>
        previous.map((account) =>
          account.id === editingAccount.id
            ? {
                ...accountData,
                // Pertahankan saldo berjalan jika rekening sudah
                // memiliki riwayat transaksi.
                balance: hasTransactions
                  ? account.balance
                  : accountData.balance,
              }
            : account,
        ),
      )
    } else {
      setAccounts((previous) => [...previous, accountData])
    }

    resetForm()
    setShowModal(false)
  }

  function handleDelete(id: number) {
    const hasHistory = transactions.some(
      (transaction) => transaction.accountId === id,
    )

    if (hasHistory) {
      window.alert(
        'Rekening ini memiliki riwayat transaksi. Rekening tidak dapat dihapus.',
      )
      return
    }

    const confirmed = window.confirm(
      'Apakah Anda yakin ingin menghapus rekening ini?',
    )

    if (confirmed) {
      setAccounts((previous) =>
        previous.filter((account) => account.id !== id),
      )
    }
  }

  return (
    <div className="space-y-8">
      {/* Judul Halaman */}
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
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 font-bold text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
        >
          <Plus size={20} />
          Tambah Rekening
        </button>
      </div>

      {/* Ringkasan Saldo */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-[#20251F] bg-[#164B2B] p-6 shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <Wallet size={24} className="text-white" />
            </div>
            <p className="font-semibold text-white/70">
              Total Saldo Seluruh Rekening
            </p>
          </div>

          <h2 className="mt-5 text-3xl font-black text-white">
            {formatCurrency(totalBalance)}
          </h2>

          <p className="mt-2 text-sm text-white/60">
            Akumulasi saldo dari semua rekening.
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#20251F] bg-white p-6 shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#FFE1B8] p-3">
              <CreditCard size={24} className="text-[#C45B3D]" />
            </div>
            <p className="font-semibold text-[#667267]">
              Jumlah Rekening
            </p>
          </div>

          <h2 className="mt-5 text-3xl font-black text-[#164B2B]">
            {totalAccounts} Rekening
          </h2>

          <p className="mt-2 text-sm text-[#667267]">
            Total rekening yang Anda miliki.
          </p>
        </div>
      </div>

      {/* Daftar Rekening */}
      <div>
        <div className="mb-5">
          <h2 className="text-xl font-black text-[#164B2B]">
            Daftar Rekening
          </h2>
          <p className="mt-1 text-sm text-[#667267]">
            Semua rekening pribadi Anda.
          </p>
        </div>

        {accounts.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-[#A5B2A5] bg-white p-12 text-center">
            <Wallet
              size={44}
              className="mx-auto mb-3 text-[#A5B2A5]"
            />
            <h3 className="font-bold text-[#164B2B]">
              Belum ada rekening
            </h3>
            <p className="mt-1 text-sm text-[#667267]">
              Tambahkan rekening pertama Anda.
            </p>
            <button
              onClick={openAddModal}
              className="mt-5 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 font-bold shadow-[3px_3px_0_#20251F]"
            >
              Tambah Rekening
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {accounts.map((account) => {
              const Icon = getAccountIcon(account.type)

              return (
                <div
                  key={account.id}
                  className="rounded-2xl border-2 border-[#20251F] bg-white p-5 shadow-[4px_4px_0_#20251F]"
                >
                  <div className="flex items-start justify-between">
                    <div className="rounded-xl bg-[#DCEBDD] p-3 text-[#164B2B]">
                      <Icon size={25} />
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditModal(account)}
                        title="Edit rekening"
                        className="rounded-lg border border-[#DCEBDD] p-2 text-[#164B2B] transition hover:bg-[#DCEBDD]"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(account.id)}
                        title="Hapus rekening"
                        className="rounded-lg border border-[#FFE1B8] p-2 text-[#C45B3D] transition hover:bg-[#FFE1B8]"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="text-sm font-semibold text-[#667267]">
                      {getAccountTypeLabel(account.type)}
                    </p>

                    <h3 className="mt-1 text-xl font-black text-[#164B2B]">
                      {account.name}
                    </h3>

                    <p className="mt-1 text-sm text-[#8A968A]">
                      {account.description || 'Tidak ada keterangan'}
                    </p>
                  </div>

                  <div className="mt-6 border-t-2 border-dashed border-[#DCEBDD] pt-4">
                    <p className="text-sm font-semibold text-[#667267]">
                      Saldo Saat Ini
                    </p>

                    <h2 className="mt-1 text-2xl font-black text-[#164B2B]">
                      {formatCurrency(account.balance)}
                    </h2>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Modal Tambah dan Edit Rekening */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#20251F]/60 p-4"
          onClick={() => {
            setShowModal(false)
            resetForm()
          }}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-[#20251F] bg-[#F5F3E9] shadow-[6px_6px_0_#20251F]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b-2 border-[#20251F] bg-white p-5">
              <div>
                <h2 className="text-xl font-black text-[#164B2B]">
                  {editingAccount ? 'Edit Rekening' : 'Tambah Rekening'}
                </h2>
                <p className="mt-1 text-sm text-[#667267]">
                  Lengkapi informasi rekening Anda.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowModal(false)
                  resetForm()
                }}
                className="rounded-lg p-2 text-[#667267] transition hover:bg-[#EAF1E8]"
              >
                <X size={22} />
              </button>
            </div>

            {/* Formulir */}
            <form onSubmit={handleSubmit} className="space-y-5 p-5">
              <div>
                <label
                  htmlFor="accountName"
                  className="mb-2 block text-sm font-bold text-[#20251F]"
                >
                  Nama Rekening
                </label>

                <input
                  id="accountName"
                  type="text"
                  required
                  maxLength={50}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Contoh: BCA, Dompet Tunai"
                  className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
                />
              </div>

              <div>
                <label
                  htmlFor="accountType"
                  className="mb-2 block text-sm font-bold text-[#20251F]"
                >
                  Jenis Rekening
                </label>

                <select
                  id="accountType"
                  value={type}
                  onChange={(event) =>
                    setType(event.target.value as AccountType)
                  }
                  className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
                >
                  <option value="bank">Rekening Bank</option>
                  <option value="tunai">Tunai</option>
                  <option value="dompet_digital">Dompet Digital</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="accountBalance"
                  className="mb-2 block text-sm font-bold text-[#20251F]"
                >
                  Saldo Awal (Rp)
                </label>

                <input
                  id="accountBalance"
                  type="number"
                  step="1"
                  required
                  disabled={hasTransactions}
                  value={balance}
                  onChange={(event) => setBalance(event.target.value)}
                  placeholder="Masukkan saldo awal"
                  className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547] disabled:cursor-not-allowed disabled:bg-[#E5EAE3]"
                />

                {hasTransactions && (
                  <p className="mt-2 text-xs text-[#C45B3D]">
                    Saldo tidak dapat diubah karena rekening sudah memiliki
                    riwayat transaksi.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="accountDescription"
                  className="mb-2 block text-sm font-bold text-[#20251F]"
                >
                  Keterangan
                  <span className="font-normal text-[#667267]">
                    {' '}(Opsional)
                  </span>
                </label>

                <textarea
                  id="accountDescription"
                  rows={3}
                  maxLength={200}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Tambahkan keterangan rekening..."
                  className="w-full resize-none rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    resetForm()
                  }}
                  className="rounded-xl border-2 border-[#20251F] bg-white px-5 py-3 font-bold text-[#20251F] transition hover:bg-[#EAF1E8]"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 font-bold text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                >
                  {editingAccount ? 'Simpan Perubahan' : 'Simpan Rekening'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AccountsPage
