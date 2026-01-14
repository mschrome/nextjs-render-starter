import Link from "next/link"
import { Shield, ArrowLeft, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" /> 返回首页
        </Link>

        <Card className="border-green-200">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-200">
            <div className="flex items-center space-x-3">
              <Shield className="h-10 w-10 text-green-600" />
              <div>
                <CardTitle className="text-2xl text-green-900 flex items-center space-x-2">
                  <span>管理员控制面板</span>
                  <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300">
                    已授权
                  </Badge>
                </CardTitle>
                <CardDescription className="text-green-700">
                  您已通过中间件身份验证
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">访问成功</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    如果您能看到这个页面，说明您已通过中间件的身份验证检查。
                    在实际应用中，这里可以展示管理功能、用户管理、数据统计等内容。
                  </p>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-medium text-green-900 mb-2">🎉 恭喜！</h4>
                <p className="text-sm text-green-800 leading-relaxed">
                  正常情况下，访问此页面应该会被重定向到 <code className="bg-white px-2 py-1 rounded text-xs">/unauthorized</code>。
                  但是当您的 Cookie 中有 <code className="bg-white px-2 py-1 rounded text-xs">admin-token</code> 时，中间件会允许访问。
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">🔧 测试方法</h4>
                <ol className="mt-3 space-y-2 text-sm text-blue-800">
                  <li>1. 打开浏览器开发者工具（F12）</li>
                  <li>2. 进入 Application/Storage → Cookies</li>
                  <li>3. 删除名为 <code className="bg-white px-2 py-1 rounded text-xs">admin-token</code> 的 Cookie</li>
                  <li>4. 刷新此页面，您将被重定向到未授权页面</li>
                  <li>5. 重新添加 Cookie 即可再次访问</li>
                </ol>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">📋 管理面板功能演示</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="text-3xl font-bold text-indigo-600">1,234</div>
                    <div className="text-sm text-gray-600 mt-1">总用户数</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="text-3xl font-bold text-green-600">89.5%</div>
                    <div className="text-sm text-gray-600 mt-1">系统可用率</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="text-3xl font-bold text-orange-600">56</div>
                    <div className="text-sm text-gray-600 mt-1">待处理任务</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Link
                  href="/"
                  className="flex-1 bg-gray-800 hover:bg-gray-900 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  返回首页
                </Link>
                <Link
                  href="/middleware-demo"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center"
                >
                  查看中间件演示
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            ⚠️ <strong>注意：</strong>这只是一个演示功能，不应在生产环境中使用。
            实际应用中需要实现完整的身份验证系统，包括安全的 Token 验证、Session 管理、权限控制等。
          </p>
        </div>
      </div>
    </div>
  )
}
