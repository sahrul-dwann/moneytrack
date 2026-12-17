
import {
  Pencil,
  Save,
  X,
} from "lucide-react";
import { currencyFormatter } from "../utils/budgetFormatters";

type BudgetFormProps = {
  budgetAmount: number;
  hasBudget: boolean;
  amount: string;
  isEditing: boolean;
  onAmountChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onEdit: () => void;
  onCancel: () => void;
};

export default function BudgetForm({
  budgetAmount,
  hasBudget,
  amount,
  isEditing,
  onAmountChange,
  onSubmit,
  onEdit,
  onCancel,
}: BudgetFormProps) {
  return (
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

        {hasBudget && !isEditing && (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#20251F] bg-[#FFE1B8] px-4 py-2.5 text-sm font-black text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
          >
            <Pencil size={16} />
            Ubah Anggaran
          </button>
        )}
      </div>

      {!hasBudget || isEditing ? (
        <form
          onSubmit={onSubmit}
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
                onChange={(event) => onAmountChange(event.target.value)}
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
                onClick={onCancel}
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
  );
}
