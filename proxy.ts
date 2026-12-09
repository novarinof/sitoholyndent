import { NextResponse, type NextRequest } from "next/server";
import { ACADEMY_COOKIE, academyToken } from "@/lib/academyAuth";

/** L'Academy si apre solo dopo aver inserito la password (pagina /academy/accesso). */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname.startsWith("/academy/accesso")) return NextResponse.next();
  if (request.cookies.get(ACADEMY_COOKIE)?.value === (await academyToken())) return NextResponse.next();
  const url = new URL("/academy/accesso", request.url);
  url.searchParams.set("da", pathname + search);
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/academy", "/academy/:path*"] };
