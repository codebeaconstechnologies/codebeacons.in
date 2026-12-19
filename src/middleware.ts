// Kept as middleware.ts (deprecated in Next 16, still supported) rather than proxy.ts:
// OpenNext runs proxy.ts as Node.js middleware, which is experimental on Cloudflare.
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase()
  const forwardedProto = request.headers
    .get('x-forwarded-proto')
    ?.split(',')[0]
    .trim()
    .toLowerCase()
  const cloudflareVisitor = request.headers.get('cf-visitor')
  const isHttp =
    request.nextUrl.protocol === 'http:' ||
    forwardedProto === 'http' ||
    cloudflareVisitor?.includes('"scheme":"http"') === true

  // Local development runs over plain HTTP; never bounce it to production.
  const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1'

  if (!isLocalhost && (isHttp || hostname === 'www.codebeacons.in')) {
    const canonicalUrl = request.nextUrl.clone()
    canonicalUrl.protocol = 'https:'
    canonicalUrl.hostname = 'codebeacons.in'
    canonicalUrl.port = ''
    return NextResponse.redirect(canonicalUrl, 308)
  }

  // Vulnerability scanners probe for files this site never serves. Answer them
  // here so they don't trigger a full page render on the Worker.
  if (SCANNER_PROBE.test(request.nextUrl.pathname)) {
    return new NextResponse('Not Found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'public, max-age=86400' },
    })
  }

  return NextResponse.next()
}

// Matches dotfile/dot-directory segments (/.env, /api/.env.dev, /s3/.aws/config,
// /.git/config), server-side script extensions, and common framework probes.
// /.well-known/ is left alone because it carries legitimate verification files.
const SCANNER_PROBE =
  /(\/\.(?!well-known\/)|\.(php\d?|asp|aspx|jsp|cgi|ini|sql|bak|old|swp|yml|yaml|log)$|\/(wp-|wordpress|phpinfo|phpmyadmin|actuator|_profiler|cgi-bin)|\.env)/i

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/|certificates/).*)'],
}
