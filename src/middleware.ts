import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/accadmin') && !pathname.startsWith('/accadmin/login')) {
    const token = request.cookies.get('accuparts_admin_session')?.value;
    if (!token || !token.includes('.')) {
      const loginUrl = new URL('/accadmin/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/accadmin/:path*'],
};
