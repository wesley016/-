"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { FileUpload } from "@/components/file-upload"

function PersonnelPageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/departments" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
          ← 返回部门中心
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">综合人事部</h1>
          <p className="text-slate-600 mt-1">负责人：史媛媛 | 电话：13838168004</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">部门职能</h2>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">✓</span>
                <span>员工招聘、甄选与入职管理</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">✓</span>
                <span>员工薪资福利管理</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">✓</span>
                <span>员工培训与职业发展</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">✓</span>
                <span>劳动关系管理与纠纷处理</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">✓</span>
                <span>组织文化建设与员工关系</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">重要政策</h2>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-medium text-slate-900">✓ 员工手册</h3>
                <p className="text-sm text-slate-600 mt-1">最新版本 v2024.1</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <h3 className="font-medium text-slate-900">✓ 薪资管理规定</h3>
                <p className="text-sm text-slate-600 mt-1">生效日期：2024年1月</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                <h3 className="font-medium text-slate-900">✓ 假期制度</h3>
                <p className="text-sm text-slate-600 mt-1">包括年假、病假、特殊假</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">联系方式</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600">部门负责人</p>
              <p className="font-semibold text-slate-900">史媛媛</p>
              <p className="text-sm text-blue-600">13838168004</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600">部门邮箱</p>
              <p className="font-semibold text-slate-900">hr@company.com</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600">办公地点</p>
              <p className="font-semibold text-slate-900">总部 3楼</p>
            </div>
          </div>
        </div>

        <FileUpload departmentName="综合人事部" />
      </main>
    </div>
  )
}

export default function PersonnelPage() {
  return (
    <ProtectedRoute>
      <PersonnelPageContent />
    </ProtectedRoute>
  )
}
