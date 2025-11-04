"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"
import { useState } from "react"

function AssistantPageContent() {
  const [messages, setMessages] = useState([
    {
      type: "assistant",
      text: "您好！我是您的 AI 助手，可以帮助您查找公司政策、回答问题和提供相关信息。今天有什么我可以帮助您的吗？",
    },
  ])

  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return

    setMessages([...messages, { type: "user", text: input }])
    setInput("")

    // Simulate assistant response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: "assistant",
          text: "我收到了您的问题。在实际应用中，这将连接到我们的知识库并提供相关答案和资源。",
        },
      ])
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">AI 助手</h1>
          <p className="text-slate-600 mt-1">询问关于公司政策的问题，获得即时答案</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-[600px]">
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                🤖
              </div>
              <div>
                <p className="font-semibold text-slate-900">公司助手</p>
                <p className="text-sm text-green-600">在线</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    msg.type === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-slate-100 text-slate-900 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <div className="px-6 py-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-wrap gap-2">
              <button className="text-sm px-3 py-1 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 transition-colors">
                检查报销状态
              </button>
              <button className="text-sm px-3 py-1 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 transition-colors">
                公司食堂菜单
              </button>
              <button className="hidden sm:inline-block text-sm px-3 py-1 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 transition-colors">
                IT 支持联系方式
              </button>
            </div>

            {/* Input */}
            <div className="flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 focus-within:ring-2 focus-within:ring-blue-500">
                <input
                  type="text"
                  placeholder="在这里提问..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  className="flex-1 bg-transparent outline-none text-slate-900"
                />
                <button className="text-slate-400 hover:text-slate-600 text-lg">🎤</button>
              </div>
              <button
                onClick={handleSend}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                📤
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function AssistantPage() {
  return (
    <ProtectedRoute>
      <AssistantPageContent />
    </ProtectedRoute>
  )
}
