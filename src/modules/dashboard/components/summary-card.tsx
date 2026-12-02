import type { ReactNode } from "react"

type SummaryCardProps = {
  label: string
  value: number
  caption: string
  icon: ReactNode
  valueClass?: string
}

export function SummaryCard({
  label,
  value,
  caption,
  icon,
  valueClass = "text-content-primary",
}: SummaryCardProps) {
  return (
    <article className="rounded-2xl border border-brd-default bg-background-elevated p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-content-primary">{label}</p>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-badge-accent-bg text-content-accent">
          {icon}
        </span>
      </div>
      <p className={`mt-3 text-3xl font-semibold leading-none ${valueClass}`}>
        {String(value).padStart(2, "0")}
      </p>
      <p className="mt-2 text-sm text-content-muted">{caption}</p>
    </article>
  )
}
