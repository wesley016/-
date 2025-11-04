"use client"

import { Header } from "@/components/header"
import { ProtectedRoute } from "@/components/protected-route"

function BlogPageContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">公司博客</h1>
          <p className="text-slate-600 mt-1">了解最新的公司新闻和行业见解</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="搜索文章..."
            className="flex-1 px-4 py-2 rounded-lg border border-slate-200 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>所有分类</option>
            <option>公司动态</option>
            <option>技术分享</option>
            <option>行业资讯</option>
          </select>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "2024年第四季度业绩总结",
              excerpt: "回顾本季度的重要成就和数据分析",
              date: "2024-11-01",
              author: "李四",
              category: "公司动态",
              image: "📊",
            },
            {
              title: "AI技术在业务中的应用",
              excerpt: "探讨人工智能如何提升工作效率",
              date: "2024-10-28",
              author: "王五",
              category: "技术分享",
              image: "🤖",
            },
            {
              title: "新员工入职培训指南",
              excerpt: "帮助新员工快速融入公司文化",
              date: "2024-10-25",
              author: "张三",
              category: "公司动态",
              image: "👥",
            },
            {
              title: "数据安全最佳实践",
              excerpt: "确保公司信息安全的重要步骤",
              date: "2024-10-22",
              author: "赵六",
              category: "技术分享",
              image: "🔐",
            },
            {
              title: "市场分析报告",
              excerpt: "行业趋势和竞争对手分析",
              date: "2024-10-20",
              author: "孙七",
              category: "行业资讯",
              image: "📈",
            },
            {
              title: "团队建设活动总结",
              excerpt: "加强团队凝聚力的成功案例",
              date: "2024-10-18",
              author: "周八",
              category: "公司动态",
              image: "🎯",
            },
          ].map((post, idx) => (
            <article
              key={idx}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-40 bg-slate-100 flex items-center justify-center text-5xl">{post.image}</div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-block px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{post.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>{post.author}</span>
                  <span>{post.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}

export default function BlogPage() {
  return (
    <ProtectedRoute>
      <BlogPageContent />
    </ProtectedRoute>
  )
}
