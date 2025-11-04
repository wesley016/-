"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  email: string
  name: string
  company: string
  status: "pending" | "approved" | "rejected" // 新增状态字段
  registeredAt?: string
  role?: "admin" | "user" // 添加管理员角色字段
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
  register: (email: string, password: string, name: string, company: string, adminKey?: string) => Promise<void> // 新增注册方法
  getAllUsers: () => User[]
  approveUser: (userId: string) => void
  rejectUser: (userId: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // 从 localStorage 检查已登录的用户
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      // 只有approved状态的用户才能保持登录
      if (parsedUser.status === "approved") {
        setUser(parsedUser)
      } else {
        localStorage.removeItem("currentUser")
      }
    }
    setIsLoading(false)
  }, [])

  const register = async (email: string, password: string, name: string, company: string, adminKey?: string) => {
    // 检查邮箱是否已存在
    const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]") as User[]
    if (allUsers.some((u) => u.email === email)) {
      throw new Error("邮箱已存在")
    }

    const isAdmin = adminKey === "ADMIN_KEY_2024"

    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      company,
      status: isAdmin ? "approved" : "pending",
      role: isAdmin ? "admin" : "user",
      registeredAt: new Date().toLocaleString("zh-CN"),
    }

    const userData = { ...newUser, password }
    allUsers.push(userData)
    localStorage.setItem("allUsers", JSON.stringify(allUsers))
  }

  const login = async (email: string, password: string) => {
    const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]") as User[]
    const foundUser = allUsers.find((u) => u.email === email && u.password === password)

    if (!foundUser) {
      throw new Error("邮箱或密码错误")
    }

    // 检查用户状态
    if (foundUser.status === "pending") {
      throw new Error("您的账户还在审核中，请等待管理员批准")
    }

    if (foundUser.status === "rejected") {
      throw new Error("您的账户已被拒绝")
    }

    if (foundUser.status === "approved") {
      const { password: _, ...userWithoutPassword } = foundUser
      localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword))
      setUser(userWithoutPassword)
    }
  }

  const logout = () => {
    localStorage.removeItem("currentUser")
    setUser(null)
  }

  const getAllUsers = () => {
    return JSON.parse(localStorage.getItem("allUsers") || "[]") as User[]
  }

  const approveUser = (userId: string) => {
    const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]") as User[]
    const userIndex = allUsers.findIndex((u) => u.id === userId)
    if (userIndex !== -1) {
      allUsers[userIndex].status = "approved"
      localStorage.setItem("allUsers", JSON.stringify(allUsers))
    }
  }

  const rejectUser = (userId: string) => {
    const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]") as User[]
    const userIndex = allUsers.findIndex((u) => u.id === userId)
    if (userIndex !== -1) {
      allUsers[userIndex].status = "rejected"
      localStorage.setItem("allUsers", JSON.stringify(allUsers))
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user,
        register,
        getAllUsers,
        approveUser,
        rejectUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (undefined === context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
