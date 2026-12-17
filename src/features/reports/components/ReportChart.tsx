
import { ChartNoAxesCombined } from "lucide-react";
import type { ChartItem, ReportPeriod } from "../types/report.types";
import { currencyFormatter } from "../utils/reportFormatters";

type ReportChartProps = {
  period: ReportPeriod;
  chartData: ChartItem[];
  maxChartValue: number;
};

export default function ReportChart({
  period,
  chartData,
  maxChartValue,
}: ReportChartProps) {
  return (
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
  );
}
