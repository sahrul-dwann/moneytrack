
import { Pencil, Trash2, Wallet } from "lucide-react";

import type { Account } from "../../../providers/MoneyTrackContext";

import { currencyFormatter } from "../utils/accountFormatters";
import {
  getAccountIcon,
  getAccountTypeLabel,
} from "../utils/accountHelpers";

type AccountListProps = {
  accounts: Account[];
  onEdit: (account: Account) => void;
  onDelete: (id: number) => void;
  onAdd: () => void;
};

export default function AccountList({
  accounts,
  onEdit,
  onDelete,
  onAdd,
}: AccountListProps) {
  return (
    <div>
      <div className="mb-5">
        <h2 className="text-xl font-black text-[#164B2B]">
          Daftar Rekening
        </h2>

        <p className="mt-1 text-sm text-[#667267]">
          Semua rekening pribadi Anda.
        </p>
      </div>

      {accounts.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-[#A5B2A5] bg-white p-12 text-center">
          <Wallet
            size={44}
            className="mx-auto mb-3 text-[#A5B2A5]"
          />

          <h3 className="font-bold text-[#164B2B]">
            Belum ada rekening
          </h3>

          <p className="mt-1 text-sm text-[#667267]">
            Tambahkan rekening pertama Anda.
          </p>

          <button
            type="button"
            onClick={onAdd}
            className="mt-5 rounded-xl border-2 border-[#20251F] bg-[#FF9D35] px-5 py-3 font-bold shadow-[3px_3px_0_#20251F]"
          >
            Tambah Rekening
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {accounts.map((account) => {
            const Icon = getAccountIcon(account.type);

            return (
              <div
                key={account.id}
                className="rounded-2xl border-2 border-[#20251F] bg-white p-5 shadow-[4px_4px_0_#20251F]"
              >
                <div className="flex items-start justify-between">
                  <div className="rounded-xl bg-[#DCEBDD] p-3 text-[#164B2B]">
                    <Icon size={25} />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(account)}
                      title="Edit rekening"
                      aria-label={`Edit rekening ${account.name}`}
                      className="rounded-lg border border-[#DCEBDD] p-2 text-[#164B2B] transition hover:bg-[#DCEBDD]"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(account.id)}
                      title="Hapus rekening"
                      aria-label={`Hapus rekening ${account.name}`}
                      className="rounded-lg border border-[#FFE1B8] p-2 text-[#C45B3D] transition hover:bg-[#FFE1B8]"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-sm font-semibold text-[#667267]">
                    {getAccountTypeLabel(account.type)}
                  </p>

                  <h3 className="mt-1 text-xl font-black text-[#164B2B]">
                    {account.name}
                  </h3>

                  <p className="mt-1 text-sm text-[#8A968A]">
                    {account.description || "Tidak ada keterangan"}
                  </p>
                </div>

                <div className="mt-6 border-t-2 border-dashed border-[#DCEBDD] pt-4">
                  <p className="text-sm font-semibold text-[#667267]">
                    Saldo Saat Ini
                  </p>

                  <h2 className="mt-1 text-2xl font-black text-[#164B2B]">
                    {currencyFormatter.format(account.balance)}
                  </h2>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
