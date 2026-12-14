
import { useState, type FormEvent } from 'react'
import {
  Plus,
  Search,
  ArrowDownLeft,
  ArrowUpRight,
  X,
  Wallet,
  ReceiptText,
  Trash2,
} from 'lucide-react'

import { useMoneyTrack } from '../../../providers/useMoneyTrack'
import {
  type Transaction,
  type TransactionType,
} from '../../../providers/MoneyTrackContext'

const categories = {
  income: [
    'Gaji',
    'Bisnis',
    'Investasi',
    'Hadiah',
    'Pemasukan Lainnya',
  ],
  expense: [
    'Makanan & Minuman',
    'Transportasi',
    'Belanja',
    'Tagihan',
    'Hiburan',
    'Kesehatan',
    'Pendidikan',
    'Pengeluaran Lainnya',
  ],
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

function getTodayDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function TransactionsPage() {
  const {
    transactions,
    accounts,
    addTransaction,
    deleteTransaction,
  } = useMoneyTrack()

  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')

  const [type, setType] = useState<TransactionType>('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(categories.expense[0])
  const [accountId, setAccountId] = useState('')
  const [date, setDate] = useState(getTodayDate())
  const [note, setNote] = useState('')

  const totalIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0)

  const totalExpense = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0)

  const netCashFlow = totalIncome - totalExpense

  const filteredTransactions = transactions.filter((transaction) => {
    const keyword = search.toLowerCase()

    const transactionAccount =
      accounts.find((item) => item.id === transaction.accountId)?.name ?? ''

    return (
      transaction.category.toLowerCase().includes(keyword) ||
      transaction.note.toLowerCase().includes(keyword) ||
      transactionAccount.toLowerCase().includes(keyword)
    )
  })

  function resetForm() {
    setType('expense')
    setAmount('')
    setCategory(categories.expense[0])
    setAccountId('')
    setDate(getTodayDate())
    setNote('')
  }

  function handleTypeChange(newType: TransactionType) {
    setType(newType)
    setCategory(categories[newType][0])
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const numericAmount = Number(amount)

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      window.alert('Masukkan nominal transaksi yang valid.')
      return
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      type,
      amount: numericAmount,
      category,
      accountId: accountId ? Number(accountId) : null,
      date,
      note: note.trim(),
    }

    addTransaction(newTransaction)

    resetForm()
    setShowModal(false)
  }

  function handleDelete(id: number) {
    const confirmed = window.confirm(
      'Apakah Anda yakin ingin menghapus transaksi ini?',
    )

    if (confirmed) {
      deleteTransaction(id)
    }
  }

  return (
    <div className="space-y-8">
      {/* Judul Halaman */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-black text-[#164B2B]">
            Transaksi
          </h1>
          <p className="mt-1 text-sm text-[#667267]">
            Kelola dan pantau seluruh transaksi keuangan Anda.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 font-bold text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
        >
          <Plus size={20} />
          Tambah Transaksi
        </button>
      </div>

      {/* Ringkasan Transaksi */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border-2 border-[#20251F] bg-white p-5 shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#DCEBDD] p-3">
              <ArrowDownLeft className="text-[#2F8547]" size={22} />
            </div>
            <p className="font-semibold text-[#667267]">
              Total Pemasukan
            </p>
          </div>
          <h2 className="mt-5 text-2xl font-black text-[#164B2B]">
            {formatCurrency(totalIncome)}
          </h2>
        </div>

        <div className="rounded-2xl border-2 border-[#20251F] bg-white p-5 shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#FFE1B8] p-3">
              <ArrowUpRight className="text-[#C45B3D]" size={22} />
            </div>
            <p className="font-semibold text-[#667267]">
              Total Pengeluaran
            </p>
          </div>
          <h2 className="mt-5 text-2xl font-black text-[#164B2B]">
            {formatCurrency(totalExpense)}
          </h2>
        </div>

        <div className="rounded-2xl border-2 border-[#20251F] bg-[#164B2B] p-5 shadow-[4px_4px_0_#20251F]">
          <p className="font-semibold text-white/70">
            Arus Kas Bersih
          </p>
          <h2 className="mt-5 text-2xl font-black text-white">
            {formatCurrency(netCashFlow)}
          </h2>
        </div>
      </div>

      {/* Daftar Transaksi */}
      <div className="rounded-2xl border-2 border-[#20251F] bg-white shadow-[4px_4px_0_#20251F]">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#20251F] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-black text-[#164B2B]">
              Semua Transaksi
            </h2>
            <p className="mt-1 text-sm text-[#667267]">
              Lihat dan kelola aktivitas keuangan Anda.
            </p>
          </div>

          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#667267]"
              size={18}
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari transaksi..."
              className="w-full rounded-xl border-2 border-[#20251F] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#2F8547] sm:w-64"
            />
          </div>
        </div>

        <div className="divide-y divide-[#E5EAE3]">
          {filteredTransactions.length === 0 ? (
            <div className="p-10 text-center">
              <ReceiptText
                size={42}
                className="mx-auto mb-3 text-[#A5B2A5]"
              />
              <p className="font-bold text-[#164B2B]">
                {transactions.length === 0
                  ? 'Belum ada transaksi'
                  : 'Transaksi tidak ditemukan'}
              </p>
              <p className="mt-1 text-sm text-[#667267]">
                {transactions.length === 0
                  ? 'Mulai catat aktivitas keuangan Anda.'
                  : 'Coba gunakan kata kunci pencarian lainnya.'}
              </p>
            </div>
          ) : (
            filteredTransactions.map((transaction) => {
              const transactionAccount = accounts.find(
                (item) => item.id === transaction.accountId,
              )

              return (
                <div
                  key={transaction.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`rounded-xl p-3 ${
                        transaction.type === 'income'
                          ? 'bg-[#DCEBDD] text-[#2F8547]'
                          : 'bg-[#FFE1B8] text-[#C45B3D]'
                      }`}
                    >
                      {transaction.type === 'income' ? (
                        <ArrowDownLeft size={22} />
                      ) : (
                        <ArrowUpRight size={22} />
                      )}
                    </div>

                    <div>
                      <p className="font-bold text-[#164B2B]">
                        {transaction.category}
                      </p>
                      <p className="mt-1 text-sm text-[#667267]">
                        {transaction.note || 'Tanpa catatan'} ·{' '}
                        {transactionAccount?.name || 'Tanpa rekening'}
                      </p>
                      <p className="mt-1 text-xs text-[#8A968A]">
                        {new Date(
                          `${transaction.date}T00:00:00`,
                        ).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <p
                      className={`font-black ${
                        transaction.type === 'income'
                          ? 'text-[#2F8547]'
                          : 'text-[#C45B3D]'
                      }`}
                    >
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </p>

                    <button
                      onClick={() => handleDelete(transaction.id)}
                      title="Hapus transaksi"
                      className="rounded-lg p-2 text-[#C45B3D] transition hover:bg-[#FFE1B8]"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>

      {/* Modal Tambah Transaksi */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#20251F]/60 p-4"
          onClick={() => {
            setShowModal(false)
            resetForm()
          }}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border-2 border-[#20251F] bg-[#F5F3E9] shadow-[6px_6px_0_#20251F]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b-2 border-[#20251F] bg-white p-5">
              <div>
                <h2 className="text-xl font-black text-[#164B2B]">
                  Tambah Transaksi
                </h2>
                <p className="mt-1 text-sm text-[#667267]">
                  Catat pemasukan atau pengeluaran Anda.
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

            {/* Formulir Transaksi */}
            <form onSubmit={handleSubmit} className="space-y-5 p-5">
              {/* Jenis Transaksi */}
              <div>
                <label className="mb-2 block text-sm font-bold text-[#20251F]">
                  Jenis Transaksi
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleTypeChange('income')}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] p-3 font-bold transition ${
                      type === 'income'
                        ? 'bg-[#2F8547] text-white shadow-[3px_3px_0_#20251F]'
                        : 'bg-white text-[#667267]'
                    }`}
                  >
                    <ArrowDownLeft size={19} />
                    Pemasukan
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTypeChange('expense')}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] p-3 font-bold transition ${
                      type === 'expense'
                        ? 'bg-[#FF9D35] text-[#20251F] shadow-[3px_3px_0_#20251F]'
                        : 'bg-white text-[#667267]'
                    }`}
                  >
                    <ArrowUpRight size={19} />
                    Pengeluaran
                  </button>
                </div>
              </div>

              {/* Nominal */}
              <div>
                <label
                  htmlFor="amount"
                  className="mb-2 block text-sm font-bold text-[#20251F]"
                >
                  Nominal (Rp)
                </label>
                <input
                  id="amount"
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Masukkan nominal"
                  className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
                />
              </div>

              {/* Kategori */}
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-bold text-[#20251F]"
                >
                  Kategori
                </label>
                <select
                  id="category"
                  required
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
                >
                  {categories[type].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rekening */}
              <div>
                <label
                  htmlFor="account"
                  className="mb-2 block text-sm font-bold text-[#20251F]"
                >
                  Rekening{' '}
                  <span className="font-normal text-[#667267]">
                    (Opsional)
                  </span>
                </label>
                <div className="relative">
                  <Wallet
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#667267]"
                  />
                  <select
                    id="account"
                    value={accountId}
                    onChange={(event) => setAccountId(event.target.value)}
                    className="w-full rounded-xl border-2 border-[#20251F] bg-white py-3 pl-10 pr-4 outline-none focus:border-[#2F8547]"
                  >
                    <option value="">Tidak memilih rekening</option>
                    {accounts.map((item) => (
                      <option key={item.id} value={String(item.id)}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
                {accounts.length === 0 && (
                  <p className="mt-2 text-xs text-[#667267]">
                    Anda belum memiliki rekening. Transaksi tetap bisa
                    dicatat tanpa memilih rekening.
                  </p>
                )}
              </div>

              {/* Tanggal */}
              <div>
                <label
                  htmlFor="date"
                  className="mb-2 block text-sm font-bold text-[#20251F]"
                >
                  Tanggal Transaksi
                </label>
                <input
                  id="date"
                  type="date"
                  required
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
                />
              </div>

              {/* Catatan */}
              <div>
                <label
                  htmlFor="note"
                  className="mb-2 block text-sm font-bold text-[#20251F]"
                >
                  Catatan{' '}
                  <span className="font-normal text-[#667267]">
                    (Opsional)
                  </span>
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Tambahkan keterangan..."
                  className="w-full resize-none rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
                />
              </div>

              {/* Tombol Aksi */}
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
                  Simpan Transaksi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default TransactionsPage
