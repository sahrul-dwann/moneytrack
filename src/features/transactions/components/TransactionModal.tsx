import {
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  X,
} from "lucide-react";

import type {
  Account,
  TransactionType,
} from "../../../providers/MoneyTrackContext";

import { transactionCategories } from "../utils/transactionCategories";

type TransactionModalProps = {
  isOpen: boolean;
  accounts: Account[];

  type: TransactionType;
  amount: string;
  category: string;
  accountId: string;
  date: string;
  note: string;

  onTypeChange: (type: TransactionType) => void;
  onAmountChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onAccountChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onNoteChange: (value: string) => void;

  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
};

export default function TransactionModal({
  isOpen,
  accounts,
  type,
  amount,
  category,
  accountId,
  date,
  note,
  onTypeChange,
  onAmountChange,
  onCategoryChange,
  onAccountChange,
  onDateChange,
  onNoteChange,
  onSubmit,
  onClose,
}: TransactionModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#20251F]/60 p-4"
      onClick={onClose}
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
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="rounded-lg p-2 text-[#667267] transition hover:bg-[#EAF1E8]"
          >
            <X size={22} />
          </button>
        </div>

        {/* Formulir Transaksi */}
        <form onSubmit={onSubmit} className="space-y-5 p-5">
          {/* Jenis Transaksi */}
          <div>
            <label className="mb-2 block text-sm font-bold text-[#20251F]">
              Jenis Transaksi
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onTypeChange("income")}
                className={`flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] p-3 font-bold transition ${
                  type === "income"
                    ? "bg-[#2F8547] text-white shadow-[3px_3px_0_#20251F]"
                    : "bg-white text-[#667267]"
                }`}
              >
                <ArrowDownLeft size={19} />
                Pemasukan
              </button>

              <button
                type="button"
                onClick={() => onTypeChange("expense")}
                className={`flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] p-3 font-bold transition ${
                  type === "expense"
                    ? "bg-[#FF9D35] text-[#20251F] shadow-[3px_3px_0_#20251F]"
                    : "bg-white text-[#667267]"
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
              onChange={(event) => onAmountChange(event.target.value)}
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
              onChange={(event) => onCategoryChange(event.target.value)}
              className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
            >
              {transactionCategories[type].map((item) => (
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
              Rekening{" "}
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
                onChange={(event) => onAccountChange(event.target.value)}
                className="w-full rounded-xl border-2 border-[#20251F] bg-white py-3 pl-10 pr-4 outline-none focus:border-[#2F8547]"
              >
                <option value="">Tidak memilih rekening</option>

                {accounts.map((account) => (
                  <option key={account.id} value={String(account.id)}>
                    {account.name}
                  </option>
                ))}
              </select>
            </div>

            {accounts.length === 0 && (
              <p className="mt-2 text-xs text-[#667267]">
                Anda belum memiliki rekening. Transaksi tetap bisa dicatat
                tanpa memilih rekening.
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
              onChange={(event) => onDateChange(event.target.value)}
              className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
            />
          </div>

          {/* Catatan */}
          <div>
            <label
              htmlFor="note"
              className="mb-2 block text-sm font-bold text-[#20251F]"
            >
              Catatan{" "}
              <span className="font-normal text-[#667267]">
                (Opsional)
              </span>
            </label>

            <textarea
              id="note"
              rows={3}
              value={note}
              onChange={(event) => onNoteChange(event.target.value)}
              placeholder="Tambahkan keterangan..."
              className="w-full resize-none rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
            />
          </div>

          {/* Tombol Aksi */}
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border-2 border-[#20251F] bg-white px-5 py-3 font-bold text-[#20251F] transition hover:bg-[#EAF1E8]"
            >
              Batal
            </button>

            <button
              type="submit"
              className="rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 font-bold text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              Simpan Transaksi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}