import { Outlet } from "react-router"
import { useSession } from "../../../modules/auth/hooks/use-session"
import { AppSidebar } from "./app-sidebar"

export function PrivateLayout() {
  const { user } = useSession()

  if (!user) return null

  return (
    <div className="flex min-h-screen flex-col bg-background-canvas md:flex-row">
      <AppSidebar />

      <main className="min-h-screen min-w-0 flex-1 bg-background-base px-4 pb-4 pt-20 sm:px-6 sm:pb-6 sm:pt-20 md:p-6">
        <Outlet />
      </main>
    </div>
  )
}
