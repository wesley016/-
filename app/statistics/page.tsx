"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"

function StatisticsPageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">数据统计与报告</h1>
            <p className="text-slate-600 mt-1">多维数据分析</p>
          </div>
          <div className="flex gap-4">
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors">
              📥 导出
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
              📄 生成报告
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-3 p-4 bg-white rounded-xl border border-slate-200">
          {["时间范围：本月", "部门：全部", "项目：全部", "个人：全部"].map((filter) => (
            <button
              key={filter}
              className="px-4 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "总收入", value: "¥1,234,567", trend: "+5.2%" },
            { label: "活跃用户", value: "8,450", trend: "+1.8%" },
            { label: "响应时间", value: "25 分钟", trend: "-3.0%" },
            { label: "满意度", value: "95%", trend: "+0.5%" },
          ].map((card) => (
            <div key={card.label} className="bg-white p-6 rounded-xl border border-slate-200">
              <p className="text-sm font-medium text-slate-600">{card.label}</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{card.value}</p>
              <p className={`text-sm font-medium mt-2 ${card.trend.includes("+") ? "text-green-600" : "text-red-600"}`}>
                {card.trend} 相比上月
              </p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {["月度趋势", "部门绩效", "项目状态"].map((chart) => (
            <div key={chart} className="lg:col-span-1 bg-white p-6 rounded-xl border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">{chart}</h3>
              <div className="h-48 bg-gradient-to-b from-blue-50 to-slate-50 rounded-lg flex items-center justify-center text-slate-500">
                [图表占位符]
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default function StatisticsPage() {
  return (
    <ProtectedRoute>
      <StatisticsPageContent />
    </ProtectedRoute>
  )
}
