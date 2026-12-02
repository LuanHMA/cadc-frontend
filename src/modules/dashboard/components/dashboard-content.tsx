import { CalendarClock, ClipboardList, Clock3, Truck } from "lucide-react"
import { Button } from "../../../shared/components/ui"
import { useGetDashboard } from "../hooks/use-get-dashboard"
import { DashboardOperations } from "./dashboard-operations"
import { DashboardPeriodFilter } from "./dashboard-period-filter"
import { RevenuePanel } from "./revenue-panel"
import { SummaryCard } from "./summary-card"

export function DashboardContent() {
  const {
    dashboard,
    isError,
    isLoading,
    refetch,
    month,
    setMonth,
    year,
    setYear,
  } = useGetDashboard()

  return (
    <div className="space-y-6">
      <DashboardPeriodFilter
        month={month}
        year={year}
        onMonthChange={setMonth}
        onYearChange={setYear}
      />

      {isLoading ? (
        <p className="py-12 text-center text-base text-content-muted" role="status">
          Carregando o resumo do painel...
        </p>
      ) : isError || !dashboard ? (
        <div
          className="rounded-2xl border border-brd-default bg-background-elevated px-5 py-10 text-center"
          role="alert"
        >
          <p className="text-base text-content-danger">
            Não foi possível carregar o painel. Verifique sua conexão e tente novamente.
          </p>
          <Button className="mt-5" type="button" variant="outline" onClick={() => void refetch()}>
            Tentar novamente
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <section aria-label="Resumo da operação" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <SummaryCard
              label="Entregas"
              value={dashboard.summary.deliveries}
              caption="No período selecionado"
              icon={<Truck aria-hidden="true" className="size-5" />}
            />
            <SummaryCard
              label="Retiradas pendentes"
              value={dashboard.summary.pending_pickups}
              caption="Aguardando retirada"
              icon={<CalendarClock aria-hidden="true" className="size-5" />}
            />
            <SummaryCard
              label="Retiradas atrasadas"
              value={dashboard.summary.overdue_pickups}
              caption="Precisam de atenção"
              valueClass={dashboard.summary.overdue_pickups > 0 ? "text-content-danger" : "text-content-primary"}
              icon={<Clock3 aria-hidden="true" className="size-5" />}
            />
            <SummaryCard
              label="Pedidos ativos"
              value={dashboard.summary.active_orders}
              caption="Em andamento"
              icon={<ClipboardList aria-hidden="true" className="size-5" />}
            />
          </section>

          <RevenuePanel
            revenue={dashboard.summary.revenue}
            month={dashboard.period.month}
            year={dashboard.period.year}
          />

          <DashboardOperations
            deliveries={dashboard.deliveries}
            pickups={dashboard.pending_pickups}
          />
        </div>
      )}
    </div>
  )
}
