import { CreditCard } from "lucide-react"
import { currency, formatDashboardPeriod } from "../utils/dashboard-utils"

export function RevenuePanel({
  revenue,
  month,
  year,
}: {
  revenue: number
  month: number
  year: number
}) {
  const periodLabel = formatDashboardPeriod(month, year)

  return (
    <section
      aria-labelledby="dashboard-revenue-title"
      className="rounded-2xl border border-brd-default bg-background-elevated p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-badge-accent-bg text-content-accent">
          <CreditCard aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 id="dashboard-revenue-title" className="font-semibold text-content-primary">
            Faturamento
          </h2>
          <p className="text-sm text-content-muted">Acompanhe suas vendas em {periodLabel}.</p>
        </div>
      </div>

      <div className="mt-6 border-t border-brd-subtle pt-5">
        <p className="text-sm text-content-muted">Faturamento no período</p>
        <p className="mt-1 text-2xl font-semibold text-content-primary">
          {currency.format(revenue)}
        </p>
      </div>
    </section>
  )
}
