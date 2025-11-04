"use client"

import type React from "react"

import { useState } from "react"

export function FileUpload({ departmentName }: { departmentName: string }) {
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; size: string; date: string }>>([])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const newFiles = files.map((file) => ({
      name: file.name,
      size: (file.size / 1024).toFixed(2) + " KB",
      date: new Date().toLocaleString("zh-CN"),
    }))

    setUploadedFiles((prev) => [...newFiles, ...prev])
    setFiles([])
    setUploading(false)

    // 重置文件输入
    const input = document.getElementById("file-input") as HTMLInputElement
    if (input) input.value = ""
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">📁 资料上传</h2>

      <div className="mb-6">
        <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors bg-blue-50">
          <input
            id="file-input"
            type="file"
            multiple
            onChange={handleFileChange}
            className="hidden"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.png"
          />
          <label htmlFor="file-input" className="cursor-pointer block">
            <p className="text-blue-600 font-medium mb-2">点击选择文件或拖拽上传</p>
            <p className="text-sm text-slate-600">支持格式：PDF、Word、Excel、PPT、图片等</p>
          </label>
        </div>

        {files.length > 0 && (
          <div className="mt-4 space-y-2">
            <h3 className="font-medium text-slate-900">待上传文件：</h3>
            {files.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between bg-slate-50 p-2 rounded">
                <span className="text-sm text-slate-700">{file.name}</span>
                <span className="text-xs text-slate-500">{(file.size / 1024).toFixed(2)} KB</span>
              </div>
            ))}
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              {uploading ? "上传中..." : "确认上传"}
            </button>
          </div>
        )}
      </div>

      {uploadedFiles.length > 0 && (
        <div>
          <h3 className="font-medium text-slate-900 mb-3">已上传的文件：</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {uploadedFiles.map((file, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between bg-green-50 border border-green-200 p-3 rounded"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">📄 {file.name}</p>
                  <p className="text-xs text-slate-600 mt-1">
                    {file.size} • {file.date}
                  </p>
                </div>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">下载</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
