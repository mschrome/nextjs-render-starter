import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  try {
    const startTime = Date.now()
    
    // 1. 获取请求信息 - 兼容 Next.js 和 EdgeOne Pages 环境
    let pathname = '/'
    let search = ''
    
    if (request.nextUrl) {
      // 标准 Next.js 环境
      pathname = request.nextUrl.pathname
      search = request.nextUrl.search
    } else if (request.url) {
      // EdgeOne Pages 环境
      const url = new URL(request.url)
      pathname = url.pathname
      search = url.search
    }
    
    // 安全获取 headers - 兼容不同环境
    const getHeader = (name: string): string => {
      try {
        return request.headers?.get?.(name) || ''
      } catch {
        return ''
      }
    }
    
    // 安全获取 cookie - 兼容不同环境
    const getCookie = (name: string): string | undefined => {
      try {
        return request.cookies?.get?.(name)?.value
      } catch {
        return undefined
      }
    }
    
    const userAgent = getHeader('user-agent')
    const referer = getHeader('referer') || 'direct'
    
    // 2. 地理位置信息（EdgeOne Pages 提供）
    const country = request.geo?.country || 'Unknown'
    const city = request.geo?.city || 'Unknown'
    const region = request.geo?.region || 'Unknown'
    
    // 3. 设备检测
    const isMobile = /mobile|android|iphone|ipad|phone/i.test(userAgent)
    const isBot = /bot|crawler|spider|crawling/i.test(userAgent)
    
    // 4. A/B 测试 - 随机分配用户组
    let abTestGroup = getCookie('ab-test-group')
    if (!abTestGroup) {
      abTestGroup = Math.random() > 0.5 ? 'A' : 'B'
    }
    
    // 5. 访问限制示例 - 阻止某些路径
    if (pathname.startsWith('/admin') && !getCookie('admin-token')) {
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }
    
    // 6. API 速率限制示例
    if (pathname.startsWith('/api/')) {
      const ip = request.ip || getHeader('x-forwarded-for') || 'unknown'
      console.log(`[Middleware] API Request from IP: ${ip}`)
    }
    
    // 7. 重写路径示例 - 将 /blog/:slug 重写为 /posts/:slug
    if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '')
      return NextResponse.rewrite(new URL(`/posts/${slug}`, request.url))
    }
    
    // 8. 创建响应并添加自定义头
    const response = NextResponse.next()
    
    // 安全设置响应头 - 兼容不同环境
    const setHeaderSafe = (key: string, value: string) => {
      try {
        response.headers?.set(key, value)
      } catch (error) {
        console.warn(`[Middleware] Failed to set header ${key}:`, error)
      }
    }
    
    // 添加自定义响应头
    setHeaderSafe('x-middleware-processed', 'true')
    setHeaderSafe('x-middleware-time', `${Date.now() - startTime}ms`)
    setHeaderSafe('x-user-country', country)
    setHeaderSafe('x-user-city', city)
    setHeaderSafe('x-user-region', region)
    setHeaderSafe('x-device-type', isMobile ? 'mobile' : 'desktop')
    setHeaderSafe('x-is-bot', isBot ? 'true' : 'false')
    setHeaderSafe('x-ab-test-group', abTestGroup)
    
    // 设置 Cookie - 安全处理
    try {
      response.cookies?.set?.('ab-test-group', abTestGroup, {
        maxAge: 60 * 60 * 24 * 30, // 30 天
        path: '/',
      })
    } catch (error) {
      console.warn('[Middleware] Failed to set cookie:', error)
    }
    
    // 添加访问日志
    console.log(`[Middleware] ${request.method} ${pathname}${search} | Country: ${country} | Device: ${isMobile ? 'Mobile' : 'Desktop'} | AB: ${abTestGroup}`)
    
    return response
  } catch (error) {
    // 错误处理 - 确保中间件不会阻塞请求
    console.error('[Middleware Error]', error)
    // 发生错误时直接放行请求
    return NextResponse.next()
  }
}

// 配置 Middleware 匹配的路径
export const config = {
  matcher: [
    /*
     * 匹配所有路径，除了：
     * - _next/static (静态文件)
     * - _next/image (图片优化)
     * - favicon.ico (网站图标)
     * - public 文件夹中的文件
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
