import { api } from "../../../shared/lib/api"
import type { DashboardResponse } from "../contracts/dashboard-contracts"

export type DashboardQuery = {
  month: number
  year: number
}

export const dashboardService = {
  get(query: DashboardQuery, signal?: AbortSignal) {
    return api.get<DashboardResponse>("/dashboard", { query, signal })
  },
}
