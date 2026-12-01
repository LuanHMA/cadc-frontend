import { SearchX } from "lucide-react"
import { useDailyLogistic } from "../hooks/use-daily-logistic"
import { DailyLogisticListSelector } from "./daily-logistic-list-selector"
import { LogisticOrderCard } from "./logistic-order-card"

export function OrdersToday() {
    const { activeList, deliveryOrders, pickupOrders, selectList } = useDailyLogistic()

    const isDelivery = activeList === "delivery"
    const { orders, pagination, isLoading, isError } = isDelivery ? deliveryOrders : pickupOrders

    console.log(orders)

    return (
        <section className="space-y-6">
            <div className="grid gap-3 sm:grid-cols-2">
                <DailyLogisticListSelector
                    active={isDelivery}
                    count={deliveryOrders.orders?.length}
                    list="delivery"
                    onSelect={() => selectList("delivery")}
                />
                <DailyLogisticListSelector
                    active={!isDelivery}
                    count={pickupOrders.orders?.length}
                    list="pickup"
                    onSelect={() => selectList("pickup")}
                />
            </div>

            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-lg font-semibold text-content-primary">
                        {isDelivery ? "Entregas de hoje" : "Recolhimentos"}
                    </h2>
                    <p className="text-sm text-content-muted">
                        {isDelivery
                            ? "Organize a carga e confirme cada entrega."
                            : "Confira os pedidos e confirme cada recolhimento."}
                    </p>
                </div>
                {!isLoading && !isError ? (
                    <span className="shrink-0 rounded-full bg-background-base px-3 py-1 text-xs font-medium text-content-muted">
                        {orders?.length} {orders?.length === 1 ? "parada" : "paradas"}
                    </span>
                ) : null}
            </div>

            {isLoading ? (
                <p className="rounded-xl border border-brd-default bg-background-elevated px-4 py-10 text-center text-sm text-content-muted" role="status">
                    Carregando {isDelivery ? "entregas" : "recolhimentos"}...
                </p>
            ) : isError ? (
                <p className="rounded-xl border border-brd-default bg-background-elevated px-4 py-10 text-center text-sm text-content-danger" role="alert">
                    Não foi possível carregar a lista. Clique na opção novamente para tentar outra vez.
                </p>
            ) : orders?.length === 0 ? (
                <div className="flex flex-col items-center gap-2 rounded-xl border border-brd-default bg-background-elevated px-4 py-10 text-center">
                    <SearchX className="size-6 text-content-muted" />
                    <p className="text-sm font-medium text-content-primary">
                        Nenhum {isDelivery ? "pedido para entregar" : "pedido para recolher"}
                    </p>
                    <p className="text-sm text-content-muted">Os pedidos do dia aparecerão aqui.</p>
                </div>
            ) : (
                <ul className="space-y-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {orders?.map((order) => (
                        <LogisticOrderCard key={order.id} order={order} activeList={activeList} />
                    ))}
                </ul>
            )}
        </section>
    )
}
