import type { OrderStatus } from "../../contracts/orders-contracts"

export const orderStatusLabels: Record<OrderStatus, string> = {
    PENDING_DELIVERY: "Aguardando entrega",
    PENDING_PICKUP: "Aguardando recolhimento",
    DELIVERED: "Entregue",
    CANCELLED: "Cancelado",
    COMPLETED: "Finalizado",
}
