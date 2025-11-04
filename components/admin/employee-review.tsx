"use client"

import { useState } from "react"

interface Employee {
  id: string
  name: string
  email: string
  department: string
  position: string
  joinDate: string
  status: "pending" | "approved" | "rejected"
  documents: string[]
  submissionDate: string
}

const mockEmployees: Employee[] = [
  {
    id: "emp001",
    name: "张三",
    email: "zhangsan@company.com",
    department: "技术部",
    position: "高级开发工程师",
    joinDate: "2024-12-15",
    status: "pending",
    documents: ["身份证", "学位证", "工作履历"],
    submissionDate: "2024-12-01",
  },
  {
    id: "emp002",
    name: "李四",
    email: "lisi@company.com",
    department: "市场部",
    position: "产品经理",
    joinDate: "2024-12-20",
    status: "pending",
    documents: ["身份证", "工作证明"],
    submissionDate: "2024-12-02",
  },
  {
    id: "emp003",
    name: "王五",
    email: "wangwu@company.com",
    department: "人力资源部",
    position: "HR 专员",
    joinDate: "2024-12-10",
    status: "approved",
    documents: ["身份证", "学位证", "推荐信"],
    submissionDate: "2024-11-28",
  },
]

export default function AdminEmployeeReview() {
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)

  const handleApprove = (id: string) => {
    setEmployees(employees.map((emp) => (emp.id === id ? { ...emp, status: "approved" } : emp)))
    setSelectedEmployee(null)
  }

  const handleReject = (id: string) => {
    setEmployees(employees.map((emp) => (emp.id === id ? { ...emp, status: "rejected" } : emp)))
    setSelectedEmployee(null)
  }

  const pendingCount = employees.filter((e) => e.status === "pending").length
  const approvedCount = employees.filter((e) => e.status === "approved").length

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="text-slate-400 text-sm mb-2">待审核员工</div>
          <div className="text-3xl font-bold text-yellow-400">{pendingCount}</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="text-slate-400 text-sm mb-2">已批准</div>
          <div className="text-3xl font-bold text-green-400">{approvedCount}</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="text-slate-400 text-sm mb-2">总员工数</div>
          <div className="text-3xl font-bold text-blue-400">{employees.length}</div>
        </div>
      </div>

      {/* Employee List */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-700">
          <h2 className="text-lg font-semibold text-white">员工入驻审核列表</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-slate-300 font-semibold">姓名</th>
                <th className="px-6 py-3 text-left text-slate-300 font-semibold">邮箱</th>
                <th className="px-6 py-3 text-left text-slate-300 font-semibold">职位</th>
                <th className="px-6 py-3 text-left text-slate-300 font-semibold">提交日期</th>
                <th className="px-6 py-3 text-left text-slate-300 font-semibold">状态</th>
                <th className="px-6 py-3 text-left text-slate-300 font-semibold">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {employees.map((employee) => (
                <tr key={employee.id} className="hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4 text-white">{employee.name}</td>
                  <td className="px-6 py-4 text-slate-300">{employee.email}</td>
                  <td className="px-6 py-4 text-slate-300">{employee.position}</td>
                  <td className="px-6 py-4 text-slate-400">{employee.submissionDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        employee.status === "pending"
                          ? "bg-yellow-500/20 text-yellow-300"
                          : employee.status === "approved"
                            ? "bg-green-500/20 text-green-300"
                            : "bg-red-500/20 text-red-300"
                      }`}
                    >
                      {employee.status === "pending" ? "待审核" : employee.status === "approved" ? "已批准" : "已拒绝"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedEmployee(employee)}
                      className="text-blue-400 hover:text-blue-300 font-semibold"
                    >
                      查看详情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Employee Detail Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg border border-slate-700 max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">员工详情审核</h3>
              <button onClick={() => setSelectedEmployee(null)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="px-6 py-4 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 text-sm">姓名</p>
                  <p className="text-white font-semibold">{selectedEmployee.name}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">邮箱</p>
                  <p className="text-white font-semibold">{selectedEmployee.email}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">部门</p>
                  <p className="text-white font-semibold">{selectedEmployee.department}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">职位</p>
                  <p className="text-white font-semibold">{selectedEmployee.position}</p>
                </div>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-2">上传的文件</p>
                <div className="space-y-2">
                  {selectedEmployee.documents.map((doc, idx) => (
                    <div key={idx} className="bg-slate-700/50 px-3 py-2 rounded">
                      <p className="text-slate-300">📄 {doc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-700 flex gap-3">
              <button
                onClick={() => handleApprove(selectedEmployee.id)}
                disabled={selectedEmployee.status !== "pending"}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
              >
                ✓ 批准入驻
              </button>
              <button
                onClick={() => handleReject(selectedEmployee.id)}
                disabled={selectedEmployee.status !== "pending"}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
              >
                ✕ 拒绝
              </button>
              <button
                onClick={() => setSelectedEmployee(null)}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
