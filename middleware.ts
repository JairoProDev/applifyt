import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    // Allow access to public routes
    const isPublicRoute = [
      '/',
      '/auth/signin',
      '/auth/signup',
      '/api/auth',
      '/_next',
      '/favicon.ico',
    ].some(path => req.nextUrl.pathname.startsWith(path))

    if (isPublicRoute) {
      return NextResponse.next()
    }

    // Check if user is authenticated for protected routes
    if (!req.nextauth.token) {
      const signInUrl = new URL('/auth/signin', req.url)
      signInUrl.searchParams.set('callbackUrl', req.url)
      return NextResponse.redirect(signInUrl)
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Allow access to public routes
        const isPublicRoute = [
          '/',
          '/auth/signin',
          '/auth/signup',
          '/api/auth',
        ].some(path => req.nextUrl.pathname.startsWith(path))

        if (isPublicRoute) {
          return true
        }

        // Require authentication for protected routes
        return !!token
      },
    },
  }
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
