import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ordersQueryKey } from "../../orders/hooks/use-get-orders"
import type { Order } from "../../orders/contracts/orders-contracts"
import { orderService } from "../../orders/services/order.service"
import { stockQueryKey } from "../../stock/hooks/use-get-stock"
import { dailyLogisticQueryKey, type DailyLogisticList } from "./use-get-orders-today"

export function useConfirmLogisticOrder(orderId: Order['id'], activeList: DailyLogisticList) {
    const queryClient = useQueryClient()
    const isDelivery = activeList === "delivery"
    const nextStatus: Order['status'] = isDelivery ? "DELIVERED" : "COMPLETED"

    const mutation = useMutation({
        mutationFn: () => orderService.update(orderId, {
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