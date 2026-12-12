
import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react'

function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F5F4EF] p-6 md:p-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-10 flex items-center justify-between">
          <div>
            <p className="mb-2 text-sm text-[#85877F]">
              Personal Finance
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-[#292D29]">
              Overview
            </h1>

            <p className="mt-2 text-sm text-[#85877F]">
              Ringkasan kondisi keuanganmu.
            </p>
          </div>

          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-[#292D29]">
              MoneyTrack
            </p>
            <p className="text-xs text-[#85877F]">
              Personal Finance Manager
            </p>
          </div>
        </header>

        {/* Summary */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* Balance */}
          <div className="rounded-xl border border-[#E7E5DD] bg-[#FCFBF8] p-6">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-[#85877F]">
                Total Saldo
              </p>

              <Wallet size={19} className="text-[#64745B]" />
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-[#292D29]">
              Rp0
            </h2>

            <p className="mt-2 text-xs text-[#85877F]">
              Seluruh rekening aktif
            </p>
          </div>

          {/* Income */}
          <div className="rounded-xl border border-[#E7E5DD] bg-[#FCFBF8] p-6">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-[#85877F]">
                Pemasukan
              </p>

              <ArrowDownLeft size={19} className="text-[#64745B]" />
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-[#64745B]">
              Rp0
            </h2>

            <p className="mt-2 text-xs text-[#85877F]">
              Total pemasukan bulan ini
            </p>
          </div>

          {/* Expense */}
          <div className="rounded-xl border border-[#E7E5DD] bg-[#FCFBF8] p-6">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-[#85877F]">
                Pengeluaran
              </p>

              <ArrowUpRight size={19} className="text-[#A66B55]" />
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-[#A66B55]">
              Rp0
            </h2>

            <p className="mt-2 text-xs text-[#85877F]">
              Total pengeluaran bulan ini
            </p>
          </div>

        </section>

        {/* Empty State */}
        <section className="mt-6 rounded-xl border border-[#E7E5DD] bg-[#FCFBF8] p-8">
          <h2 className="text-lg font-semibold text-[#292D29]">
            Aktivitas Keuangan
          </h2>

          <p className="mt-2 text-sm text-[#85877F]">
            Transaksi keuanganmu akan muncul di sini.
          </p>

          <div className="mt-8 flex min-h-40 items-center justify-center rounded-lg border border-dashed border-[#DCD9CF]">
            <p className="text-sm text-[#99998F]">
              Belum ada transaksi.
            </p>
          </div>
        </section>

      </div>
    </div>
  )
}

export default DashboardPage
