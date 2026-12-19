
import {
  Banknote,
  Building2,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

import type { AccountType } from "../../../providers/MoneyTrackContext";

export function getAccountIcon(type: AccountType): LucideIcon {
  switch (type) {
    case "bank":
      return Building2;

    case "tunai":
      return Banknote;

    case "dompet_digital":
      return Smartphone;
  }
}

export function getAccountTypeLabel(type: AccountType): string {
  switch (type) {
    case "bank":
      return "Rekening Bank";

    case "tunai":
      return "Tunai";

    case "dompet_digital":
      return "Dompet Digital";
  }
}
