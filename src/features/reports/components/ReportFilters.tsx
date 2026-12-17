
import type { Account } from "../../../providers/MoneyTrackContext";
import type { ReportPeriod } from "../types/report.types";

type ReportFiltersProps = {
  period: ReportPeriod;
  selectedDate: string;
  selectedMonth: string;
  selectedYear: string;
  selectedAccountId: string;
  selectedCategory: string;
  accounts: Account[];
  availableCategories: string[];
  onPeriodChange: (value: ReportPeriod) => void;
  onDateChange: (value: string) => void;
  onMonthChange: (value: string) => void;
  onYearChange: (value: string) => void;
  onAccountChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
};

const periodOptions: { value: ReportPeriod; label: string }[] = [
  { value: "daily", label: "Harian" },
  { value: "monthly", label: "Bulanan" },
  { value: "yearly", label: "Tahunan" },
];

const inputClassName =
  "w-full rounded-xl border-2 border-[#20251F] bg-[#F7F7F0] px-4 py-3 text-sm font-bold text-[#20251F] outline-none focus:bg-white";

const labelClassName =
  "mb-2 block text-xs font-bold text-[#667267]";

export default function ReportFilters({
  period,
  selectedDate,
  selectedMonth,
  selectedYear,
  selectedAccountId,
  selectedCategory,
  accounts,
  availableCategories,
  onPeriodChange,
  onDateChange,
  onMonthChange,
  onYearChange,
  onAccountChange,
  onCategoryChange,
}: ReportFiltersProps) {
  return (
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
          {periodOptions.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onPeriodChange(item.value)}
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

      <div className="mt-5 max-w-xs">
        {period === "daily" && (
          <div>
            <label htmlFor="reportDate" className={labelClassName}>
              Pilih Tanggal
            </label>

            <input
              id="reportDate"
              type="date"
              value={selectedDate}
              onChange={(event) => onDateChange(event.target.value)}
              className={inputClassName}
            />
          </div>
        )}

        {period === "monthly" && (
          <div>
            <label htmlFor="reportMonth" className={labelClassName}>
              Pilih Bulan
            </label>

            <input
              id="reportMonth"
              type="month"
              value={selectedMonth}
              onChange={(event) => onMonthChange(event.target.value)}
              className={inputClassName}
            />
          </div>
        )}

        {period === "yearly" && (
          <div>
            <label htmlFor="reportYear" className={labelClassName}>
              Pilih Tahun
            </label>

            <input
              id="reportYear"
              type="number"
              min="2000"
              max="2100"
              value={selectedYear}
              onChange={(event) => onYearChange(event.target.value)}
              className={inputClassName}
            />
          </div>
        )}
      </div>

      <div className="mt-5 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reportAccount" className={labelClassName}>
            Filter Rekening
          </label>

          <select
            id="reportAccount"
            value={selectedAccountId}
            onChange={(event) => onAccountChange(event.target.value)}
            className={inputClassName}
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

        <div>
          <label htmlFor="reportCategory" className={labelClassName}>
            Filter Kategori
          </label>

          <select
            id="reportCategory"
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
            className={inputClassName}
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
  );
}
