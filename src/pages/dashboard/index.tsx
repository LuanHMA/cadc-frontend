import { useSession } from "../../modules/auth/hooks/use-session"
import { DashboardContent } from "../../modules/dashboard/components/dashboard-content"

export function DashboardPage() {
  const { user } = useSession()

  if (!user) return null

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold text-content-primary">Painel de controle</h1>
        <p className="mt-1 text-sm text-content-muted">
          Olá, {user.name}. Confira o resumo da sua operação.
        </p>
      </header>

      <DashboardContent />
    </div>
  )
}
