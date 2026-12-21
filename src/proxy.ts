import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Everything except the Payload admin/API, Next internals and files with an extension.
  matcher: '/((?!api|admin|_next|_vercel|brand|.*\\..*).*)',
}
