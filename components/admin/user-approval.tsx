"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"

interface User {
  id: string
  email: string
  name: string
  company: string
  status: "pending" | "approved" | "rejected"
  registeredAt?: string
}

export default function UserApprovalManager() {
  const { getAllUsers, approveUser, rejectUser } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    loadUsers()
  }, [refreshKey])

  const loadUsers = () => {
    const allUsers = getAllUsers()
    setUsers(allUsers)
  }

  const handleApprove = (userId: string) => {
    approveUser(userId)
    setRefreshKey((prev) => prev + 1)
  }

  const handleReject = (userId: string) => {
    rejectUser(userId)
    setRefreshKey((prev) => prev + 1)
  }

  const pendingUsers = users.filter((u) => u.status === "pending")
  const approvedUsers = users.filter((u) => u.status === "approved")
  const rejectedUsers = users.filter((u) => u.status === "rejected")

  return (
    <div className="space-y-6">
      {/* 待审核用户 */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">待审核用户 ({pendingUsers.length})</h3>
        {pendingUsers.length === 0 ? (
          <p className="text-slate-400">暂无待审核用户</p>
        ) : (
          <div className="space-y-3">
            {pendingUsers.map((user) => (
              <div key={user.id} className="bg-slate-700 rounded-lg p-4 flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-white font-medium">{user.name}</p>
                  <p className="text-slate-300 text-sm">{user.email}</p>
                  <p className="text-slate-400 text-sm">公司: {user.company}</p>
                  <p className="text-slate-500 text-xs mt-1">注册时间: {user.registeredAt}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleApprove(user.id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    批准
                  </button>
                  <button
                    onClick={() => handleReject(user.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    拒绝
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 已批准用户 */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">已批准用户 ({approvedUsers.length})</h3>
        {approvedUsers.length === 0 ? (
          <p className="text-slate-400">暂无已批准用户</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {approvedUsers.map((user) => (
              <div key={user.id} className="bg-green-900 bg-opacity-30 rounded-lg p-4 border border-green-700">
                <p className="text-white font-medium">{user.name}</p>
                <p className="text-slate-300 text-sm">{user.email}</p>
                <p className="text-slate-400 text-sm">公司: {user.company}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 已拒绝用户 */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">已拒绝用户 ({rejectedUsers.length})</h3>
        {rejectedUsers.length === 0 ? (
          <p className="text-slate-400">暂无已拒绝用户</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {rejectedUsers.map((user) => (
              <div key={user.id} className="bg-red-900 bg-opacity-30 rounded-lg p-4 border border-red-700">
                <p className="text-white font-medium">{user.name}</p>
                <p className="text-slate-300 text-sm">{user.email}</p>
                <p className="text-slate-400 text-sm">公司: {user.company}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
