import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { dashboardService } from "../services/dashboard.service"

export const dashboardQueryKey = (month: number, year: number) =>
  ["dashboard", month, year] as const

export function useGetDashboard() {
  const [month, setMonth] = useState(() => new Date().getMonth() + 1)
  const [year, setYear] = useState(() => new Date().getFullYear())
  const { data, isError, isFetching, refetch } = useQuery({
    queryKey: dashboardQueryKey(month, year),
    queryFn: ({ signal }) => dashboardService.get({ month, year }, signal),
  })

  return {
    dashboard: data?.dashboard,
    isError,
    isLoading: isFetching,
    refetch,
    month,
    setMonth,
    year,
    setYear,
  }
}
