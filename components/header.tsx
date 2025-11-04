"use client"

import { useState } from "react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user } = useAuth()

  const navItems = [
    { label: "仪表板", href: "/dashboard" },
    { label: "部门", href: "/departments" },
    { label: "数据统计", href: "/statistics" },
    { label: "AI 助手", href: "/assistant" },
    { label: "工具库", href: "/tools" },
    { label: "博客", href: "/blog" },
    { label: "通知", href: "/notifications" },
    { label: "手册", href: "/handbook" },
    ...(user?.role === "admin" ? [{ label: "⚙️ 管理", href: "/admin" }] : []),
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-blue-600">
              <span className="text-white font-bold text-lg">◆</span>
            </div>
            <h1 className="hidden sm:block text-lg font-bold text-slate-900">公司门户</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors" title="搜索">
              <span className="text-lg">🔍</span>
            </button>
            <button className="p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors" title="通知">
              <span className="text-lg">🔔</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-300" />

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <span className="text-lg">{mobileMenuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-slate-200 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
