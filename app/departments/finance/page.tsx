"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { FileUpload } from "@/components/file-upload"

function FinancePageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/departments" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
          ← 返回部门中心
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">财务部</h1>
          <p className="text-slate-600 mt-1">财务管理、预算、审计、税务</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">财务职能</h2>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="text-amber-600 mt-1">✓</span>
                <span>账务管理与核算</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-600 mt-1">✓</span>
                <span>预算编制与执行</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-600 mt-1">✓</span>
                <span>税务申报与合规</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-600 mt-1">✓</span>
                <span>审计与内部控制</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-600 mt-1">✓</span>
                <span>成本分析与控制</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">管理工具</h2>
            <div className="space-y-3">
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="font-medium text-slate-900">📊 财务管理系统</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="font-medium text-slate-900">💳 发票管理系统</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="font-medium text-slate-900">📈 报表分析工具</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <FileUpload departmentName="财务部" />
        </div>
      </main>
    </div>
  )
}

export default function FinancePage() {
  return (
    <ProtectedRoute>
      <FinancePageContent />
    </ProtectedRoute>
  )
}
