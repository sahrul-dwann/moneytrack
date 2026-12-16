
import { useState, type FormEvent } from "react";
import {
  Wallet,
  PiggyBank,
  TrendingDown,
  CircleAlert,
  Pencil,
  Save,
  X,
  CalendarDays,
} from "lucide-react";
import { useMoneyTrack } from "../../../providers/useMoneyTrack";

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const monthFormatter = new Intl.DateTimeFormat("id-ID", {
  month: "long",
  year: "numeric",
});

export default function BudgetsPage() {
  const { budgets, transactions, setMonthlyBudget } = useMoneyTrack();

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const [amount, setAmount] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const currentBudget = budgets.find(
    (budget) =>
      budget.month === currentMonth &&
      budget.year === currentYear,
  );

  const monthlyExpenses = transactions
    .filter((transaction) => {
      if (transaction.type !== "expense") return false;

      const transactionDate = new Date(
        `${transaction.date}T00:00:00`,
      );

      return (
        transactionDate.getMonth() === currentMonth &&
        transactionDate.getFullYear() === currentYear
      );
    })
    .reduce((total, transaction) => total + transaction.amount, 0);

  const budgetAmount = currentBudget?.amount ?? 0;
  const remainingBudget = budgetAmount - monthlyExpenses;

  const progress =
    budgetAmount > 0
      ? (monthlyExpenses / budgetAmount) * 100
      : 0;

  const isExceeded = budgetAmount > 0 && monthlyExpenses > budgetAmount;

  const monthLabel = monthFormatter.format(currentDate);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      window.alert("Masukkan nominal anggaran yang valid.");
      return;
    }

    setMonthlyBudget(parsedAmount, currentMonth, currentYear);

    setAmount("");
    setIsEditing(false);
  }

  function handleEdit() {
    setAmount(currentBudget ? String(currentBudget.amount) : "");
    setIsEditing(true);
  }

  function handleCancelEdit() {
    setAmount("");
    setIsEditing(false);
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-7">
      {/* Page Heading */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center rounded-full border-2 border-[#20251F] bg-[#FFE1B8] px-3 py-1 text-xs font-black text-[#20251F]">
            FINANCIAL PLANNING
          </div>

          <h1 className="text-3xl font-black tracking-tight text-[#20251F]">
            Anggaran
          </h1>

          <p className="mt-2 text-sm font-medium text-[#667267]">
            Atur batas pengeluaran dan pantau kondisi keuanganmu.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 text-sm font-bold text-[#20251F] shadow-[3px_3px_0_#20251F]">
          <CalendarDays size={18} />
          {monthLabel}
        </div>
      </section>

      {/* Budget Overview */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border-2 border-[#20251F] bg-[#164B2B] p-5 text-white shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-2 text-[#D2E2D3]">
            <PiggyBank size={20} />
            <p className="text-sm font-bold">Anggaran Bulanan</p>
          </div>

          <h2 className="mt-4 text-2xl font-black">
            {currencyFormatter.format(budgetAmount)}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#D2E2D3]">
            Batas pengeluaran bulan ini
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#20251F] bg-white p-5 shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-2 text-[#667267]">
            <TrendingDown size={20} className="text-[#C45B3D]" />
            <p className="text-sm font-bold">Total Pengeluaran</p>
          </div>

          <h2 className="mt-4 text-2xl font-black text-[#C45B3D]">
            {currencyFormatter.format(monthlyExpenses)}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#667267]">
            Pengeluaran bulan ini
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#20251F] bg-[#FFE1B8] p-5 shadow-[4px_4px_0_#20251F]">
          <div className="flex items-center gap-2 text-[#20251F]">
            <Wallet size={20} />
            <p className="text-sm font-bold">
              {isExceeded ? "Anggaran Terlampaui" : "Sisa Anggaran"}
            </p>
          </div>

          <h2
            className={`mt-4 text-2xl font-black ${
              isExceeded ? "text-[#C45B3D]" : "text-[#164B2B]"
            }`}
          >
            {currencyFormatter.format(remainingBudget)}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#667267]">
            {isExceeded
              ? "Jumlah yang melebihi anggaran"
              : "Dana yang masih bisa digunakan"}
          </p>
        </div>
      </section>

      {/* Budget Management */}
      <section className="rounded-3xl border-2 border-[#20251F] bg-white p-5 shadow-[5px_5px_0_#20251F] md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-[#20251F]">
              Pengaturan Anggaran
            </h2>

            <p className="mt-2 text-sm font-medium text-[#667267]">
              Tentukan batas pengeluaran untuk bulan ini.
            </p>
          </div>

          {currentBudget && !isEditing && (
            <button
              type="button"
              onClick={handleEdit}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FFE1B8] px-4 py-2.5 text-sm font-black text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              <Pencil size={16} />
              Ubah Anggaran
            </button>
          )}
        </div>

        {!currentBudget || isEditing ? (
          <form
            onSubmit={handleSubmit}
            className="mt-6 rounded-2xl border-2 border-[#BFC9BB] bg-[#F7F7F0] p-5"
          >
            <label
              htmlFor="budgetAmount"
              className="mb-2 block text-sm font-black text-[#20251F]"
            >
              Nominal Anggaran Bulanan
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center rounded-xl border-2 border-[#20251F] bg-white px-4">
                <span className="font-black text-[#667267]">Rp</span>

                <input
                  id="budgetAmount"
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Contoh: 3000000"
                  className="w-full bg-transparent px-3 py-3 text-sm font-bold text-[#20251F] outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 text-sm font-black text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
              >
                <Save size={17} />
                Simpan Anggaran
              </button>

              {isEditing && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 text-sm font-black text-[#20251F]"
                >
                  <X size={17} />
                  Batal
                </button>
              )}
            </div>

            <p className="mt-3 text-xs font-medium text-[#667267]">
              Anggaran berlaku untuk seluruh pengeluaran pada bulan ini.
            </p>
          </form>
        ) : (
          <div className="mt-6 rounded-2xl border-2 border-[#BFC9BB] bg-[#F7F7F0] p-5">
            <p className="text-sm font-bold text-[#667267]">
              Anggaran yang telah ditetapkan
            </p>

            <h3 className="mt-2 text-3xl font-black text-[#164B2B]">
              {currencyFormatter.format(budgetAmount)}
            </h3>
          </div>
        )}
      </section>

      {/* Budget Progress */}
      <section className="rounded-3xl border-2 border-[#20251F] bg-white p-5 shadow-[5px_5px_0_#20251F] md:p-7">
        <div>
          <h2 className="text-xl font-black text-[#20251F]">
            Penggunaan Anggaran
          </h2>

          <p className="mt-2 text-sm font-medium text-[#667267]">
            Pantau seberapa banyak anggaran yang sudah digunakan.
          </p>
        </div>

        {currentBudget ? (
          <div className="mt-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#667267]">
                {currencyFormatter.format(monthlyExpenses)} digunakan
              </p>

              <p className="text-sm font-black text-[#20251F]">
                {progress.toFixed(1)}%
              </p>
            </div>

            <div className="h-5 overflow-hidden rounded-full border-2 border-[#20251F] bg-[#EAF1E8]">
              <div
                className={`h-full rounded-full transition-all ${
                  isExceeded ? "bg-[#C45B3D]" : "bg-[#2F8547]"
                }`}
                style={{
                  width: `${Math.min(progress, 100)}%`,
                }}
              />
            </div>

            {isExceeded ? (
              <div className="mt-5 flex items-start gap-3 rounded-xl border-2 border-[#C45B3D] bg-[#FFF0EA] p-4">
                <CircleAlert
                  size={22}
                  className="mt-0.5 shrink-0 text-[#C45B3D]"
                />

                <div>
                  <p className="font-black text-[#C45B3D]">
                    Anggaran telah terlampaui!
                  </p>

                  <p className="mt-1 text-sm font-medium text-[#667267]">
                    Pengeluaranmu sudah melebihi anggaran sebesar{" "}
                    <strong>
                      {currencyFormatter.format(
                        monthlyExpenses - budgetAmount,
                      )}
                    </strong>
                    . Tetap pantau pengeluaranmu.
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm font-medium text-[#667267]">
                Kamu sudah menggunakan{" "}
                <strong className="text-[#164B2B]">
                  {progress.toFixed(1)}%
                </strong>{" "}
                dari anggaran bulan ini.
              </p>
            )}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border-2 border-dashed border-[#BFC9BB] bg-[#F7F7F0] px-5 py-10 text-center">
            <PiggyBank
              size={36}
              className="mx-auto text-[#667267]"
            />

            <h3 className="mt-3 font-black text-[#20251F]">
              Anggaran Belum Dibuat
            </h3>

            <p className="mt-2 text-sm font-medium text-[#667267]">
              Tetapkan anggaran bulanan untuk mulai memantau pengeluaranmu.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
