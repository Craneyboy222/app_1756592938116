import { NextResponse, type NextRequest } from 'next/server';
export function middleware(_req: NextRequest){
  return NextResponse.next({ headers: {
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
    'Permissions-Policy': 'geolocation=(), camera=(), microphone=(), interest-cohort=()'
  }});
}
export const config = { matcher: '/:path*' };
