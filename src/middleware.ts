import { NextResponse, type NextRequest } from "next/server";

/**
 * Edge middleware: runs before every matched route.
 * Add real auth here (cookie/JWT check + redirect to /login).
 * Intentionally pass-through in the scaffold so it never locks you out.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("x-pathname", request.nextUrl.pathname);
  return response;
}

export const config = {
  matcher: [
    // All dashboard routes; skip Next internals, static assets, and api/health.
    "/((?!api/health|_next/static|_next/image|favicon.ico).*)",
  ],
};
