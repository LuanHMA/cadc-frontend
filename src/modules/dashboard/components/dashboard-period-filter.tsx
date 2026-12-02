import { Select } from "../../../shared/components/ui"

const monthOptions = [
  { value: "1", label: "Janeiro" },
  { value: "2", label: "Fevereiro" },
  { value: "3", label: "Março" },
  { value: "4", label: "Abril" },
  { value: "5", label: "Maio" },
  { value: "6", label: "Junho" },
  { value: "7", label: "Julho" },
  { value: "8", label: "Agosto" },
  { value: "9", label: "Setembro" },
  { value: "10", label: "Outubro" },
  { value: "11", label: "Novembro" },
  { value: "12", label: "Dezembro" },
]

const currentYear = new Date().getFullYear()
const yearOptions = Array.from({ length: 11 }, (_, index) => {
  const year = currentYear - index
  return { value: String(year), label: String(year) }
})

export function DashboardPeriodFilter({
  month,
  year,
  onMonthChange,
  onYearChange,
}: {
  month: number
  year: number
  onMonthChange: (month: number) => void
  onYearChange: (year: number) => void
}) {
  return (
    <fieldset className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:min-w-72">
      <legend className="sr-only">Período do dashboard</legend>
      <Select
        label="Mês"
        value={String(month)}
        options={monthOptions}
        onChange={(value) => onMonthChange(Number(value))}
      />
      <Select
        label="Ano"
        value={String(year)}
        options={yearOptions}
        onChange={(value) => onYearChange(Number(value))}
      />
    </fieldset>
  )
}
