"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import { useState, useEffect } from "react"

function DashboardContent() {
  const [currentTime, setCurrentTime] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [notifications, setNotifications] = useState([
    { id: 1, text: "李明已完成入职流程，欢迎加入技术部", type: "success" },
    { id: 2, text: "王芳的入职申请待审核", type: "warning" },
    { id: 3, text: "陈浩外出归来，已更新状态", type: "info" },
  ])

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const formatted = now.toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
      setCurrentTime(formatted)
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // 模拟入职员工数据
  const newEmployees = [
    { id: 1, name: "李明", department: "技术部", onboardDate: "2024-11-01", status: "进行中" },
    { id: 2, name: "王芳", department: "市场部", onboardDate: "2024-11-02", status: "待审核" },
    { id: 3, name: "张伟", department: "销售部", onboardDate: "2024-11-03", status: "已完成" },
  ]

  // 模拟外出请假数据
  const absenceRecords = [
    { id: 1, name: "陈浩", type: "外出", time: "09:00-12:00", reason: "客户拜访", status: "进行中" },
    { id: 2, name: "刘梅", type: "请假", time: "全天", reason: "病假", status: "进行中" },
    { id: 3, name: "赵刚", type: "外出", time: "14:00-17:00", reason: "会议", status: "已结束" },
  ]

  const departments = [
    {
      id: 1,
      name: "综合人事部",
      manager: "史媛媛",
      title: "经理",
      phone: "13838168004",
      email: "shiyuanyuan@company.com",
    },
    { id: 2, name: "招商部", manager: "张志伟", title: "经理", phone: "13838168005", email: "zhangzhiwei@company.com" },
    { id: 3, name: "技术部", manager: "李建明", title: "总监", phone: "13838168006", email: "lijianming@company.com" },
    {
      id: 4,
      name: "项目部（YouTuBe自媒体）",
      manager: "王晓红",
      title: "主管",
      phone: "13838168007",
      email: "wangxiaohong@company.com",
    },
    {
      id: 5,
      name: "京东店群部",
      manager: "刘家豪",
      title: "主管",
      phone: "13838168008",
      email: "liujiahao@company.com",
    },
    { id: 6, name: "票务部", manager: "陈思琪", title: "经理", phone: "13838168009", email: "chensiqing@company.com" },
  ]

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-blue-600 rounded-lg overflow-hidden shadow-md">
        <div className="relative flex items-center gap-3 px-6 py-4 min-h-20">
          <style>{`
            @keyframes bounce-notification {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-2px); }
            }
            @keyframes pulse-dot {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.4; }
            }
            .animate-bounce-notification {
              animation: bounce-notification 0.6s ease-in-out infinite;
            }
            .pulse-dot {
              animation: pulse-dot 1.5s ease-in-out infinite;
            }
          `}</style>
          <div className="flex-shrink-0 flex gap-2">
            <span className="inline-flex h-3 w-3 rounded-full bg-red-500 pulse-dot"></span>
            <span
              className="inline-flex h-3 w-3 rounded-full bg-orange-500 pulse-dot"
              style={{ animationDelay: "0.3s" }}
            ></span>
            <span
              className="inline-flex h-3 w-3 rounded-full bg-yellow-500 pulse-dot"
              style={{ animationDelay: "0.6s" }}
            ></span>
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="space-y-1">
              {notifications.map((notif, idx) => (
                <div
                  key={notif.id}
                  className="text-sm font-medium text-slate-800 animate-bounce-notification"
                  style={{ animationDelay: `${idx * 0.2}s` }}
                >
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-xs font-bold mr-2 ${
                      notif.type === "success"
                        ? "bg-green-200 text-green-800"
                        : notif.type === "warning"
                          ? "bg-yellow-200 text-yellow-800"
                          : "bg-blue-200 text-blue-800"
                    }`}
                  >
                    {notif.type === "success" ? "成功" : notif.type === "warning" ? "待审核" : "信息"}
                  </span>
                  {notif.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 顶部时间和搜索栏 */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">实时动态仪表板</h1>
          <p className="text-slate-600 mt-1">员工入职、外出、请假实时监控</p>
          <p className="text-lg font-semibold text-blue-600 mt-2">🕐 {currentTime}</p>
        </div>

        {/* AI语音搜索栏 */}
        <div className="w-full sm:w-auto flex items-center gap-2">
          <div className="flex-1 sm:flex-none flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-4 py-2">
            <input
              type="text"
              placeholder="搜索员工、部门..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none text-slate-700"
            />
            <button className="text-slate-600 hover:text-blue-600">🔍</button>
          </div>
          <button
            onClick={() => setIsListening(!isListening)}
            className={`p-2 rounded-lg transition-colors ${
              isListening ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600 hover:bg-blue-200"
            }`}
            title="AI语音助手"
          >
            🎤
          </button>
        </div>
      </div>

      {/* 关键指标卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: "👤", label: "待入职员工", value: "3", color: "bg-yellow-50 text-yellow-700" },
          { icon: "✅", label: "已入职", value: "47", color: "bg-green-50 text-green-700" },
          { icon: "🚗", label: "今日外出", value: "8", color: "bg-blue-50 text-blue-700" },
          { icon: "📋", label: "请假中", value: "5", color: "bg-purple-50 text-purple-700" },
        ].map((stat, idx) => (
          <style key="animations">{`
            @keyframes slide-in {
              from {
                opacity: 0;
                transform: translateX(-20px);
              }
              to {
                opacity: 1;
                transform: translateX(0);
              }
            }
            .animate-slide-in {
              animation: slide-in 0.5s ease-out forwards;
            }
          `}</style>
        ))}
        {[
          { icon: "👤", label: "待入职员工", value: "3", color: "bg-yellow-50 text-yellow-700" },
          { icon: "✅", label: "已入职", value: "47", color: "bg-green-50 text-green-700" },
          { icon: "🚗", label: "今日外出", value: "8", color: "bg-blue-50 text-blue-700" },
          { icon: "📋", label: "请假中", value: "5", color: "bg-purple-50 text-purple-700" },
        ].map((stat, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-lg border-2 border-slate-200 ${stat.color} animate-slide-in`}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{stat.icon}</span>
              <div>
                <p className="text-sm font-medium opacity-75">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 两列布局：入职情况和外出请假 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* 入职情况 */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
            <h2 className="text-lg font-bold text-white">👥 新员工入职动态</h2>
          </div>
          <div className="divide-y">
            {newEmployees.map((emp, idx) => (
              <style key="fade-in">{`
                @keyframes fade-in-up {
                  from {
                    opacity: 0;
                    transform: translateY(10px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }
                .animate-fade-in-up {
                  animation: fade-in-up 0.4s ease-out forwards;
                }
              `}</style>
            ))}
            {newEmployees.map((emp, idx) => (
              <div
                key={emp.id}
                className="p-4 hover:bg-slate-50 transition-colors animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-600">
                      {emp.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{emp.name}</p>
                      <p className="text-xs text-slate-600">{emp.department}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      emp.status === "进行中"
                        ? "bg-yellow-100 text-yellow-800"
                        : emp.status === "已完成"
                          ? "bg-green-100 text-green-800"
                          : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {emp.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600">入职日期: {emp.onboardDate}</p>
              </div>
            ))}
          </div>
          <div className="px-6 py-3 bg-slate-50 text-center">
            <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              查看全部 →
            </a>
          </div>
        </div>

        {/* 外出和请假情况 */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
            <h2 className="text-lg font-bold text-white">📅 外出/请假动态</h2>
          </div>
          <div className="divide-y">
            {absenceRecords.map((rec, idx) => (
              <div
                key={rec.id}
                className="p-4 hover:bg-slate-50 transition-colors animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                        rec.type === "外出" ? "bg-blue-500" : "bg-purple-500"
                      }`}
                    >
                      {rec.type === "外出" ? "🚗" : "📋"}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{rec.name}</p>
                      <p className="text-xs text-slate-600">
                        {rec.type} · {rec.time}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      rec.status === "进行中" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-800"
                    }`}
                  >
                    {rec.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600">原因: {rec.reason}</p>
              </div>
            ))}
          </div>
          <div className="px-6 py-3 bg-slate-50 text-center">
            <a href="#" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
              查看全部 →
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-4">
          <h2 className="text-lg font-bold text-white">👔 部门负责人信息</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  部门
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  负责人
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  职位
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  电话
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  邮箱
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {departments.map((dept) => (
                <tr key={dept.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{dept.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-700">{dept.manager}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{dept.title}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <a href={`tel:${dept.phone}`} className="text-blue-600 hover:text-blue-700 font-medium">
                      {dept.phone}
                    </a>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <a href={`mailto:${dept.email}`} className="text-blue-600 hover:text-blue-700">
                      {dept.email}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI语音助手提示 */}
      {isListening && (
        <div className="fixed bottom-6 right-6 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-pulse">
          <span className="text-lg">🎤</span>
          <span>正在聆听...</span>
        </div>
      )}
    </main>
  )
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <ProtectedRoute>
        <DashboardContent />
      </ProtectedRoute>
    </div>
  )
}
