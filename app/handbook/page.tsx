"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import { useState } from "react"

function HandbookPageContent() {
  const [expandedSection, setExpandedSection] = useState(0)

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">员工手册</h1>
          <p className="text-slate-600 mt-1">了解公司政策和规章制度</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-slate-200 p-4 sticky top-20">
              <h3 className="font-semibold text-slate-900 mb-4">章节导航</h3>
              <nav className="space-y-2">
                {["公司简介", "就业条款", "工作时间", "假期政策", "薪资福利", "职业发展", "行为准则", "保密协议"].map(
                  (item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setExpandedSection(idx)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        expandedSection === idx ? "bg-blue-100 text-blue-700" : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {item}
                    </button>
                  ),
                )}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              {expandedSection === 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">公司简介</h2>
                  <p className="text-slate-600 mb-4">
                    我们是一家致力于数字化创新的科技公司，致力于为客户提供优质的产品和服务。公司成立于2015年，拥有超过500名员工，分布在全国各地。
                  </p>
                  <p className="text-slate-600 mb-4">
                    核心价值观：创新、诚信、卓越、共赢。我们相信通过团队合作和持续学习，可以实现伟大的目标。
                  </p>
                </div>
              )}

              {expandedSection === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">就业条款</h2>
                  <p className="text-slate-600 mb-4">
                    员工应遵守公司的所有政策和程序。就业时间为无固定期限，双方可根据相关法律规定随时终止。
                  </p>
                  <p className="text-slate-600 mb-4">
                    员工有权获得公平的待遇，不受种族、肤色、宗教、性别、年龄、残疾或国籍的歧视。
                  </p>
                </div>
              )}

              {expandedSection === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">工作时间</h2>
                  <p className="text-slate-600 mb-4">标准工作周为每周40小时，通常为周一至周五，每天8小时。</p>
                  <p className="text-slate-600 mb-4">
                    工作时间外的加班需要经过主管批准，并按照相关法律规定支付加班费。
                  </p>
                </div>
              )}

              {expandedSection === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">假期政策</h2>
                  <p className="text-slate-600 mb-4">每名员工每年享受20天的带薪年假。病假按相关法律规定支付。</p>
                  <p className="text-slate-600 mb-4">特殊情况下可以申请无薪假期，需经过管理层批准。</p>
                </div>
              )}

              {expandedSection === 4 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">薪资福利</h2>
                  <p className="text-slate-600 mb-4">薪资按月支付，通常在每月的最后一个工作日发放。</p>
                  <p className="text-slate-600 mb-4">福利包括：医疗保险、养老保险、工伤保险、失业保险、五险一金等。</p>
                </div>
              )}

              {expandedSection === 5 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">职业发展</h2>
                  <p className="text-slate-600 mb-4">公司致力于员工的职业发展，提供培训和发展机会。</p>
                  <p className="text-slate-600 mb-4">员工可以参加内部培训课程、研讨会和外部课程，以提升自己的技能。</p>
                </div>
              )}

              {expandedSection === 6 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">行为准则</h2>
                  <p className="text-slate-600 mb-4">所有员工应遵守职业道德和行为准则，包括诚实、纪律和尊重他人。</p>
                  <p className="text-slate-600 mb-4">
                    违反公司政策的行为可能导致纪律处分，最严重的情况下可能被终止雇用。
                  </p>
                </div>
              )}

              {expandedSection === 7 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">保密协议</h2>
                  <p className="text-slate-600 mb-4">员工有责任保护公司的机密信息，包括商业机密、客户数据等。</p>
                  <p className="text-slate-600 mb-4">未经授权披露机密信息将导致法律后果和就业终止。</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function HandbookPage() {
  return (
    <ProtectedRoute>
      <HandbookPageContent />
    </ProtectedRoute>
  )
}
