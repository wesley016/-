"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { useAuth } from "@/contexts/auth-context"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [company, setCompany] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [adminKey, setAdminKey] = useState("")
  const [showAdminKey, setShowAdminKey] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("") // 添加消息显示
  const { login, register } = useAuth()
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setMessage("请输入邮箱和密码")
      return
    }
    setLoading(true)
    setMessage("")
    try {
      await login(email, password)
      router.push("/dashboard")
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "登录失败，请重试")
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password || !name || !company) {
      setMessage("请填写所有必填字段")
      return
    }
    if (password !== confirmPassword) {
      setMessage("两次输入的密码不一致")
      return
    }
    if (!agreedToTerms) {
      setMessage("请同意服务条款和隐私政策")
      return
    }
    setLoading(true)
    setMessage("")
    try {
      await register(email, password, name, company, adminKey)
      if (adminKey === "ADMIN_KEY_2024") {
        setMessage("✓ 管理员账户创建成功！即将跳转...")
        setTimeout(() => {
          window.location.href = "/admin"
        }, 1500)
      } else {
        setMessage("✓ 注册成功！请等待管理员审核您的账户")
        setTimeout(() => {
          setIsLogin(true)
          setMessage("")
        }, 2000)
      }
      setEmail("")
      setPassword("")
      setName("")
      setCompany("")
      setConfirmPassword("")
      setAgreedToTerms(false)
      setAdminKey("")
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "注册失败，请重试")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900">欢迎</h1>
            <p className="text-slate-600 mt-2">登录或创建账户以继续</p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
            {message && (
              <div
                className={`mb-4 p-3 rounded-lg text-sm ${
                  message.includes("✓") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                }`}
              >
                {message}
              </div>
            )}

            {/* Toggle Buttons */}
            <div className="flex mb-6 border border-slate-200 rounded-lg p-1 bg-slate-100">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
                  isLogin ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                登录
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
                  !isLogin ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                注册
              </button>
            </div>

            {isLogin ? (
              <form className="space-y-5" onSubmit={handleLogin}>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">邮箱或用户名</label>
                  <input
                    type="text"
                    placeholder="输入您的邮箱或用户名"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-slate-700">密码</label>
                    <a href="#" className="text-sm text-blue-600 hover:underline">
                      忘记密码？
                    </a>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="输入您的密码"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-2 pr-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg"
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors mt-6 disabled:opacity-50"
                >
                  {loading ? "登录中..." : "登录"}
                </button>
              </form>
            ) : (
              <form className="space-y-4" onSubmit={handleRegister}>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-700 mb-2">姓名</label>
                    <input
                      type="text"
                      placeholder="您的姓名"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-700 mb-2">公司</label>
                    <input
                      type="text"
                      placeholder="公司名称"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">邮箱</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">密码</label>
                  <input
                    type="password"
                    placeholder="最少 8 个字符"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">确认密码</label>
                  <input
                    type="password"
                    placeholder="重新输入密码"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="border-t pt-4">
                  <label className="block text-sm font-medium text-slate-700 mb-2">管理员密钥（可选）</label>
                  <div className="relative">
                    <input
                      type={showAdminKey ? "text" : "password"}
                      placeholder="如果您是管理员，请输入密钥"
                      value={adminKey}
                      onChange={(e) => setAdminKey(e.target.value)}
                      className="w-full px-4 py-2 pr-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setShowAdminKey(!showAdminKey)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg"
                    >
                      {showAdminKey ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <label className="flex items-start gap-3 mt-3">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600"
                  />
                  <span className="text-sm text-slate-600">
                    我同意
                    <a href="#" className="text-blue-600 hover:underline">
                      {" "}
                      服务条款{" "}
                    </a>
                    和
                    <a href="#" className="text-blue-600 hover:underline">
                      {" "}
                      隐私政策
                    </a>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors mt-4 disabled:opacity-50"
                >
                  {loading ? "创建中..." : "创建账户"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
