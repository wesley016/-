"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { FileUpload } from "@/components/file-upload"

function YouTubePageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/departments" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
          ← 返回部门中心
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">YouTuBe自媒体部</h1>
          <p className="text-slate-600 mt-1">项目部 - 自媒体运营和内容制作</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">主要业务</h2>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="text-red-600 mt-1">✓</span>
                <span>YouTuBe频道运营和内容策划</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-600 mt-1">✓</span>
                <span>视频拍摄与剪辑制作</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-600 mt-1">✓</span>
                <span>粉丝互动与社群管理</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-600 mt-1">✓</span>
                <span>数据分析与优化</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-600 mt-1">✓</span>
                <span>商业变现与广告合作</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">内容方向</h2>
            <div className="space-y-2">
              <p className="text-slate-700">📹 产品演示与教程</p>
              <p className="text-slate-700">🎬 公司宣传与品牌故事</p>
              <p className="text-slate-700">💡 行业知识分享</p>
              <p className="text-slate-700">👥 团队日常与企业文化</p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <FileUpload departmentName="YouTuBe自媒体部" />
        </div>
      </main>
    </div>
  )
}

export default function YouTubePage() {
  return (
    <ProtectedRoute>
      <YouTubePageContent />
    </ProtectedRoute>
  )
}
