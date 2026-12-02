import { ArrowRight } from "lucide-react"
import { Link } from "react-router"
import type { DashboardOrder } from "../contracts/dashboard-contracts"
import { customerInitials, formatDashboardDate } from "../utils/dashboard-utils"

export function PendingPickups({ orders }: { orders: DashboardOrder[] }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-brd-default bg-background-elevated shadow-sm">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-brd-subtle px-5 py-4 sm:px-6">
        <div>
          <h2 className="font-semibold text-content-primary">Retiradas pendentes</h2>
          <p className="mt-1 text-sm text-content-muted">Itens que ainda precisam ser retirados.</p>
        </div>
        <span className="rounded-full bg-badge-accent-bg px-3 py-1 text-xs font-semibold text-badge-accent-content">
          {orders.length} {orders.length === 1 ? "pendente" : "pendentes"}
        </span>
      </header>

      {orders.length === 0 ? (
        <p className="px-5 py-8 text-sm text-content-muted sm:px-6">
          Nenhuma retirada pendente no momento.
        </p>
      ) : (
        <ul className="divide-y divide-brd-subtle">
          {orders.map((order) => (
            <li
              key={order.id}
              className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-badge-accent-bg text-sm font-semibold text-badge-accent-content">
                  {customerInitials(order.customer_name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-content-primary">{order.customer_name}</p>
                  <p className="mt-0.5 text-xs text-content-muted">
                    Pedido #{order.id.slice(0, 8)}
                  </p>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-2 sm:w-64 sm:shrink-0 sm:gap-4">
                <div>
                  <p className="text-xs text-content-muted">Entrega</p>
                  <p className="mt-1 whitespace-nowrap text-xs font-medium text-content-primary sm:text-sm">
                    {formatDashboardDate(order.delivery_date)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-content-muted">Retirada</p>
                  <p className="mt-1 whitespace-nowrap text-xs font-medium text-content-primary sm:text-sm">
                    {formatDashboardDate(order.pickup_date)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <footer className="border-t border-brd-subtle px-5 py-3.5 sm:px-6">
        <Link
          className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-content-accent hover:underline"
          to="/pedidos"
        >
          Acessar pedidos
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </footer>
    </section>
  )
}
