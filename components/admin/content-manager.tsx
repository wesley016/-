"use client"

import { useState } from "react"

interface ContentItem {
  id: string
  title: string
  section: string
  type: "text" | "image" | "link"
  content: string
  lastModified: string
}

const mockContent: ContentItem[] = [
  {
    id: "content001",
    title: "首页欢迎标题",
    section: "首页",
    type: "text",
    content: "欢迎来到公司门户",
    lastModified: "2024-12-01",
  },
  {
    id: "content002",
    title: "首页描述",
    section: "首页",
    type: "text",
    content: "您统一的数据管理、团队协作和内部通讯平台",
    lastModified: "2024-12-01",
  },
  {
    id: "content003",
    title: "公司Logo",
    section: "头部",
    type: "image",
    content: "/company-logo.png",
    lastModified: "2024-11-15",
  },
  {
    id: "content004",
    title: "博客主标题",
    section: "博客",
    type: "text",
    content: "公司博客",
    lastModified: "2024-12-02",
  },
]

export default function AdminContentManager() {
  const [content, setContent] = useState<ContentItem[]>(mockContent)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")

  const handleEdit = (item: ContentItem) => {
    setEditingId(item.id)
    setEditValue(item.content)
  }

  const handleSave = (id: string) => {
    setContent(
      content.map((item) =>
        item.id === id ? { ...item, content: editValue, lastModified: new Date().toISOString().split("T")[0] } : item,
      ),
    )
    setEditingId(null)
  }

  const handleDelete = (id: string) => {
    setContent(content.filter((item) => item.id !== id))
  }

  const sections = [...new Set(content.map((c) => c.section))]

  return (
    <div className="space-y-6">
      {/* Content Overview */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="text-slate-400 text-sm mb-2">总内容项</div>
          <div className="text-3xl font-bold text-blue-400">{content.length}</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="text-slate-400 text-sm mb-2">文本项</div>
          <div className="text-3xl font-bold text-green-400">{content.filter((c) => c.type === "text").length}</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="text-slate-400 text-sm mb-2">页面部分</div>
          <div className="text-3xl font-bold text-purple-400">{sections.length}</div>
        </div>
      </div>

      {/* Content Sections */}
      {sections.map((section) => (
        <div key={section} className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-700 bg-slate-700/50">
            <h3 className="text-lg font-semibold text-white">{section}</h3>
          </div>

          <div className="space-y-3 p-6">
            {content
              .filter((c) => c.section === section)
              .map((item) => (
                <div
                  key={item.id}
                  className="border border-slate-600 rounded-lg p-4 hover:bg-slate-700/30 transition-colors"
                >
                  {editingId === item.id ? (
                    <div className="space-y-3">
                      <div>
                        <p className="text-slate-400 text-sm mb-2">标题: {item.title}</p>
                        <textarea
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                          rows={3}
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSave(item.id)}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded transition-colors"
                        >
                          ✓ 保存
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded transition-colors"
                        >
                          取消
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-white font-semibold">{item.title}</p>
                          <p className="text-slate-400 text-sm mt-1">{item.content}</p>
                        </div>
                        <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">
                          {item.type === "text" ? "📝" : item.type === "image" ? "🖼️" : "🔗"} {item.type}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                        <p className="text-slate-500 text-xs">修改于: {item.lastModified}</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(item)}
                            className="text-blue-400 hover:text-blue-300 font-semibold text-sm"
                          >
                            编辑
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="text-red-400 hover:text-red-300 font-semibold text-sm"
                          >
                            删除
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      ))}

      {/* Add New Content Button */}
      <button className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
        + 添加新内容
      </button>
    </div>
  )
}
