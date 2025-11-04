"use client"

import { Header } from "@/components/header"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900">欢迎来到公司门户</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">您统一的数据管理、团队协作和内部通讯平台</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/auth"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              登录 / 注册
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">快速访问</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            href="/statistics"
            className="p-6 bg-white border border-slate-200 rounded-xl hover:shadow-lg transition-all"
          >
            <h3 className="font-semibold text-slate-900 mb-2">📊 数据统计</h3>
            <p className="text-sm text-slate-600">查看分析和报告</p>
          </Link>
          <Link
            href="/tools"
            className="p-6 bg-white border border-slate-200 rounded-xl hover:shadow-lg transition-all"
          >
            <h3 className="font-semibold text-slate-900 mb-2">🛠️ 工具库</h3>
            <p className="text-sm text-slate-600">访问公司工具</p>
          </Link>
          <Link
            href="/departments"
            className="p-6 bg-white border border-slate-200 rounded-xl hover:shadow-lg transition-all"
          >
            <h3 className="font-semibold text-slate-900 mb-2">🏢 部门</h3>
            <p className="text-sm text-slate-600">浏览部门信息</p>
          </Link>
          <Link
            href="/assistant"
            className="p-6 bg-white border border-slate-200 rounded-xl hover:shadow-lg transition-all"
          >
            <h3 className="font-semibold text-slate-900 mb-2">🤖 AI 助手</h3>
            <p className="text-sm text-slate-600">与 AI 助手聊天</p>
          </Link>
        </div>
      </section>
    </div>
  )
}
