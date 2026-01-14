"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cookie, CheckCircle, XCircle } from "lucide-react"

export function CookieTester() {
  const [hasAdminToken, setHasAdminToken] = useState(false)

  // 检查是否有 admin-token cookie
  const checkAdminToken = () => {
    const cookies = document.cookie.split(';')
    const hasToken = cookies.some(cookie => cookie.trim().startsWith('admin-token='))
    setHasAdminToken(hasToken)
    return hasToken
  }

  // 设置 admin-token cookie
  const setAdminToken = () => {
    document.cookie = 'admin-token=demo-token-12345; path=/; max-age=3600'
    setHasAdminToken(true)
    alert('✅ Admin Token 已设置！现在可以访问 /admin 页面了')
  }

  // 删除 admin-token cookie
  const removeAdminToken = () => {
    document.cookie = 'admin-token=; path=/; max-age=0'
    setHasAdminToken(false)
    alert('🗑️ Admin Token 已删除！访问 /admin 将被重定向')
  }

  // 页面加载时检查
  useState(() => {
    checkAdminToken()
  })

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 border-b">
        <CardTitle className="flex items-center space-x-2">
          <Cookie className="h-5 w-5 text-orange-600" />
          <span>访问控制测试</span>
        </CardTitle>
        <CardDescription>测试中间件的身份验证功能</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              {hasAdminToken ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <div>
                <div className="font-medium text-gray-900">Admin Token 状态</div>
                <div className="text-sm text-gray-500">
                  {hasAdminToken ? '已设置，可以访问 /admin' : '未设置，访问将被拒绝'}
                </div>
              </div>
            </div>
            <Badge variant={hasAdminToken ? "default" : "secondary"}>
              {hasAdminToken ? '已授权' : '未授权'}
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={checkAdminToken}
              className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg font-medium transition-all text-sm"
            >
              检查状态
            </button>
            <button
              onClick={setAdminToken}
              className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-all text-sm"
            >
              设置 Token
            </button>
            <button
              onClick={removeAdminToken}
              className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-medium transition-all text-sm"
            >
              删除 Token
            </button>
          </div>

          <div className="space-y-2">
            <a
              href="/admin"
              className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg font-semibold transition-all text-center"
            >
              🔐 尝试访问 /admin 页面
            </a>
            <p className="text-xs text-gray-500 text-center">
              {hasAdminToken 
                ? '点击后将成功进入管理页面' 
                : '点击后将被重定向到未授权页面'
              }
            </p>
          </div>

          <div className="mt-4 p-3 bg-orange-50 rounded-lg text-sm text-orange-700">
            💡 <strong>测试步骤：</strong><br />
            1. 点击"设置 Token"按钮<br />
            2. 访问 /admin 页面（成功）<br />
            3. 点击"删除 Token"按钮<br />
            4. 再次访问 /admin（被拒绝）
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
