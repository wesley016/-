"use client"

export function SidebarFilter() {
  return (
    <aside className="w-full lg:w-64 xl:w-72 flex-shrink-0">
      <div className="sticky top-24 space-y-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <h3 className="text-base font-bold text-slate-900 mb-4">按以下条件筛选</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">内容类型</label>
              <div className="space-y-2">
                {["文档", "日志", "工具", "政策"].map((type) => (
                  <label key={type} className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked={type === "文档" || type === "工具"}
                      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-3 text-sm text-slate-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">部门</label>
              <select className="w-full px-3 py-2 text-base border border-slate-300 focus:ring-2 focus:ring-blue-500 rounded-lg">
                <option>所有部门</option>
                <option>工程部</option>
                <option>市场部</option>
                <option>销售部</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
