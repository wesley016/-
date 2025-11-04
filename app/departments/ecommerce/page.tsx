"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { FileUpload } from "@/components/file-upload"

function EcommercePageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/departments" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
          ← 返回部门中心
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">京东店群部</h1>
          <p className="text-slate-600 mt-1">项目部 - 电商平台运营管理</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">运营职能</h2>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span>店铺建设与美化</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span>商品上架与库存管理</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span>市场营销与推广</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span>订单处理与售后服务</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-600 mt-1">✓</span>
                <span>数据分析与销售优化</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">管理平台</h2>
            <div className="space-y-3">
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <p className="font-medium text-slate-900">京东商家后台</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <p className="font-medium text-slate-900">库存管理系统</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <p className="font-medium text-slate-900">销售数据分析</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <FileUpload departmentName="京东店群部" />
        </div>
      </main>
    </div>
  )
}

export default function EcommercePage() {
  return (
    <ProtectedRoute>
      <EcommercePageContent />
    </ProtectedRoute>
  )
}
