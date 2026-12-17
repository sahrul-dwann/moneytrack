
import { TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { currencyFormatter } from "../utils/reportFormatters";

type ReportSummaryCardsProps = {
  totalIncome: number;
  totalExpense: number;
  netCashFlow: number;
};

export default function ReportSummaryCards({
  totalIncome,
  totalExpense,
  netCashFlow,
}: ReportSummaryCardsProps) {
  return (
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
  );
}
