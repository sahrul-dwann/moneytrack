
import { Wallet, CreditCard } from "lucide-react";

import { currencyFormatter } from "../utils/accountFormatters";

type AccountOverviewProps = {
  totalBalance: number;
  accountCount: number;
};

export default function AccountOverview({
  totalBalance,
  accountCount,
}: AccountOverviewProps) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {/* Total Saldo */}
      <div className="rounded-2xl border-2 border-[#20251F] bg-[#164B2B] p-6 shadow-[4px_4px_0_#20251F]">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/15 p-3">
            <Wallet size={24} className="text-white" />
          </div>

          <p className="font-semibold text-white/70">
            Total Saldo Seluruh Rekening
          </p>
        </div>

        <h2 className="mt-5 text-3xl font-black text-white">
          {currencyFormatter.format(totalBalance)}
        </h2>

        <p className="mt-2 text-sm text-white/60">
          Akumulasi saldo dari semua rekening.
        </p>
      </div>

      {/* Jumlah Rekening */}
      <div className="rounded-2xl border-2 border-[#20251F] bg-white p-6 shadow-[4px_4px_0_#20251F]">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#FFE1B8] p-3">
            <CreditCard size={24} className="text-[#C45B3D]" />
          </div>

          <p className="font-semibold text-[#667267]">
            Jumlah Rekening
          </p>
        </div>

        <h2 className="mt-5 text-3xl font-black text-[#164B2B]">
          {accountCount} Rekening
        </h2>

        <p className="mt-2 text-sm text-[#667267]">
          Total rekening yang Anda miliki.
        </p>
      </div>
    </div>
  );
}
