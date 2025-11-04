"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { FileUpload } from "@/components/file-upload"

function TicketingPageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/departments" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
          ← 返回部门中心
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">票务部</h1>
          <p className="text-slate-600 mt-1">项目部 - 票务系统和活动管理</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">核心职责</h2>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="text-pink-600 mt-1">✓</span>
                <span>活动策划与组织</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-pink-600 mt-1">✓</span>
                <span>票务系统维护</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-pink-600 mt-1">✓</span>
                <span>客户关系管理</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-pink-600 mt-1">✓</span>
                <span>收入管理与财务核算</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-pink-600 mt-1">✓</span>
                <span>活动数据分析</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">活动类型</h2>
            <div className="space-y-2">
              <p className="text-slate-700">🎭 演艺活动</p>
              <p className="text-slate-700">🎪 展会与会议</p>
              <p className="text-slate-700">🏟️ 体育赛事</p>
              <p className="text-slate-700">🎉 文化节庆活动</p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <FileUpload departmentName="票务部" />
        </div>
      </main>
    </div>
  )
}

export default function TicketingPage() {
  return (
    <ProtectedRoute>
      <TicketingPageContent />
    </ProtectedRoute>
  )
}
