import Link from "next/link"
import { ShieldAlert, ArrowLeft, Lock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <Card className="border-red-200">
          <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 border-b border-red-200">
            <div className="flex items-center space-x-3">
              <ShieldAlert className="h-10 w-10 text-red-600" />
              <div>
                <CardTitle className="text-2xl text-red-900">访问被拒绝</CardTitle>
                <CardDescription className="text-red-700">
                  您没有权限访问此页面
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <Lock className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">中间件拦截</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    此请求被 Next.js 中间件拦截。您尝试访问的 <code className="bg-gray-100 px-2 py-1 rounded text-xs">/admin</code> 路径需要管理员权限。
                  </p>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-medium text-yellow-900 mb-2">🔐 认证说明</h4>
                <p className="text-sm text-yellow-800 leading-relaxed">
                  这是一个演示功能，展示中间件如何实现访问控制。在实际应用中，您需要：
                </p>
                <ul className="mt-3 space-y-1 text-sm text-yellow-800">
                  <li>• 实现完整的身份验证系统</li>
                  <li>• 验证 JWT Token 或 Session</li>
                  <li>• 检查用户权限和角色</li>
                  <li>• 记录访问日志</li>
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">💡 中间件代码示例</h4>
                <div className="bg-gray-900 text-gray-100 p-3 rounded font-mono text-xs overflow-x-auto mt-2">
                  <div className="text-green-400">// middleware.ts</div>
                  <div className="text-yellow-400 mt-1">if</div> (pathname.<div className="text-blue-300">startsWith</div>(<div className="text-green-300">'/admin'</div>)) {`{`}
                  <div className="ml-4">
                    <div className="text-yellow-400">const</div> token = request.cookies.<div className="text-blue-300">get</div>(<div className="text-green-300">'admin-token'</div>)
                    <br />
                    <div className="text-yellow-400">if</div> (!token) {`{`}
                    <div className="ml-4">
                      <div className="text-yellow-400">return</div> NextResponse.<div className="text-blue-300">redirect</div>(<div className="text-green-300">'/unauthorized'</div>)
                    </div>
                    {`}`}
                  </div>
                  {`}`}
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

        <div className="mt-6 text-center">
          <Badge variant="outline" className="text-xs text-gray-500">
            被中间件拦截的请求不会到达页面组件
          </Badge>
        </div>
      </div>
    </div>
  )
}
