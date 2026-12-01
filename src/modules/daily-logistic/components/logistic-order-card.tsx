import { MapPin, MessageCircle, PackageCheck, Phone, Truck } from "lucide-react"
import { phoneDigits } from "../../../shared/utils/formatations"
import type { Order } from "../../orders/contracts/orders-contracts"
import { formatOrderDate, formatOrderItems } from "../../orders/components/order-list/order-display"
import type { DailyLogisticList } from "../hooks/use-get-orders-today"
import { ConfirmLogisticOrderPopup } from "./confirm-logistic-order-popup"

type LogisticOrderCardProps = {
    order: Order
    activeList: DailyLogisticList
}

export function LogisticOrderCard({ order, activeList }: LogisticOrderCardProps) {
    const isDelivery = activeList === "delivery"

    const phone = phoneDigits(order.customer.phone)
    const address = [
        `${order.customer.street}, ${order.customer.house_number}`,
        order.customer.district,
        order.customer.complement,
    ].filter(Boolean).join(", ")
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    const whatsappUrl = `https://wa.me/55${phone}`

    const activityLabel = isDelivery ? "Entrega" : "Recolhimento"
    const actionLabel = isDelivery ? "entregue" : "recolhido"
    const pendingLabel = isDelivery ? "Pendente de entrega" : "Pendente de recolhimento"
    const colorClass = isDelivery
        ? "bg-badge-info-bg text-badge-info-content"
        : "bg-badge-warning-bg text-badge-warning-content"

    return (
        <li className="rounded-xl border border-brd-default bg-background-elevated p-4 shadow-sm">
            <div className="flex items-start gap-3">
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${colorClass}`}>
                    {isDelivery ? <Truck className="size-5" /> : <PackageCheck className="size-5" />}
                </span>
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                            <h3 className="font-semibold text-content-primary">{order.customer.name}</h3>
                            <p className="text-sm text-content-muted">
                                Pedido #{order.id.slice(0, 8).toUpperCase()} · {activityLabel} {formatOrderDate(isDelivery ? order.delivery_date : order.pickup_date)}
                            </p>
                        </div>
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${colorClass}`}>
                            {pendingLabel}
                        </span>
                    </div>
                </div>
            </div>

            <div className="mt-3 flex justify-between flex-wrap gap-3 rounded-xl bg-background-base px-3 py-3">
                <div className="flex min-w-0 items-start gap-2">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-content-accent" />
                    <p className="font-medium text-sm text-content-primary">
                        {address}
                    </p>
                </div>
                <div className="rounded-md bg-background-elevated border border-brd-default px-3 py-1 text-xs text-content-primary">
                    {formatOrderItems(order.items)}
                </div>
            </div>

            <div className="mt-3 rounded-xl border border-brd-default bg-background-elevated px-3 py-3">
                <div className="flex items-start gap-2">
                    <MessageCircle className="mt-0.5 size-4 shrink-0 text-content-accent" />
                    <div className="min-w-0">
                        <p className="text-xs font-medium text-content-muted">Observação</p>
                        <p className="mt-0.5 text-sm text-content-primary">
                            {order.observations?.trim() || "Sem observações"}
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    <a className="inline-flex h-10 items-center gap-2 rounded-xl border border-btn-outline-border bg-btn-outline-bg px-3 text-sm font-medium text-btn-outline-content hover:bg-btn-outline-hover-bg" href={`tel:+55${phone}`}>
                        <Phone className="size-4" />
                        Ligar
                    </a>
                    <a className="inline-flex h-10 items-center gap-2 rounded-xl border border-btn-outline-border bg-btn-outline-bg px-3 text-sm font-medium text-btn-outline-content hover:bg-btn-outline-hover-bg" href={whatsappUrl} target="_blank" rel="noreferrer">
                        <MessageCircle className="size-4" />
                        WhatsApp
                    </a>
                    <a className="inline-flex h-10 items-center gap-2 rounded-xl border border-btn-outline-border bg-btn-outline-bg px-3 text-sm font-medium text-btn-outline-content hover:bg-btn-outline-hover-bg" href={mapsUrl} target="_blank" rel="noreferrer">
                        <MapPin className="size-4" />
                        Mapa
                    </a>
                </div>
                <ConfirmLogisticOrderPopup order={order} activeList={activeList} actionLabel={actionLabel} />
            </div>
        </li>
    )
}
