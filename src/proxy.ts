import createMiddleware from 'next-intl/middleware'
import { type NextRequest, NextResponse } from 'next/server'

import { routing } from './i18n/routing'

const intl = createMiddleware(routing)

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // The 2FA plugin (payload-totp) needs the admin path as a header, or it redirects in a loop.
  if (pathname.startsWith('/admin')) {
    const headers = new Headers(request.headers)
    headers.set('x-pathname', pathname)
    const response = NextResponse.next({ request: { headers } })
    response.headers.set('x-pathname', pathname)
    return response
  }

  return intl(request)
}

export const config = {
  // Public pages (for the language routing) and the admin (for the 2FA header).
  // Not the API, Next internals, brand files or anything with a file extension.
  matcher: ['/admin/:path*', '/((?!api|admin|_next|_vercel|brand|.*\\..*).*)'],
}
