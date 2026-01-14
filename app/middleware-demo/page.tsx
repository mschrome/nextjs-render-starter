import Link from "next/link"
import { ArrowLeft, Shield, Globe, Smartphone, TestTube, Clock, Server } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { headers, cookies } from "next/headers"
import { CookieTester } from "./cookie-tester"

export const dynamic = "force-dynamic"

export default async function MiddlewareDemoPage() {
  // 获取中间件添加的请求头
  const headersList = await headers()
  const cookieStore = await cookies()
  
  const middlewareProcessed = headersList.get('x-middleware-processed')
  const middlewareTime = headersList.get('x-middleware-time')
  const userCountry = headersList.get('x-user-country')
  const userCity = headersList.get('x-user-city')
  const userRegion = headersList.get('x-user-region')
  const deviceType = headersList.get('x-device-type')
  const isBot = headersList.get('x-is-bot')
  const abTestGroup = headersList.get('x-ab-test-group') || cookieStore.get('ab-test-group')?.value
  
  // 获取其他请求信息
  const userAgent = headersList.get('user-agent')
  const referer = headersList.get('referer')
  const host = headersList.get('host')

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" /> 返回首页
        </Link>

        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <Shield className="h-8 w-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-900">Next.js 中间件演示</h1>
            <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
              Middleware
            </Badge>
          </div>
          <p className="text-gray-600">
            中间件在请求完成前运行，可用于身份验证、日志记录、重定向、A/B 测试等场景
          </p>
        </div>

        {/* 中间件状态 */}
        <Card className="mb-6">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b">
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-indigo-600" />
              <span>中间件处理状态</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <div className={`h-3 w-3 rounded-full ${middlewareProcessed ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="font-medium">
                {middlewareProcessed ? '✅ 中间件已处理此请求' : '❌ 中间件未处理'}
              </span>
              {middlewareTime && (
                <Badge variant="outline" className="ml-4">
                  <Clock className="h-3 w-3 mr-1" />
                  处理耗时: {middlewareTime}
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {/* 功能展示 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* 地理位置检测 */}
          <Card>
            <CardHeader className="bg-blue-50 border-b">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Globe className="h-5 w-5 text-blue-600" />
                <span>地理位置检测</span>
              </CardTitle>
              <CardDescription>基于 IP 的地理位置信息</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">国家:</span>
                  <span className="font-semibold">{userCountry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">地区:</span>
                  <span className="font-semibold">{userRegion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">城市:</span>
                  <span className="font-semibold">{userCity}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 设备检测 */}
          <Card>
            <CardHeader className="bg-green-50 border-b">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Smartphone className="h-5 w-5 text-green-600" />
                <span>设备检测</span>
              </CardTitle>
              <CardDescription>User-Agent 分析</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">设备类型:</span>
                  <Badge variant={deviceType === 'mobile' ? 'default' : 'secondary'}>
                    {deviceType === 'mobile' ? '📱 移动端' : '💻 桌面端'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">爬虫检测:</span>
                  <Badge variant={isBot === 'true' ? 'destructive' : 'outline'}>
                    {isBot === 'true' ? '🤖 Bot' : '👤 人类'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* A/B 测试 */}
          <Card>
            <CardHeader className="bg-purple-50 border-b">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <TestTube className="h-5 w-5 text-purple-600" />
                <span>A/B 测试</span>
              </CardTitle>
              <CardDescription>用户分组实验</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">测试组:</span>
                  <Badge 
                    variant="outline" 
                    className={abTestGroup === 'A' ? 'bg-purple-100 text-purple-700' : 'bg-pink-100 text-pink-700'}
                  >
                    Group {abTestGroup}
                  </Badge>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  {abTestGroup === 'A' 
                    ? '🎨 您看到的是版本 A 的界面' 
                    : '🎨 您看到的是版本 B 的界面'
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 请求详情 */}
        <Card className="mb-6">
          <CardHeader className="bg-gray-50 border-b">
            <CardTitle className="flex items-center space-x-2">
              <Server className="h-5 w-5 text-gray-600" />
              <span>请求详细信息</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-700">主机:</span>
                <p className="text-gray-600 mt-1 break-all">{host}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">来源:</span>
                <p className="text-gray-600 mt-1 break-all">{referer || '直接访问'}</p>
              </div>
              <div className="md:col-span-2">
                <span className="font-medium text-gray-700">User Agent:</span>
                <p className="text-gray-600 mt-1 break-all text-xs">{userAgent}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 中间件功能说明 */}
        <Card>
          <CardHeader>
            <CardTitle>中间件功能列表</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">✅ 已实现功能</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>✓ 地理位置检测 (国家/地区/城市)</li>
                  <li>✓ 设备类型识别 (移动/桌面)</li>
                  <li>✓ 爬虫检测 (Bot Detection)</li>
                  <li>✓ A/B 测试分组</li>
                  <li>✓ 自定义响应头</li>
                  <li>✓ Cookie 管理</li>
                  <li>✓ 请求日志记录</li>
                  <li>✓ 路径重写示例</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">🎯 典型应用场景</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>🔐 身份验证和授权</li>
                  <li>🌍 国际化内容分发</li>
                  <li>🚦 API 速率限制</li>
                  <li>📊 访问分析和监控</li>
                  <li>🔀 A/B 测试和特性开关</li>
                  <li>🛡️ 安全防护 (CSRF, XSS)</li>
                  <li>📱 响应式内容分发</li>
                  <li>🔄 请求重定向和重写</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
              <p className="text-sm text-indigo-700">
                💡 <strong>提示:</strong> 刷新页面可以看到中间件实时处理每个请求。
                所有的地理位置、设备信息、A/B 分组都是在服务端通过中间件自动检测的。
              </p>
            </div>
          </CardContent>
        </Card>

        {/* API 测试 */}
        <Card className="mt-6">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b">
            <CardTitle>API 请求测试</CardTitle>
            <CardDescription>测试中间件对 API 请求的处理</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                点击下方按钮调用 API，查看中间件如何处理 API 请求并添加自定义响应头
              </p>
              <div className="flex space-x-3">
                <Link
                  href="/api/middleware-test"
                  target="_blank"
                  className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-all text-sm"
                >
                  GET /api/middleware-test
                </Link>
                <Link
                  href="/api/middleware-test"
                  target="_blank"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 px-4 rounded-lg font-medium transition-all text-sm"
                >
                  查看 JSON 响应
                </Link>
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm text-blue-700">
                💡 打开浏览器开发者工具的 Network 标签，可以看到中间件添加的所有自定义响应头（x-middleware-*）
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cookie 测试器 */}
        <div className="mt-6">
          <CookieTester />
        </div>

        {/* 代码示例 */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>中间件代码位置</CardTitle>
            <CardDescription>在项目根目录创建 middleware.ts 文件</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-xs overflow-x-auto">
              <div className="text-green-400">// middleware.ts</div>
              <div className="text-yellow-400 mt-2">import</div> {`{ NextResponse }`} <div className="text-yellow-400">from</div> <div className="text-green-300">'next/server'</div>
              <br />
              <div className="text-yellow-400 mt-2">export function</div> <div className="text-blue-300">middleware</div>(request) {`{`}
              <div className="ml-4 mt-1">
                <div className="text-gray-400">// 获取地理位置</div>
                <div className="text-yellow-400">const</div> country = request.geo?.country
                <br />
                <div className="text-gray-400">// 创建响应</div>
                <div className="text-yellow-400">const</div> response = NextResponse.<div className="text-blue-300">next</div>()
                <br />
                <div className="text-gray-400">// 添加自定义头</div>
                response.headers.<div className="text-blue-300">set</div>(<div className="text-green-300">'x-country'</div>, country)
                <br />
                <div className="text-yellow-400">return</div> response
              </div>
              {`}`}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
