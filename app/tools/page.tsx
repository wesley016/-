"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"

function ToolsPageContent() {
  const tools = [
    {
      name: "CodeAnalyzer v2.1",
      desc: "静态代码分析工具",
      icon: "💻",
      action: "Download",
      color: "bg-blue-100",
    },
    { name: "Design System Sync", desc: "Figma 到代码同步", icon: "⚡", action: "Launch", color: "bg-green-100" },
    { name: "HR Onboarding Kit", desc: "新员工入职文件", icon: "🔗", action: "Download", color: "bg-purple-100" },
    {
      name: "Project Planner Pro",
      desc: "敏捷项目管理",
      icon: "📊",
      action: "Launch",
      color: "bg-orange-100",
    },
    {
      name: "Marketing Asset Gen",
      desc: "社交媒体资源生成",
      icon: "📄",
      action: "Launch",
      color: "bg-pink-100",
    },
    {
      name: "Finance Reporter",
      desc: "季度报告",
      icon: "📈",
      action: "Download",
      color: "bg-indigo-100",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">工具库</h1>
          <p className="text-slate-600 mt-1">查找、下载和管理公司批准的工具</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 flex flex-col gap-4">
          <div className="relative">
            <span className="absolute left-4 top-3 text-lg">🔍</span>
            <input
              type="text"
              placeholder="按名称或关键词搜索..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-4">
            <select className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>所有类型</option>
              <option>在线工具</option>
              <option>桌面应用</option>
              <option>文档</option>
            </select>
            <select className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>所有部门</option>
              <option>工程部</option>
              <option>设计部</option>
              <option>市场部</option>
            </select>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`p-3 rounded-lg ${tool.color} text-2xl`}>{tool.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">{tool.name}</h3>
                  <p className="text-sm text-slate-600">{tool.desc}</p>
                </div>
              </div>
              <button
                className={`w-full py-2 rounded-lg font-medium transition-colors ${
                  tool.action === "Download"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                {tool.action === "Download" ? "📥 下载" : "⚡ 启动"}
              </button>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <button className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-100">上一页</button>
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`px-4 py-2 rounded-lg font-medium ${
                page === 2 ? "bg-blue-600 text-white" : "border border-slate-300 hover:bg-slate-100"
              }`}
            >
              {page}
            </button>
          ))}
          <button className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-100">下一页</button>
        </div>
      </main>
    </div>
  )
}

export default function ToolsPage() {
  return (
    <ProtectedRoute>
      <ToolsPageContent />
    </ProtectedRoute>
  )
}
