
import {
  ArrowDownLeft,
  ArrowUpRight,
  ReceiptText,
} from "lucide-react";
import type {
  Account,
  Transaction,
} from "../../../providers/MoneyTrackContext";
import {
  currencyFormatter,
  dateFormatter,
} from "../utils/reportFormatters";

type ReportTransactionListProps = {
  transactions: Transaction[];
  accounts: Account[];
};

export default function ReportTransactionList({
  transactions,
  accounts,
}: ReportTransactionListProps) {
  return (
    <section className="rounded-3xl border-2 border-[#20251F] bg-white p-5 shadow-[5px_5px_0_#20251F] md:p-7">
      <div className="flex items-center gap-3">
        <div className="rounded-lg border-2 border-[#20251F] bg-[#FFE1B8] p-2">
          <ReceiptText size={20} />
        </div>

        <div>
          <h2 className="text-xl font-black text-[#20251F]">
            Rincian Transaksi
          </h2>

          <p className="mt-1 text-xs font-medium text-[#667267]">
            {transactions.length} transaksi pada periode ini.
          </p>
        </div>
      </div>

      {transactions.length > 0 ? (
        <div className="mt-5 divide-y-2 divide-[#E9EDE6]">
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "income";

            const account = accounts.find(
              (item) => item.id === transaction.accountId,
            );

            return (
              <div
                key={transaction.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#20251F] ${
                      isIncome ? "bg-[#DCEBDD]" : "bg-[#FFE1B8]"
                    }`}
                  >
                    {isIncome ? (
                      <ArrowDownLeft
                        size={21}
                        className="text-[#2F8547]"
                      />
                    ) : (
                      <ArrowUpRight
                        size={21}
                        className="text-[#C45B3D]"
                      />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-black text-[#20251F]">
                      {transaction.category}
                    </p>

                    <p className="mt-1 truncate text-xs font-medium text-[#667267]">
                      {account?.name ?? "Tanpa rekening"}
                      {transaction.note ? ` · ${transaction.note}` : ""}
                    </p>

                    <p className="mt-1 text-xs text-[#8A9589]">
                      {dateFormatter.format(
                        new Date(`${transaction.date}T00:00:00`),
                      )}
                    </p>
                  </div>
                </div>

                <p
                  className={`shrink-0 text-sm font-black ${
                    isIncome ? "text-[#2F8547]" : "text-[#C45B3D]"
                  }`}
                >
                  {isIncome ? "+" : "-"}
                  {currencyFormatter.format(transaction.amount)}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border-2 border-dashed border-[#BFC9BB] bg-[#F7F7F0] px-5 py-10 text-center">
          <ReceiptText
            size={34}
            className="mx-auto text-[#667267]"
          />

          <h3 className="mt-3 font-black text-[#20251F]">
            Belum Ada Transaksi
          </h3>

          <p className="mt-2 text-sm text-[#667267]">
            Tidak ada transaksi pada periode dan filter yang dipilih.
          </p>
        </div>
      )}
    </section>
  );
}
