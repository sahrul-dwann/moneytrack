import {
  Search,
  ArrowDownLeft,
  ArrowUpRight,
  ReceiptText,
  Trash2,
} from "lucide-react";

import type {
  Account,
  Transaction,
} from "../../../providers/MoneyTrackContext";

import { formatCurrency, formatTransactionDate } from "../utils/transactionFormatters";

type TransactionListProps = {
  transactions: Transaction[];
  accounts: Account[];
  search: string;
  onSearchChange: (value: string) => void;
  onDelete: (id: number) => void;
  totalTransactions: number;
};

export default function TransactionList({
  transactions,
  accounts,
  search,
  onSearchChange,
  onDelete,
  totalTransactions,
}: TransactionListProps) {
  return (
    <div className="rounded-2xl border-2 border-[#20251F] bg-white shadow-[4px_4px_0_#20251F]">
      {/* Header daftar transaksi */}
      <div className="flex flex-col justify-between gap-4 border-b-2 border-[#20251F] p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-black text-[#164B2B]">
            Semua Transaksi
          </h2>

          <p className="mt-1 text-sm text-[#667267]">
            Lihat dan kelola aktivitas keuangan Anda.
          </p>
        </div>

        {/* Pencarian */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#667267]"
            size={18}
          />

          <input
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari transaksi..."
            aria-label="Cari transaksi"
            className="w-full rounded-xl border-2 border-[#20251F] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#2F8547] sm:w-64"
          />
        </div>
      </div>

      {/* Daftar transaksi */}
      <div className="divide-y divide-[#E5EAE3]">
        {transactions.length === 0 ? (
          <div className="p-10 text-center">
            <ReceiptText
              size={42}
              className="mx-auto mb-3 text-[#A5B2A5]"
            />

            <p className="font-bold text-[#164B2B]">
              {totalTransactions === 0
                ? "Belum ada transaksi"
                : "Transaksi tidak ditemukan"}
            </p>

            <p className="mt-1 text-sm text-[#667267]">
              {totalTransactions === 0
                ? "Mulai catat aktivitas keuangan Anda."
                : "Coba gunakan kata kunci pencarian lainnya."}
            </p>
          </div>
        ) : (
          transactions.map((transaction) => {
            const transactionAccount = accounts.find(
              (account) => account.id === transaction.accountId,
            );

            return (
              <div
                key={transaction.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                {/* Informasi transaksi */}
                <div className="flex items-center gap-4">
                  <div
                    className={`rounded-xl p-3 ${
                      transaction.type === "income"
                        ? "bg-[#DCEBDD] text-[#2F8547]"
                        : "bg-[#FFE1B8] text-[#C45B3D]"
                    }`}
                  >
                    {transaction.type === "income" ? (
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
                      {transaction.note || "Tanpa catatan"} ·{" "}
                      {transactionAccount?.name || "Tanpa rekening"}
                    </p>

                    <p className="mt-1 text-xs text-[#8A968A]">
                      {formatTransactionDate(transaction.date)}
                    </p>
                  </div>
                </div>

                {/* Nominal dan tombol hapus */}
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p
                    className={`font-black ${
                      transaction.type === "income"
                        ? "text-[#2F8547]"
                        : "text-[#C45B3D]"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </p>

                  <button
                    type="button"
                    onClick={() => onDelete(transaction.id)}
                    title="Hapus transaksi"
                    aria-label={`Hapus transaksi ${transaction.category}`}
                    className="rounded-lg p-2 text-[#C45B3D] transition hover:bg-[#FFE1B8]"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}