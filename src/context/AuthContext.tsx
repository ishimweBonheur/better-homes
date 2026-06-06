import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  AuthContext,
  loadSession,
  loadUsers,
  saveUsers,
  SESSION_KEY,
  type User,
} from './authState'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadSession)

  const login = useCallback(async (email: string, password: string) => {
    const users = loadUsers()
    const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase())

    if (!match) return { success: false, error: 'No account found with this email.' }
    if (match.password !== password) return { success: false, error: 'Incorrect password.' }

    const session: User = { id: match.id, name: match.name, email: match.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return { success: true }
  }, [])

  const register = useCallback(async (name: string, email: string, password: string) => {
    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' }
    }

    const users = loadUsers()
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'An account with this email already exists.' }
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    }
    saveUsers([...users, newUser])

    const session: User = { id: newUser.id, name: newUser.name, email: newUser.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      register,
      logout,
    }),
    [user, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
