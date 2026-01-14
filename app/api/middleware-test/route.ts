import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'

export async function GET(request: NextRequest) {
  // 获取中间件添加的自定义头
  const headersList = await headers()
  
  const middlewareData = {
    processed: headersList.get('x-middleware-processed'),
    processingTime: headersList.get('x-middleware-time'),
    country: headersList.get('x-user-country'),
    city: headersList.get('x-user-city'),
    region: headersList.get('x-user-region'),
    deviceType: headersList.get('x-device-type'),
    isBot: headersList.get('x-is-bot'),
    abTestGroup: headersList.get('x-ab-test-group'),
  }

  return NextResponse.json({
    success: true,
    message: 'API 请求已通过中间件处理',
    middleware: middlewareData,
    timestamp: new Date().toISOString(),
    path: request.nextUrl.pathname,
    method: request.method,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const headersList = await headers()
  
  return NextResponse.json({
    success: true,
    message: 'POST 请求已处理',
    receivedData: body,
    middleware: {
      processed: headersList.get('x-middleware-processed'),
      country: headersList.get('x-user-country'),
      deviceType: headersList.get('x-device-type'),
    },
    timestamp: new Date().toISOString(),
  })
}
