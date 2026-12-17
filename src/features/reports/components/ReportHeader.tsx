
import { CalendarDays, Download } from "lucide-react";

type ReportHeaderProps = {
  reportTitle: string;
  onExport: () => void;
};

export default function ReportHeader({
  reportTitle,
  onExport,
}: ReportHeaderProps) {
  return (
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

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 text-sm font-bold text-[#20251F] shadow-[3px_3px_0_#20251F]">
          <CalendarDays size={18} />
          {reportTitle}
        </div>

        <button
          type="button"
          onClick={onExport}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-4 py-3 text-sm font-black text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
        >
          <Download size={18} />
          Ekspor Excel
        </button>
      </div>
    </section>
  );
}
