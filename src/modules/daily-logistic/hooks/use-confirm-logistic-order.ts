import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ordersQueryKey } from "../../orders/hooks/use-get-orders"
import type { Order, UpdateOrderSchemaType } from "../../orders/contracts/orders-contracts"
import { orderService } from "../../orders/services/order.service"
import { stockQueryKey } from "../../stock/hooks/use-get-stock"
import { dailyLogisticQueryKey, type DailyLogisticList } from "./use-get-orders-today"

export function useConfirmLogisticOrder(order: Order, activeList: DailyLogisticList) {
    const queryClient = useQueryClient()
    const isDelivery = activeList === "delivery"
    const nextStatus = isDelivery ? "PENDING_PICKUP" : "COMPLETED"

    const mutation = useMutation({
        mutationFn: () => orderService.update(order.id, {
            id: order.id,
            status: nextStatus,
        }),
        onSuccess: () => Promise.all([
            queryClient.invalidateQueries({ queryKey: ordersQueryKey }),
            queryClient.invalidateQueries({ queryKey: stockQueryKey }),
            queryClient.invalidateQueries({ queryKey: dailyLogisticQueryKey("delivery") }),
            queryClient.invalidateQueries({ queryKey: dailyLogisticQueryKey("pickup") }),
        ]),
    })

    return {
        confirm: () => mutation.mutateAsync(),
        isPending: mutation.isPending,
    }
}

function orderUpdateBody(order: Order, status: UpdateOrderSchemaType["status"]): UpdateOrderSchemaType {
    return {
        id: order.id,
        customer_id: order.customer_id,
        delivery_date: order.delivery_date.slice(0, 10),
        pickup_date: order.pickup_date.slice(0, 10),
        payment_method: order.payment_method,
        observations: order.observations ?? "",
        status,
        items: order.items.map((item) => ({ product_id: item.type, qtd: item.quantity })),
    }
}
