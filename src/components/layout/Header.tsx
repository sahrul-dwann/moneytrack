
import { Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-[76px] shrink-0 items-center justify-between border-b-2 border-[#20251F] bg-white px-6 lg:px-8">
      <div>
        <p className="text-sm font-medium text-[#667267]">
          Welcome back,
        </p>

        <h2 className="text-lg font-black text-[#20251F]">
          Your Financial Overview
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-xl border-2 border-[#20251F] p-2.5 text-[#20251F] transition hover:bg-[#FFF0DF]"
        >
          <Bell size={19} strokeWidth={2.2} />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#20251F] bg-[#FF9D35] text-sm font-black text-[#20251F]">
          ES
        </div>
      </div>
    </header>
  );
}
