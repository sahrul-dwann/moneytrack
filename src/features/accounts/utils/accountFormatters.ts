import type { AccountType } from "../../../providers/MoneyTrackContext";

// Format mata uang Rupiah
export const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

// Format angka tanpa simbol mata uang
export const numberFormatter = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

// Format tipe rekening untuk tampilan UI
export function formatAccountType(type: AccountType): string {
  const accountTypeLabels: Record<AccountType, string> = {
    bank: "Rekening Bank",
    tunai: "Tunai",
    dompet_digital: "Dompet Digital",
  };

  return accountTypeLabels[type];
}

// Format saldo rekening
export function formatAccountBalance(balance: number): string {
  return currencyFormatter.format(balance);
}

// Format jumlah rekening
export function formatAccountCount(count: number): string {
  return `${numberFormatter.format(count)} Rekening`;
}