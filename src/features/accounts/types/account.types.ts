import type {
  Account,
  AccountType,
} from "../../../providers/MoneyTrackContext";

export type AccountFormValues = {
  name: string;
  type: AccountType;
  balance: number;
  description: string;
};

export type AccountModalMode = "add" | "edit";

export type AccountData = {
  totalBalance: number;
  accountCount: number;
};

export type { Account };