import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { dailyLogisticQueryKey, type DailyLogisticList, useGetOrdersToday } from "./use-get-orders-today"

export function useDailyLogistic() {
    const [activeList, setActiveList] = useState<DailyLogisticList>("delivery")
    const queryClient = useQueryClient()
    const deliveryOrders = useGetOrdersToday("delivery")
    const pickupOrders = useGetOrdersToday("pickup")

    function selectList(list: DailyLogisticList) {
        setActiveList(list)
        void queryClient.invalidateQueries({ queryKey: dailyLogisticQueryKey(list) })
    }

    return {
        activeList,
        deliveryOrders,
        pickupOrders,
        selectList,
    }
}
