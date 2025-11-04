"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import { useState } from "react"
import AdminEmployeeReview from "@/components/admin/employee-review"
import AdminContentManager from "@/components/admin/content-manager"
import AdminPermissions from "@/components/admin/permissions-manager"
import UserApprovalManager from "@/components/admin/user-approval"

function AdminDashboardContent() {
  const [activeTab, setActiveTab] = useState("approval")

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Admin Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">⚙️ 管理员控制面板</h1>
          <p className="text-slate-400">管理员工、权限和网站内容</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-700 overflow-x-auto">
          <button
            onClick={() => setActiveTab("approval")}
            className={`px-4 py-3 font-semibold transition-all whitespace-nowrap ${
              activeTab === "approval"
                ? "text-blue-400 border-b-2 border-blue-400"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            ✓ 用户审核
          </button>
          <button
            onClick={() => setActiveTab("employees")}
            className={`px-4 py-3 font-semibold transition-all whitespace-nowrap ${
              activeTab === "employees"
                ? "text-blue-400 border-b-2 border-blue-400"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            👥 员工管理
          </button>
          <button
            onClick={() => setActiveTab("content")}
            className={`px-4 py-3 font-semibold transition-all whitespace-nowrap ${
              activeTab === "content"
                ? "text-blue-400 border-b-2 border-blue-400"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            📝 内容管理
          </button>
          <button
            onClick={() => setActiveTab("permissions")}
            className={`px-4 py-3 font-semibold transition-all whitespace-nowrap ${
              activeTab === "permissions"
                ? "text-blue-400 border-b-2 border-blue-400"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            🔐 权限管理
          </button>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {activeTab === "approval" && <UserApprovalManager />}
          {activeTab === "employees" && <AdminEmployeeReview />}
          {activeTab === "content" && <AdminContentManager />}
          {activeTab === "permissions" && <AdminPermissions />}
        </div>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <ProtectedRoute>
      <AdminDashboardContent />
    </ProtectedRoute>
  )
}
