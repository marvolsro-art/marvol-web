import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Prevent search engines from indexing preview / staging deployments while keeping production indexable
  const host = (request.headers.get('host') || '').toLowerCase();
  const isPreviewHost =
    process.env.VERCEL_ENV === 'preview' ||
    process.env.CONTEXT === 'deploy-preview' ||
    process.env.CONTEXT === 'branch-deploy' ||
    host.endsWith('.vercel.app') ||
    host.endsWith('.netlify.app');

  if (isPreviewHost) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
