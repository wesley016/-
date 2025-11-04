"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"

function NotificationsPageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">通知中心</h1>
          <p className="text-slate-600 mt-1">查看所有系统通知和消息</p>
        </div>

        {/* Notification Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors">
            所有通知
          </button>
          <button className="px-4 py-2 rounded-lg bg-white text-slate-700 font-medium border border-slate-200 hover:bg-slate-50 transition-colors">
            待处理
          </button>
          <button className="px-4 py-2 rounded-lg bg-white text-slate-700 font-medium border border-slate-200 hover:bg-slate-50 transition-colors">
            已读
          </button>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {[
            {
              icon: "📢",
              title: "系统维护通知",
              message: "本周五 22:00 至 23:00 进行系统维护，期间服务暂停",
              time: "2小时前",
              read: false,
              type: "info",
            },
            {
              icon: "✅",
              title: "任务已完成",
              message: "您的流程审核任务已被批准",
              time: "4小时前",
              read: false,
              type: "success",
            },
            {
              icon: "👤",
              title: "新的团队成员",
              message: "张三已加入您的团队",
              time: "1天前",
              read: true,
              type: "info",
            },
            {
              icon: "⚠️",
              title: "权限变更",
              message: "您的访问权限已更新",
              time: "2天前",
              read: true,
              type: "warning",
            },
            {
              icon: "📋",
              title: "月度报告就绪",
              message: "11月度报告已生成，请及时查看",
              time: "3天前",
              read: true,
              type: "info",
            },
            {
              icon: "🎉",
              title: "工作周年庆贺",
              message: "恭喜您入职满一周年！",
              time: "5天前",
              read: true,
              type: "success",
            },
          ].map((notification, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg border transition-colors ${
                notification.read ? "bg-white border-slate-200" : "bg-blue-50 border-blue-200"
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl">{notification.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-slate-900">{notification.title}</h3>
                    <span className="text-sm text-slate-500">{notification.time}</span>
                  </div>
                  <p className="text-slate-600 text-sm">{notification.message}</p>
                </div>
                {!notification.read && <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0 mt-2" />}
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-8 text-center">
          <button className="px-6 py-2 rounded-lg bg-white text-slate-700 font-medium border border-slate-200 hover:bg-slate-50 transition-colors">
            加载更多通知
          </button>
        </div>
      </main>
    </div>
  )
}

export default function NotificationsPage() {
  return (
    <ProtectedRoute>
      <NotificationsPageContent />
    </ProtectedRoute>
  )
}
