import { useEffect, useRef, useState, type ReactNode } from "react"
import { type User } from "../contracts/session.contract"
import { authService } from "../services/auth.service"
import { AuthContext } from "./auth-context"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)
  const sessionVersion = useRef(0)

  useEffect(() => {
    const initialSessionVersion = sessionVersion.current
    const checkSession = async () => {
      authService
        .me()
        .then((sessionUser) => {
          if (sessionVersion.current === initialSessionVersion) {
            setUser(sessionUser)
          }
        })
        .catch(() => {
          if (sessionVersion.current === initialSessionVersion) {
            setUser(null)
          }
        })
        .finally(() => setReady(true))
    }

    checkSession()
  }, [])

  const establishSession = (userData: User) => {
    sessionVersion.current += 1
    setUser(userData)
    setReady(true)
  }

  const logout = async () => {
    await authService.logout().catch(() => { })
    sessionVersion.current += 1
    setUser(null)
  }

  const status = !ready ? "loading" : user ? "authenticated" : "anonymous"

  return (
    <AuthContext.Provider value={{ user, status, establishSession, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
