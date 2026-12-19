import {
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";

import { formatCurrency } from "../utils/transactionFormatters";

type TransactionOverviewProps = {
  totalIncome: number;
  totalExpense: number;
  netCashFlow: number;
};

export default function TransactionOverview({
  totalIncome,
  totalExpense,
  netCashFlow,
}: TransactionOverviewProps) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {/* Total Pemasukan */}
      <div className="rounded-2xl border-2 border-[#20251F] bg-white p-5 shadow-[4px_4px_0_#20251F]">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#DCEBDD] p-3">
            <ArrowDownLeft
              className="text-[#2F8547]"
              size={22}
            />
          </div>

          <p className="font-semibold text-[#667267]">
            Total Pemasukan
          </p>
        </div>

        <h2 className="mt-5 text-2xl font-black text-[#164B2B]">
          {formatCurrency(totalIncome)}
        </h2>
      </div>

      {/* Total Pengeluaran */}
      <div className="rounded-2xl border-2 border-[#20251F] bg-white p-5 shadow-[4px_4px_0_#20251F]">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#FFE1B8] p-3">
            <ArrowUpRight
              className="text-[#C45B3D]"
              size={22}
            />
          </div>

          <p className="font-semibold text-[#667267]">
            Total Pengeluaran
          </p>
        </div>

        <h2 className="mt-5 text-2xl font-black text-[#164B2B]">
          {formatCurrency(totalExpense)}
        </h2>
      </div>

      {/* Arus Kas Bersih */}
      <div className="rounded-2xl border-2 border-[#20251F] bg-[#164B2B] p-5 shadow-[4px_4px_0_#20251F]">
        <p className="font-semibold text-white/70">
          Arus Kas Bersih
        </p>

        <h2 className="mt-5 text-2xl font-black text-white">
          {formatCurrency(netCashFlow)}
        </h2>
      </div>
    </div>
  );
}