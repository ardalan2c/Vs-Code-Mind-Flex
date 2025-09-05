import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isDemo } from '@/lib/env'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // In demo mode, allow all access
  if (isDemo()) {
    return NextResponse.next()
  }

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    const role = request.cookies.get('user-role')?.value
    if (role !== 'ADMIN' && role !== 'THERAPIST') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  // Protect portal routes
  if (pathname.startsWith('/portal')) {
    const role = request.cookies.get('user-role')?.value
    if (!role || (role !== 'STUDENT' && role !== 'THERAPIST' && role !== 'ADMIN')) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}
