
import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!pathname.startsWith("/towo-admin")) return NextResponse.next();
  if (pathname === "/towo-admin/login") return NextResponse.next();

  const token = req.cookies.get("towo_admin")?.value;
  if (!token || token !== process.env.ADMIN_TOKEN) {
    const url = req.nextUrl.clone();
    url.pathname = "/towo-admin/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = { matcher: ["/towo-admin/:path*"] };