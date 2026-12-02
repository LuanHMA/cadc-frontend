import { CalendarDays, Truck } from "lucide-react"
import type { DashboardOrder } from "../contracts/dashboard-contracts"
import { customerInitials, formatDashboardDate } from "../utils/dashboard-utils"

export function DeliveriesList({ orders }: { orders: DashboardOrder[] }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-brd-default bg-background-elevated shadow-sm">
      <header className="flex items-center justify-between gap-3 border-b border-brd-subtle px-5 py-4 sm:px-6">
        <h2 className="font-semibold text-content-primary">Entregas do período</h2>
        <span className="text-sm text-content-muted">{orders.length}</span>
      </header>

      {orders.length === 0 ? (
        <div className="flex min-h-44 flex-col items-center justify-center px-5 py-7 text-center">
          <span className="flex size-11 items-center justify-center rounded-full bg-background-base text-content-muted">
            <Truck aria-hidden="true" className="size-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-content-primary">Nenhuma entrega no período</p>
          <p className="mt-1 max-w-52 text-sm text-content-muted">
            As entregas do período aparecerão aqui.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-brd-subtle px-5 sm:px-6">
          {orders.map((order) => (
            <li key={order.id} className="flex items-center gap-3 py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-badge-accent-bg text-sm font-semibold text-badge-accent-content">
                {customerInitials(order.customer_name)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-medium text-content-primary">{order.customer_name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-content-muted">
                  <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
                  {formatDashboardDate(order.delivery_date)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
