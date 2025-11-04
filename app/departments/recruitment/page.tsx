"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { FileUpload } from "@/components/file-upload"

function RecruitmentPageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/departments" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
          ← 返回部门中心
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">招商部</h1>
          <p className="text-slate-600 mt-1">商务拓展、客户关系、招商合作</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">主要职责</h2>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="text-green-600 mt-1">✓</span>
                <span>市场调研与业务拓展</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 mt-1">✓</span>
                <span>新客户开发与维护</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 mt-1">✓</span>
                <span>合作协议谈判</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 mt-1">✓</span>
                <span>渠道管理与优化</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 mt-1">✓</span>
                <span>招商活动策划与执行</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">重要资源</h2>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <h3 className="font-medium text-slate-900">📊 客户数据库</h3>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <h3 className="font-medium text-slate-900">📋 合作模板</h3>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <h3 className="font-medium text-slate-900">📈 市场分析报告</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <FileUpload departmentName="招商部" />
        </div>
      </main>
    </div>
  )
}

export default function RecruitmentPage() {
  return (
    <ProtectedRoute>
      <RecruitmentPageContent />
    </ProtectedRoute>
  )
}
