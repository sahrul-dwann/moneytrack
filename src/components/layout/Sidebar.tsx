
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  PieChart,
  ChartNoAxesCombined,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navigation = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Transactions", path: "/transactions", icon: ArrowLeftRight },
  { name: "Accounts", path: "/accounts", icon: Wallet },
  { name: "Budgets", path: "/budgets", icon: PieChart },
  { name: "Reports", path: "/reports", icon: ChartNoAxesCombined },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r-2 border-[#20251F] bg-[#164B2B] px-5 py-7">
      <div className="mb-12 px-1">
        <h1 className="text-2xl font-black tracking-tight text-white">
          MoneyTrack<span className="text-[#FF9D35]">.</span>
        </h1>

        <p className="mt-1 text-sm font-medium text-[#D2E2D3]">
          Personal Finance Manager
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-[#B7D0B9]">
          Main Menu
        </p>

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl border-2 px-3 py-3 text-sm font-bold transition-all ${
                  isActive
                    ? "border-[#20251F] bg-[#FF9D35] text-[#20251F] shadow-[3px_3px_0_#20251F]"
                    : "border-transparent text-white hover:border-[#D2E2D3] hover:bg-[#245D37]"
                }`
              }
            >
              <Icon size={19} strokeWidth={2.2} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-[#497653] pt-5">
        <p className="text-sm font-bold text-white">MoneyTrack</p>
        <p className="mt-1 text-xs text-[#D2E2D3]">
          Manage your money wisely.
        </p>
      </div>
    </aside>
  );
}
