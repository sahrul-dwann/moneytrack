
import {
  Wallet,
  PiggyBank,
  TrendingDown,
} from "lucide-react";
import { currencyFormatter } from "../utils/budgetFormatters";

type BudgetOverviewProps = {
  budgetAmount: number;
  monthlyExpenses: number;
  remainingBudget: number;
  isExceeded: boolean;
};

export default function BudgetOverview({
  budgetAmount,
  monthlyExpenses,
  remainingBudget,
  isExceeded,
}: BudgetOverviewProps) {
  return (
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
  );
}
