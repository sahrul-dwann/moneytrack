
import { X } from "lucide-react";
import type { FormEvent } from "react";

import type {
  Account,
  AccountType,
} from "../../../providers/MoneyTrackContext";

type AccountModalProps = {
  isOpen: boolean;
  editingAccount: Account | null;
  name: string;
  type: AccountType;
  balance: string;
  description: string;
  hasTransactions: boolean;
  onNameChange: (value: string) => void;
  onTypeChange: (value: AccountType) => void;
  onBalanceChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
};

export default function AccountModal({
  isOpen,
  editingAccount,
  name,
  type,
  balance,
  description,
  hasTransactions,
  onNameChange,
  onTypeChange,
  onBalanceChange,
  onDescriptionChange,
  onSubmit,
  onClose,
}: AccountModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#20251F]/60 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-[#20251F] bg-[#F5F3E9] shadow-[6px_6px_0_#20251F]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="flex items-center justify-between border-b-2 border-[#20251F] bg-white p-5">
          <div>
            <h2 className="text-xl font-black text-[#164B2B]">
              {editingAccount ? "Edit Rekening" : "Tambah Rekening"}
            </h2>

            <p className="mt-1 text-sm text-[#667267]">
              Lengkapi informasi rekening Anda.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="rounded-lg p-2 text-[#667267] transition hover:bg-[#EAF1E8]"
          >
            <X size={22} />
          </button>
        </div>

        {/* Formulir */}
        <form onSubmit={onSubmit} className="space-y-5 p-5">
          <div>
            <label
              htmlFor="accountName"
              className="mb-2 block text-sm font-bold text-[#20251F]"
            >
              Nama Rekening
            </label>

            <input
              id="accountName"
              type="text"
              required
              maxLength={50}
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
              placeholder="Contoh: BCA, Dompet Tunai"
              className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
            />
          </div>

          <div>
            <label
              htmlFor="accountType"
              className="mb-2 block text-sm font-bold text-[#20251F]"
            >
              Jenis Rekening
            </label>

            <select
              id="accountType"
              value={type}
              onChange={(event) =>
                onTypeChange(event.target.value as AccountType)
              }
              className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
            >
              <option value="bank">Rekening Bank</option>
              <option value="tunai">Tunai</option>
              <option value="dompet_digital">Dompet Digital</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="accountBalance"
              className="mb-2 block text-sm font-bold text-[#20251F]"
            >
              Saldo Awal (Rp)
            </label>

            <input
              id="accountBalance"
              type="number"
              min="0"
              step="1"
              required
              disabled={hasTransactions}
              value={balance}
              onChange={(event) => onBalanceChange(event.target.value)}
              placeholder="Masukkan saldo awal"
              className="w-full rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547] disabled:cursor-not-allowed disabled:bg-[#E5EAE3]"
            />

            {hasTransactions && (
              <p className="mt-2 text-xs text-[#C45B3D]">
                Saldo tidak dapat diubah karena rekening sudah memiliki
                riwayat transaksi.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="accountDescription"
              className="mb-2 block text-sm font-bold text-[#20251F]"
            >
              Keterangan
              <span className="font-normal text-[#667267]">
                {" "}(Opsional)
              </span>
            </label>

            <textarea
              id="accountDescription"
              rows={3}
              maxLength={200}
              value={description}
              onChange={(event) =>
                onDescriptionChange(event.target.value)
              }
              placeholder="Tambahkan keterangan rekening..."
              className="w-full resize-none rounded-xl border-2 border-[#20251F] bg-white px-4 py-3 outline-none focus:border-[#2F8547]"
            />
          </div>

          {/* Tombol Aksi */}
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border-2 border-[#20251F] bg-white px-5 py-3 font-bold text-[#20251F] transition hover:bg-[#EAF1E8]"
            >
              Batal
            </button>

            <button
              type="submit"
              className="rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 font-bold text-[#20251F] shadow-[3px_3px_0_#20251F] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              {editingAccount ? "Simpan Perubahan" : "Simpan Rekening"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
