import { ClipboardList, LayoutDashboard, Menu, Package, PlusIcon, Truck, Users, X } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"
import { NavLink } from "react-router"
import { useSession } from "../../../modules/auth/hooks/use-session"
import { LogoMark } from "../logo"
import { Button } from "../ui"
import { cn } from "../ui/cn"

const links: Array<{ to: string; label: string; icon: ReactNode }> = [
  { to: "/visao-geral", label: "Visão Geral", icon: <LayoutDashboard className="size-5"/> },
  { to: "/pedidos/novo", label: "Novo pedido", icon: <PlusIcon className="size-5"/> },
  { to: "/pedidos", label: "Pedidos", icon: <ClipboardList className="size-5"/> },
  { to: "/estoque", label: "Estoque", icon: <Package className="size-5"/> },
  { to: "/clientes", label: "Clientes", icon: <Users className="size-5"/> },
  { to: "/logistica-diaria", label: "Logística Diária", icon: <Truck className="size-5"/> },
]

export function AppSidebar() {
  const { user, logout } = useSession()
  const [leaving, setLeaving] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileMenuOpen(false)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [mobileMenuOpen])

  async function onLogout() {
    setLeaving(true)
    try {
      await logout()
    } finally {
      setLeaving(false)
    }
  }

  function renderNavigation() {
    return (
      <nav aria-label="Navegação principal" className="mt-6 flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-background-accent text-content-inverse"
                  : "text-content-inverse/70 hover:bg-background-surface/10 hover:text-content-inverse",
              )
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>
    )
  }

  function renderAccountActions() {
    return (
      <div className="mt-auto px-2 pt-4">
        {user ? (
          <div className="mb-3 min-w-0">
            <p className="truncate text-sm font-medium text-content-inverse">{user.name}</p>
            <p className="truncate text-xs text-content-inverse/60">{user.email}</p>
          </div>
        ) : null}
        <Button type="button" variant="primary" size="sm" className="w-full" loading={leaving} onClick={onLogout}>
          Sair
        </Button>
      </div>
    )
  }

  return (
    <aside className="fixed inset-x-0 top-0 z-30 h-16 w-full shrink-0 bg-background-canvas px-4 py-2 md:relative md:inset-auto md:z-auto md:h-auto md:w-68 md:px-3 md:py-4">
      <div className="flex items-center justify-between md:hidden">
        <NavLink to="/" className="flex items-center gap-2.5 rounded-xl px-2 py-1.5">
          <LogoMark className="size-9" />
          <span className="text-base font-semibold tracking-tight text-content-inverse">CADC</span>
        </NavLink>

        <button
          type="button"
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-sidebar-menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="rounded-lg p-2 text-content-inverse hover:bg-background-surface/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-content-inverse"
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/50"
          />
          <div
            id="mobile-sidebar-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-background-canvas px-3 py-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-2 py-1.5"
              >
                <LogoMark className="size-9" />
                <span className="text-base font-semibold tracking-tight text-content-inverse">CADC</span>
              </NavLink>
              <button
                type="button"
                aria-label="Fechar menu"
                autoFocus
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-2 text-content-inverse hover:bg-background-surface/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-content-inverse"
              >
                <X className="size-5" />
              </button>
            </div>
            {renderNavigation()}
            {renderAccountActions()}
          </div>
        </div>
      ) : null}

      <div className="fixed bottom-4 top-4 hidden w-64 flex-col pl-3 md:left-0 md:flex">
        <NavLink to="/" className="flex items-center gap-2.5 rounded-xl px-2 py-1.5">
          <LogoMark className="size-9" />
          <span className="text-base font-semibold tracking-tight text-content-inverse">CADC</span>
        </NavLink>
        {renderNavigation()}
        {renderAccountActions()}
      </div>
    </aside>
  )
}
