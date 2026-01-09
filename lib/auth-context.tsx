"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

// User roles in the system
export type UserRole = "admin" | "manager" | "candidate"

// User type definition
export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
}

// Auth context type
interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const mockUsers: (User & { password: string })[] = [
  {
    id: "1",
    email: "admin@kambaa.in",
    password: "admin123",
    name: "Sarah Johnson",
    role: "admin",
    avatar: "/professional-woman-avatar.png",
  },
  {
    id: "2",
    email: "manager@kambaa.in",
    password: "manager123",
    name: "Mike Chen",
    role: "manager",
    avatar: "/professional-man-avatar.png",
  },
  {
    id: "3",
    email: "candidate@example.com",
    password: "candidate123",
    name: "Alex Rivera",
    role: "candidate",
    avatar: "/young-professional-avatar.png",
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("recruitai_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const foundUser = mockUsers.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      // Check if admin/manager is using @kambaa.in domain
      if ((foundUser.role === "admin" || foundUser.role === "manager") && !email.endsWith("@kambaa.in")) {
        setIsLoading(false)
        return { success: false, error: "Admin and Manager accounts must use @kambaa.in email domain" }
      }

      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      localStorage.setItem("recruitai_user", JSON.stringify(userWithoutPassword))
      setIsLoading(false)
      return { success: true }
    }

    setIsLoading(false)
    return { success: false, error: "Invalid email or password" }
  }

  // Register function (for candidates only)
  const register = async (
    email: string,
    password: string,
    name: string,
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (email.endsWith("@kambaa.in")) {
      setIsLoading(false)
      return { success: false, error: "The @kambaa.in domain is reserved for internal staff only" }
    }

    // Check if email already exists
    if (mockUsers.find((u) => u.email === email)) {
      setIsLoading(false)
      return { success: false, error: "Email already exists" }
    }

    // Create new candidate user
    const newUser: User = {
      id: String(mockUsers.length + 1),
      email,
      name,
      role: "candidate",
    }

    setUser(newUser)
    localStorage.setItem("recruitai_user", JSON.stringify(newUser))
    setIsLoading(false)
    return { success: true }
  }

  // Logout function
  const logout = () => {
    setUser(null)
    localStorage.removeItem("recruitai_user")
    router.push("/login")
  }

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
