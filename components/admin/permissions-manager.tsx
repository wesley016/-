"use client"

import { useState } from "react"

interface Permission {
  id: string
  name: string
  department: string
  role: string
  permissions: string[]
  status: "active" | "inactive"
}

const mockPermissions: Permission[] = [
  {
    id: "perm001",
    name: "管理员",
    department: "系统",
    role: "超级管理员",
    permissions: ["查看所有数据", "管理员工", "编辑内容", "管理权限", "查看报表"],
    status: "active",
  },
  {
    id: "perm002",
    name: "部门经理",
    department: "各部门",
    role: "部门经理",
    permissions: ["查看部门数据", "管理部门员工", "批准工作流", "查看部门报表"],
    status: "active",
  },
  {
    id: "perm003",
    name: "员工",
    department: "全公司",
    role: "普通员工",
    permissions: ["查看个人数据", "提交报告", "访问工具", "查看公告"],
    status: "active",
  },
  {
    id: "perm004",
    name: "访客",
    department: "外部",
    role: "临时访客",
    permissions: ["查看公开内容", "下载资源"],
    status: "inactive",
  },
]

const allPermissionOptions = [
  "查看所有数据",
  "管理员工",
  "编辑内容",
  "管理权限",
  "查看报表",
  "管理部门员工",
  "批准工作流",
  "查看部门数据",
  "提交报告",
  "访问工具",
  "查看公告",
  "下载资源",
  "创建项目",
  "删除内容",
  "导出数据",
]

export default function AdminPermissions() {
  const [permissions, setPermissions] = useState<Permission[]>(mockPermissions)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editPermissions, setEditPermissions] = useState<string[]>([])

  const handleEditPermission = (perm: Permission) => {
    setEditingId(perm.id)
    setEditPermissions(perm.permissions)
  }

  const togglePermission = (permission: string) => {
    setEditPermissions((prev) =>
      prev.includes(permission) ? prev.filter((p) => p !== permission) : [...prev, permission],
    )
  }

  const handleSavePermissions = (id: string) => {
    setPermissions(permissions.map((perm) => (perm.id === id ? { ...perm, permissions: editPermissions } : perm)))
    setEditingId(null)
  }

  const toggleStatus = (id: string) => {
    setPermissions(
      permissions.map((perm) =>
        perm.id === id ? { ...perm, status: perm.status === "active" ? "inactive" : "active" } : perm,
      ),
    )
  }

  return (
    <div className="space-y-6">
      {/* Permission Summary */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="text-slate-400 text-sm mb-2">权限角色总数</div>
          <div className="text-3xl font-bold text-blue-400">{permissions.length}</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="text-slate-400 text-sm mb-2">活跃权限</div>
          <div className="text-3xl font-bold text-green-400">
            {permissions.filter((p) => p.status === "active").length}
          </div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="text-slate-400 text-sm mb-2">权限选项</div>
          <div className="text-3xl font-bold text-purple-400">{allPermissionOptions.length}</div>
        </div>
      </div>

      {/* Permissions List */}
      <div className="space-y-4">
        {permissions.map((perm) => (
          <div key={perm.id} className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">{perm.name}</h3>
                <p className="text-slate-400 text-sm">
                  {perm.role} • {perm.department}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleStatus(perm.id)}
                  className={`px-3 py-1 rounded font-semibold text-sm transition-colors ${
                    perm.status === "active"
                      ? "bg-green-600/20 text-green-300 hover:bg-green-600/30"
                      : "bg-slate-600/20 text-slate-300 hover:bg-slate-600/30"
                  }`}
                >
                  {perm.status === "active" ? "🟢 活跃" : "⚪ 禁用"}
                </button>
              </div>
            </div>

            {editingId === perm.id ? (
              <div className="px-6 py-4 space-y-4">
                <div>
                  <p className="text-white font-semibold mb-3">管理权限</p>
                  <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                    {allPermissionOptions.map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editPermissions.includes(option)}
                          onChange={() => togglePermission(option)}
                          className="w-4 h-4 rounded border-slate-600 bg-slate-700 cursor-pointer"
                        />
                        <span className="text-slate-300 text-sm">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <button
                    onClick={() => handleSavePermissions(perm.id)}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded transition-colors"
                  >
                    ✓ 保存更改
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded transition-colors"
                  >
                    取消
                  </button>
                </div>
              </div>
            ) : (
              <div className="px-6 py-4 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {perm.permissions.map((permission) => (
                    <span key={permission} className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm">
                      ✓ {permission}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => handleEditPermission(perm)}
                  className="text-blue-400 hover:text-blue-300 font-semibold text-sm"
                >
                  编辑权限
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add New Role Button */}
      <button className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
        + 创建新角色
      </button>
    </div>
  )
}
