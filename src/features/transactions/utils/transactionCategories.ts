import type { TransactionType } from "../../../providers/MoneyTrackContext";

export const transactionCategories: Record<
  TransactionType,
  string[]
> = {
  income: [
    "Gaji",
    "Bisnis",
    "Investasi",
    "Hadiah",
    "Pemasukan Lainnya",
  ],

  expense: [
    "Makanan & Minuman",
    "Transportasi",
    "Belanja",
    "Tagihan",
    "Hiburan",
    "Kesehatan",
    "Pendidikan",
    "Pengeluaran Lainnya",
  ],
};