
import {
  CircleAlert,
  PiggyBank,
} from "lucide-react";
import { currencyFormatter } from "../utils/budgetFormatters";

type BudgetProgressProps = {
  hasBudget: boolean;
  monthlyExpenses: number;
  budgetAmount: number;
  progress: number;
  isExceeded: boolean;
};

export default function BudgetProgress({
  hasBudget,
  monthlyExpenses,
  budgetAmount,
  progress,
  isExceeded,
}: BudgetProgressProps) {
  return (
    <section className="rounded-3xl border-2 border-[#20251F] bg-white p-5 shadow-[5px_5px_0_#20251F] md:p-7">
      <div>
        <h2 className="text-xl font-black text-[#20251F]">
          Penggunaan Anggaran
        </h2>

        <p className="mt-2 text-sm font-medium text-[#667267]">
          Pantau seberapa banyak anggaran yang sudah digunakan.
        </p>
      </div>

      {hasBudget ? (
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
                    {currencyFormatter.format(monthlyExpenses - budgetAmount)}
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
          <PiggyBank size={36} className="mx-auto text-[#667267]" />

          <h3 className="mt-3 font-black text-[#20251F]">
            Anggaran Belum Dibuat
          </h3>

          <p className="mt-2 text-sm font-medium text-[#667267]">
            Tetapkan anggaran bulanan untuk mulai memantau pengeluaranmu.
          </p>
        </div>
      )}
    </section>
  );
}
