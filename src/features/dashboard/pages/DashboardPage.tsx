
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  ReceiptText,
  PiggyBank,
  Plus,
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useMoneyTrack } from "../../../providers/useMoneyTrack";

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export default function DashboardPage() {
  const { accounts, transactions } = useMoneyTrack();

  // Total saldo seluruh rekening
  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0,
  );

  // Mengambil bulan dan tahun saat ini
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Transaksi pada bulan berjalan
  const monthlyTransactions = transactions.filter((transaction) => {
    const transactionDate = new Date(`${transaction.date}T00:00:00`);

    return (
      transactionDate.getMonth() === currentMonth &&
      transactionDate.getFullYear() === currentYear
    );
  });

  // Total pemasukan bulan ini
  const totalIncome = monthlyTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Total pengeluaran bulan ini
  const totalExpense = monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Lima transaksi terbaru
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="mx-auto max-w-[1600px] space-y-7">
      {/* Page Heading */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center rounded-full border-2 border-[#20251F] bg-[#FFE1B8] px-3 py-1 text-xs font-black text-[#20251F]">
            PERSONAL FINANCE
          </div>

          <h1 className="text-3xl font-black tracking-tight text-[#20251F]">
            Overview
          </h1>

          <p className="mt-2 text-sm font-medium text-[#667267]">
            Kelola uangmu, capai tujuan finansialmu.
          </p>
        </div>

        <Link
          to="/transactions"
          className="inline-flex items-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-4 py-3 text-sm font-black text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
        >
          <Plus size={18} />
          Tambah Transaksi
        </Link>
      </section>

      {/* Main Balance Card */}
      <section className="relative overflow-hidden rounded-[28px] border-[3px] border-[#20251F] bg-[#164B2B] p-6 text-white shadow-[6px_7px_0_#20251F] md:p-8">
        {/* Decorative Elements */}
        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border-24 border-white/5" />
        <div className="pointer-events-none absolute -bottom-20 right-36 h-48 w-48 rounded-full bg-[#FF9D35]/10" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Wallet size={20} className="text-[#FFB15D]" />

                <p className="text-sm font-bold text-[#D2E2D3]">
                  Total Saldo
                </p>
              </div>

              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
                {currencyFormatter.format(totalBalance)}
              </h2>

              <p className="mt-2 text-sm font-medium text-[#D2E2D3]">
                Total saldo seluruh rekening
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#20251F] bg-[#FF9D35] p-4 text-[#20251F] shadow-[3px_3px_0_#20251F]">
              <PiggyBank size={34} strokeWidth={2.2} />
            </div>
          </div>

          {/* Monthly Income & Expense */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-[#20251F] bg-white p-4 text-[#20251F] shadow-[3px_3px_0_#20251F]">
              <div className="flex items-center gap-2">
                <TrendingUp size={18} className="text-[#2F8547]" />

                <p className="text-sm font-bold text-[#667267]">
                  Total Pemasukan
                </p>
              </div>

              <h3 className="mt-3 text-2xl font-black text-[#2F8547]">
                {currencyFormatter.format(totalIncome)}
              </h3>

              <p className="mt-1 text-xs font-medium text-[#667267]">
                Bulan ini
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#20251F] bg-white p-4 text-[#20251F] shadow-[3px_3px_0_#20251F]">
              <div className="flex items-center gap-2">
                <TrendingDown size={18} className="text-[#C45B3D]" />

                <p className="text-sm font-bold text-[#667267]">
                  Total Pengeluaran
                </p>
              </div>

              <h3 className="mt-3 text-2xl font-black text-[#C45B3D]">
                {currencyFormatter.format(totalExpense)}
              </h3>

              <p className="mt-1 text-xs font-medium text-[#667267]">
                Bulan ini
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Activity */}
      <section className="rounded-3xl border-2 border-[#20251F] bg-white p-5 shadow-[5px_5px_0_#20251F] md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg border-2 border-[#20251F] bg-[#FFE1B8] p-2">
                <ReceiptText size={20} className="text-[#20251F]" />
              </div>

              <h2 className="text-xl font-black text-[#20251F]">
                Aktivitas Keuangan
              </h2>
            </div>

            <p className="mt-2 text-sm font-medium text-[#667267]">
              Riwayat transaksi pemasukan dan pengeluaranmu.
            </p>
          </div>

          <Link
            to="/transactions"
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-black text-[#164B2B] transition hover:bg-[#EAF1E8]"
          >
            Lihat Semua
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Transaction List */}
        {recentTransactions.length > 0 ? (
          <div className="mt-6 divide-y-2 divide-[#E9EDE6]">
            {recentTransactions.map((transaction) => {
              const account = accounts.find(
                (item) => item.id === transaction.accountId,
              );

              const isIncome = transaction.type === "income";

              return (
                <div
                  key={transaction.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#20251F] ${
                        isIncome ? "bg-[#DCEBDD]" : "bg-[#FFE1B8]"
                      }`}
                    >
                      {isIncome ? (
                        <ArrowDownLeft
                          size={22}
                          className="text-[#2F8547]"
                        />
                      ) : (
                        <ArrowUpRight
                          size={22}
                          className="text-[#C45B3D]"
                        />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-black text-[#20251F]">
                        {transaction.category}
                      </h3>

                      <p className="mt-1 truncate text-xs font-medium text-[#667267]">
                        {account?.name ?? "Tanpa rekening"}
                        {transaction.note ? ` · ${transaction.note}` : ""}
                      </p>

                      <p className="mt-1 text-xs font-medium text-[#8A9589]">
                        {dateFormatter.format(
                          new Date(`${transaction.date}T00:00:00`),
                        )}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`shrink-0 text-sm font-black sm:text-base ${
                      isIncome ? "text-[#2F8547]" : "text-[#C45B3D]"
                    }`}
                  >
                    {isIncome ? "+" : "-"}
                    {currencyFormatter.format(transaction.amount)}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="mt-6 flex min-h-62.5 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#BFC9BB] bg-[#F7F7F0] px-5 text-center">
            <div className="mb-4 rounded-2xl border-2 border-[#20251F] bg-[#FFE1B8] p-4 shadow-[3px_3px_0_#20251F]">
              <ReceiptText
                size={30}
                strokeWidth={2.2}
                className="text-[#164B2B]"
              />
            </div>

            <h3 className="text-lg font-black text-[#20251F]">
              Belum Ada Transaksi
            </h3>

            <p className="mt-2 max-w-sm text-sm font-medium leading-relaxed text-[#667267]">
              Semua aktivitas keuanganmu akan muncul di sini.
              Yuk, mulai catat transaksi pertamamu!
            </p>

            <Link
              to="/transactions"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-4 py-2.5 text-sm font-black text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              <Plus size={17} />
              Catat Transaksi
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
