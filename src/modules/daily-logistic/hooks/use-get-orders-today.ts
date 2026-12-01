import { useQuery } from "@tanstack/react-query"
import { orderService } from "../../orders/services/order.service"

export type DailyLogisticList = "delivery" | "pickup"

export const dailyLogisticQueryKey = (listType: DailyLogisticList) => ["daily-logistic", listType] as const

export function useGetOrdersToday(list: DailyLogisticList) {
    const { data, isLoading, isError } = useQuery({
        queryKey: dailyLogisticQueryKey(list),
        queryFn: () =>
            list === "delivery"
                ? orderService.listDeliveryToday()
                : orderService.listPickupsToday(),
        staleTime: 0,
    })

    return {
        orders: data?.orders,
        pagination: data?.pagination,
        isError,
        isLoading
    }

}
