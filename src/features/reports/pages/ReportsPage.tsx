
import { useState } from "react";
import {
  ChartNoAxesCombined,
  TrendingUp,
  TrendingDown,
  Wallet,
  CalendarDays,
  ArrowDownLeft,
  ArrowUpRight,
  ReceiptText,
} from "lucide-react";
import { useMoneyTrack } from "../../../providers/useMoneyTrack";

type ReportPeriod = "daily" | "monthly" | "yearly";

type ChartItem = {
  label: string;
  income: number;
  expense: number;
};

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

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

function getLocalDateString() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getLocalMonthString() {
  return getLocalDateString().slice(0, 7);
}

export default function ReportsPage() {
  const { transactions, accounts } = useMoneyTrack();

  // State periode laporan
  const [period, setPeriod] = useState<ReportPeriod>("monthly");
  const [selectedDate, setSelectedDate] = useState(getLocalDateString());
  const [selectedMonth, setSelectedMonth] = useState(
    getLocalMonthString(),
  );
  const [selectedYear, setSelectedYear] = useState(
    String(new Date().getFullYear()),
  );

  // State filter rekening dan kategori
  const [selectedAccountId, setSelectedAccountId] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Mengambil kategori unik dari transaksi
  const availableCategories = Array.from(
    new Set(transactions.map((transaction) => transaction.category)),
  ).sort((a, b) => a.localeCompare(b, "id"));

  // Filter transaksi berdasarkan periode, rekening, dan kategori
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesPeriod =
      period === "daily"
        ? transaction.date === selectedDate
        : period === "monthly"
          ? transaction.date.startsWith(selectedMonth)
          : transaction.date.startsWith(`${selectedYear}-`);

    const matchesAccount =
      selectedAccountId === "all"
        ? true
        : selectedAccountId === "none"
          ? transaction.accountId === null
          : String(transaction.accountId) === selectedAccountId;

    const matchesCategory =
      selectedCategory === "all" ||
      transaction.category === selectedCategory;

    return matchesPeriod && matchesAccount && matchesCategory;
  });

  // Ringkasan pemasukan
  const totalIncome = filteredTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Ringkasan pengeluaran
  const totalExpense = filteredTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Arus kas bersih
  const netCashFlow = totalIncome - totalExpense;

  // Membuat data grafik berdasarkan periode
  function createChartData(): ChartItem[] {
    if (period === "daily") {
      return [
        {
          label: "Pemasukan",
          income: totalIncome,
          expense: 0,
        },
        {
          label: "Pengeluaran",
          income: 0,
          expense: totalExpense,
        },
      ];
    }

    if (period === "monthly") {
      const [year, month] = selectedMonth.split("-").map(Number);
      const totalDays = new Date(year, month, 0).getDate();

      return Array.from({ length: totalDays }, (_, index) => {
        const day = String(index + 1).padStart(2, "0");
        const dateKey = `${selectedMonth}-${day}`;

        const dayTransactions = filteredTransactions.filter(
          (transaction) => transaction.date === dateKey,
        );

        return {
          label: String(index + 1),
          income: dayTransactions
            .filter((transaction) => transaction.type === "income")
            .reduce((total, transaction) => total + transaction.amount, 0),
          expense: dayTransactions
            .filter((transaction) => transaction.type === "expense")
            .reduce((total, transaction) => total + transaction.amount, 0),
        };
      });
    }

    return monthNames.map((monthName, index) => {
      const monthNumber = String(index + 1).padStart(2, "0");
      const monthKey = `${selectedYear}-${monthNumber}`;

      const monthTransactions = filteredTransactions.filter(
        (transaction) => transaction.date.startsWith(monthKey),
      );

      return {
        label: monthName,
        income: monthTransactions
          .filter((transaction) => transaction.type === "income")
          .reduce((total, transaction) => total + transaction.amount, 0),
        expense: monthTransactions
          .filter((transaction) => transaction.type === "expense")
          .reduce((total, transaction) => total + transaction.amount, 0),
      };
    });
  }

  const chartData = createChartData();

  const maxChartValue = Math.max(
    ...chartData.flatMap((item) => [item.income, item.expense]),
    1,
  );

  const reportTitle =
    period === "daily"
      ? "Laporan Harian"
      : period === "monthly"
        ? "Laporan Bulanan"
        : "Laporan Tahunan";

  // Mengurutkan transaksi terbaru terlebih dahulu
  const sortedTransactions = [...filteredTransactions].sort((a, b) =>
    b.date.localeCompare(a.date),
  );

  return (
    <div className="mx-auto max-w-[1600px] space-y-7">
      {/* Page Heading */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center rounded-full border-2 border-[#20251F] bg-[#FFE1B8] px-3 py-1 text-xs font-black text-[#20251F]">
            FINANCIAL ANALYTICS
          </div>

          <h1 className="text-3xl font-black tracking-tight text-[#20251F]">
            Laporan Keuangan
          </h1>

          <p className="mt-2 text-sm font-medium text-[#667267]">
            Pantau pemasukan dan pengeluaran keuanganmu.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 text-sm font-bold text-[#20251F] shadow-[3px_3px_0_#20251F]">
          <CalendarDays size={18} />
          {reportTitle}
        </div>
      </section>

      {/* Period Filter */}
      <section className="rounded-2xl border-2 border-[#20251F] bg-white p-5 shadow-[4px_4px_0_#20251F]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-black text-[#20251F]">
              Periode Laporan
            </h2>

            <p className="mt-1 text-xs font-medium text-[#667267]">
              Pilih periode untuk melihat ringkasan keuangan.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { value: "daily", label: "Harian" },
              { value: "monthly", label: "Bulanan" },
              { value: "yearly", label: "Tahunan" },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setPeriod(item.value as ReportPeriod)}
                className={`rounded-lg border-2 border-[#20251F] px-4 py-2 text-sm font-black transition ${
                  period === item.value
                    ? "bg-[#FF9D35] text-[#20251F] shadow-[2px_2px_0_#20251F]"
                    : "bg-white text-[#667267] hover:bg-[#EAF1E8]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date Filter */}
        <div className="mt-5 max-w-xs">
          {period === "daily" && (
            <>
              <label
                htmlFor="reportDate"
                className="mb-2 block text-xs font-bold text-[#667267]"
              >
                Pilih Tanggal
              </label>

              <input
                id="reportDate"
                type="date"
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
                className="w-full rounded-xl border-2 border-[#20251F] bg-[#F7F7F0] px-4 py-3 text-sm font-bold text-[#20251F] outline-none focus:bg-white"
              />
            </>
          )}

          {period === "monthly" && (
            <>
              <label
                htmlFor="reportMonth"
                className="mb-2 block text-xs font-bold text-[#667267]"
              >
                Pilih Bulan
              </label>

              <input
                id="reportMonth"
                type="month"
                value={selectedMonth}
                onChange={(event) => setSelectedMonth(event.target.value)}
                className="w-full rounded-xl border-2 border-[#20251F] bg-[#F7F7F0] px-4 py-3 text-sm font-bold text-[#20251F] outline-none focus:bg-white"
              />
            </>
          )}

          {period === "yearly" && (
            <>
              <label
                htmlFor="reportYear"
                className="mb-2 block text-xs font-bold text-[#667267]"
              >
                Pilih Tahun
              </label>

              <input
                id="reportYear"
                type="number"
                min="2000"
                max="2100"
                value={selectedYear}
                onChange={(event) => setSelectedYear(event.target.value)}
                className="w-full rounded-xl border-2 border-[#20251F] bg-[#F7F7F0] px-4 py-3 text-sm font-bold text-[#20251F] outline-none focus:bg-white"
              />
            </>
          )}
        </div>

        {/* Account & Category Filters */}
        <div className="mt-5 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Account Filter */}
          <div>
            <label
              htmlFor="reportAccount"
              className="mb-2 block text-xs font-bold text-[#667267]"
            >
              Filter Rekening
            </label>

            <select
              id="reportAccount"
              value={selectedAccountId}
              onChange={(event) =>
                setSelectedAccountId(event.target.value)
              }
              className="w-full rounded-xl border-2 border-[#20251F] bg-[#F7F7F0] px-4 py-3 text-sm font-bold text-[#20251F] outline-none focus:bg-white"
            >
              <option value="all">Semua Rekening</option>
              <option value="none">Tanpa Rekening</option>

              {accounts.map((account) => (
                <option key={account.id} value={String(account.id)}>
                  {account.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label
              htmlFor="reportCategory"
              className="mb-2 block text-xs font-bold text-[#667267]"
            >
              Filter Kategori
            </label>

            <select
              id="reportCategory"
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value)
              }
              className="w-full rounded-xl border-2 border-[#20251F] bg-[#F7F7F0] px-4 py-3 text-sm font-bold text-[#20251F] outline-none focus:bg-white"
            >
              <option value="all">Semua Kategori</option>

              {availableCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border-2 border-[#20251F] bg-[#DCEBDD] p-5 shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-2 text-[#164B2B]">
            <TrendingUp size={20} />
            <p className="text-sm font-bold">Total Pemasukan</p>
          </div>

          <h2 className="mt-4 text-2xl font-black text-[#164B2B]">
            {currencyFormatter.format(totalIncome)}
          </h2>
        </div>

        <div className="rounded-2xl border-2 border-[#20251F] bg-[#FFE1B8] p-5 shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-2 text-[#C45B3D]">
            <TrendingDown size={20} />
            <p className="text-sm font-bold">Total Pengeluaran</p>
          </div>

          <h2 className="mt-4 text-2xl font-black text-[#C45B3D]">
            {currencyFormatter.format(totalExpense)}
          </h2>
        </div>

        <div className="rounded-2xl border-2 border-[#20251F] bg-[#164B2B] p-5 text-white shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-2 text-[#D2E2D3]">
            <Wallet size={20} />
            <p className="text-sm font-bold">Arus Kas Bersih</p>
          </div>

          <h2
            className={`mt-4 text-2xl font-black ${
              netCashFlow < 0 ? "text-[#FFB15D]" : "text-white"
            }`}
          >
            {currencyFormatter.format(netCashFlow)}
          </h2>
        </div>
      </section>

      {/* Chart */}
      <section className="rounded-3xl border-2 border-[#20251F] bg-white p-5 shadow-[5px_5px_0_#20251F] md:p-7">
        <div className="flex items-center gap-3">
          <div className="rounded-lg border-2 border-[#20251F] bg-[#FFE1B8] p-2">
            <ChartNoAxesCombined size={20} />
          </div>

          <div>
            <h2 className="text-xl font-black text-[#20251F]">
              Grafik Keuangan
            </h2>

            <p className="mt-1 text-xs font-medium text-[#667267]">
              Perbandingan pemasukan dan pengeluaran.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-4 text-xs font-bold text-[#667267]">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-[#2F8547]" />
            Pemasukan
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-[#C45B3D]" />
            Pengeluaran
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <div
            className={`flex h-64 min-w-full items-end gap-2 border-b-2 border-[#20251F] pb-2 ${
              period === "monthly" ? "min-w-175" : ""
            }`}
          >
            {chartData.map((item, index) => {
              const incomeHeight = (item.income / maxChartValue) * 100;
              const expenseHeight = (item.expense / maxChartValue) * 100;

              return (
                <div
                  key={`${item.label}-${index}`}
                  className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="flex h-48 w-full items-end justify-center gap-1">
                    <div
                      title={`Pemasukan: ${currencyFormatter.format(item.income)}`}
                      className="w-1/2 max-w-5 rounded-t-md bg-[#2F8547] transition-all"
                      style={{
                        height: `${incomeHeight}%`,
                        minHeight: item.income > 0 ? "3px" : "0px",
                      }}
                    />

                    <div
                      title={`Pengeluaran: ${currencyFormatter.format(item.expense)}`}
                      className="w-1/2 max-w-5 rounded-t-md bg-[#C45B3D] transition-all"
                      style={{
                        height: `${expenseHeight}%`,
                        minHeight: item.expense > 0 ? "3px" : "0px",
                      }}
                    />
                  </div>

                  <span className="text-[10px] font-bold text-[#667267]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-3 text-xs text-[#8A9589]">
          {period === "daily"
            ? "Ringkasan pemasukan dan pengeluaran pada tanggal terpilih."
            : period === "monthly"
              ? "Grafik ditampilkan berdasarkan tanggal dalam bulan terpilih."
              : "Grafik ditampilkan berdasarkan bulan dalam tahun terpilih."}
        </p>
      </section>

      {/* Transaction History */}
      <section className="rounded-3xl border-2 border-[#20251F] bg-white p-5 shadow-[5px_5px_0_#20251F] md:p-7">
        <div className="flex items-center gap-3">
          <div className="rounded-lg border-2 border-[#20251F] bg-[#FFE1B8] p-2">
            <ReceiptText size={20} />
          </div>

          <div>
            <h2 className="text-xl font-black text-[#20251F]">
              Rincian Transaksi
            </h2>

            <p className="mt-1 text-xs font-medium text-[#667267]">
              {filteredTransactions.length} transaksi pada periode ini.
            </p>
          </div>
        </div>

        {sortedTransactions.length > 0 ? (
          <div className="mt-5 divide-y-2 divide-[#E9EDE6]">
            {sortedTransactions.map((transaction) => {
              const isIncome = transaction.type === "income";

              const account = accounts.find(
                (item) => item.id === transaction.accountId,
              );

              return (
                <div
                  key={transaction.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#20251F] ${
                        isIncome ? "bg-[#DCEBDD]" : "bg-[#FFE1B8]"
                      }`}
                    >
                      {isIncome ? (
                        <ArrowDownLeft
                          size={21}
                          className="text-[#2F8547]"
                        />
                      ) : (
                        <ArrowUpRight
                          size={21}
                          className="text-[#C45B3D]"
                        />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-black text-[#20251F]">
                        {transaction.category}
                      </p>

                      <p className="mt-1 truncate text-xs font-medium text-[#667267]">
                        {account?.name ?? "Tanpa rekening"}
                        {transaction.note ? ` · ${transaction.note}` : ""}
                      </p>

                      <p className="mt-1 text-xs text-[#8A9589]">
                        {dateFormatter.format(
                          new Date(`${transaction.date}T00:00:00`),
                        )}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`shrink-0 text-sm font-black ${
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
          <div className="mt-5 rounded-2xl border-2 border-dashed border-[#BFC9BB] bg-[#F7F7F0] px-5 py-10 text-center">
            <ReceiptText
              size={34}
              className="mx-auto text-[#667267]"
            />

            <h3 className="mt-3 font-black text-[#20251F]">
              Belum Ada Transaksi
            </h3>

            <p className="mt-2 text-sm text-[#667267]">
              Tidak ada transaksi pada periode dan filter yang dipilih.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
