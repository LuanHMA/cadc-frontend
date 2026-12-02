export type DashboardOrder = {
  id: string
  customer_name: string
  delivery_date: string
  pickup_date: string
}

export type DashboardResponse = {
  message: string
  dashboard: {
    period: {
      month: number
      year: number
    }
    summary: {
      deliveries: number
      pending_pickups: number
      overdue_pickups: number
      active_orders: number
      revenue: number
    }
    deliveries: DashboardOrder[]
    pending_pickups: DashboardOrder[]
    low_stock: unknown[]
  }
}
