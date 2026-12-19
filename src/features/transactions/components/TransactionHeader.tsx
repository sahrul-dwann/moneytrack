import { Plus } from "lucide-react";

type TransactionHeaderProps = {
  onAdd: () => void;
};

export default function TransactionHeader({
  onAdd,
}: TransactionHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-3xl font-black text-[#164B2B]">
          Transaksi
        </h1>

        <p className="mt-1 text-sm text-[#667267]">
          Kelola dan pantau seluruh transaksi keuangan Anda.
        </p>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 font-bold text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
      >
        <Plus size={20} />
        Tambah Transaksi
      </button>
    </div>
  );
}