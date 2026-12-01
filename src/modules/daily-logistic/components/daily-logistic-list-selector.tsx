import { ArrowRight, PackageCheck, Truck } from "lucide-react"
import type { DailyLogisticList } from "../hooks/use-get-orders-today"

type DailyLogisticListSelectorProps = {
    active: boolean
    count: number | undefined
    list: DailyLogisticList
    onSelect: () => void
}

export function DailyLogisticListSelector({
    active,
    count,
    list,
    onSelect,
}: DailyLogisticListSelectorProps) {
    const isDelivery = list === "delivery"
    const Icon = isDelivery ? Truck : PackageCheck
    const label = isDelivery ? "Entregas" : "Recolhimentos"
    const subtitle = isDelivery ? "Hoje" : "Hoje e atrasados"
    const colorClass = isDelivery
        ? "bg-badge-info-bg text-badge-info-content"
        : "bg-badge-warning-bg text-badge-warning-content"

    return (
        <button
            type="button"
            aria-pressed={active}
            onClick={onSelect}
            className={`flex min-h-[68px] items-center gap-3 rounded-xl border bg-background-elevated px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-input-focus-border ${
                active ? "border-input-focus-border shadow-sm" : "border-brd-default hover:bg-background-base"
            }`}
        >
            <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${colorClass}`}>
                <Icon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-content-primary">{label}</span>
                <span className="block text-xs text-content-muted">{subtitle}</span>
            </span>
            <span className="text-base font-semibold tabular-nums text-content-primary" aria-label={`${count ?? 0} pedidos`}>
                {count ?? "—"}
            </span>
            <ArrowRight className="size-4 shrink-0 text-content-muted" />
        </button>
    )
}
