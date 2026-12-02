import type { DashboardOrder } from "../contracts/dashboard-contracts"
import { DeliveriesList } from "./deliveries-list"
import { PendingPickups } from "./pending-pickups"

export function DashboardOperations({
  deliveries,
  pickups,
}: {
  deliveries: DashboardOrder[]
  pickups: DashboardOrder[]
}) {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(300px,1fr)]">
      <PendingPickups orders={pickups} />
      <DeliveriesList orders={deliveries} />
    </div>
  )
}
