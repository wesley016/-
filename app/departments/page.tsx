"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"

function DepartmentsPageContent() {
  const departments = [
    {
      id: "personnel",
      name: "综合人事部",
      icon: "👥",
      description: "员工管理、招聘、薪资福利",
      link: "/departments/personnel",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "recruitment",
      name: "招商部",
      icon: "🤝",
      description: "商务拓展、客户关系、招商合作",
      link: "/departments/recruitment",
      color: "from-green-500 to-green-600",
    },
    {
      id: "technology",
      name: "技术部",
      icon: "💻",
      description: "技术开发、系统维护、技术支持",
      link: "/departments/technology",
      color: "from-purple-500 to-purple-600",
    },
    {
      id: "youtube",
      name: "YouTuBe自媒体部",
      icon: "📹",
      description: "项目部 - 自媒体运营和内容制作",
      link: "/departments/youtube",
      color: "from-red-500 to-red-600",
    },
    {
      id: "ecommerce",
      name: "京东店群部",
      icon: "🛍️",
      description: "项目部 - 电商平台运营管理",
      link: "/departments/ecommerce",
      color: "from-orange-500 to-orange-600",
    },
    {
      id: "ticketing",
      name: "票务部",
      icon: "🎫",
      description: "项目部 - 票务系统和活动管理",
      link: "/departments/ticketing",
      color: "from-pink-500 to-pink-600",
    },
    {
      id: "finance",
      name: "财务部",
      icon: "💰",
      description: "财务管理、预算、审计、税务",
      link: "/departments/finance",
      color: "from-amber-500 to-amber-600",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">部门中心</h1>
          <p className="text-slate-600 mt-2">选择部门查看相关信息和管理工具</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <Link key={dept.id} href={dept.link}>
              <div className="group h-full bg-white rounded-xl border border-slate-200 p-6 hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer">
                <div
                  className={`inline-block w-12 h-12 rounded-lg bg-gradient-to-br ${dept.color} text-white flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}
                >
                  {dept.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{dept.name}</h3>
                <p className="text-slate-600 text-sm">{dept.description}</p>
                <div className="mt-4 flex items-center text-blue-600 font-medium">
                  访问 <span className="ml-2">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default function DepartmentsPage() {
  return (
    <ProtectedRoute>
      <DepartmentsPageContent />
    </ProtectedRoute>
  )
}
