"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { FileUpload } from "@/components/file-upload"

function TechnologyPageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/departments" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
          ← 返回部门中心
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">技术部</h1>
          <p className="text-slate-600 mt-1">技术开发、系统维护、技术支持</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">核心技能</h2>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="text-purple-600 mt-1">✓</span>
                <span>Web应用开发与维护</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-600 mt-1">✓</span>
                <span>移动应用开发</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-600 mt-1">✓</span>
                <span>数据库设计与优化</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-600 mt-1">✓</span>
                <span>系统架构设计</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-600 mt-1">✓</span>
                <span>云服务管理</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">技术栈</h2>
            <div className="flex flex-wrap gap-2">
              {["React", "Node.js", "Python", "MySQL", "Docker", "Kubernetes", "AWS", "Git"].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <FileUpload departmentName="技术部" />
        </div>
      </main>
    </div>
  )
}

export default function TechnologyPage() {
  return (
    <ProtectedRoute>
      <TechnologyPageContent />
    </ProtectedRoute>
  )
}
