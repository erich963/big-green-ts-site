import { NextResponse, type NextRequest } from "next/server";
import { REGION_COOKIE } from "@/lib/analytics";

// Tags each visitor with their approximate US state (from Vercel's IP
// geolocation) so the cookie banner can be skipped where it isn't needed.
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const country = request.headers.get("x-vercel-ip-country") || "";
  const region = request.headers.get("x-vercel-ip-country-region") || "";
  const value = country && region ? `${country}-${region}` : "unknown";
  if (request.cookies.get(REGION_COOKIE)?.value !== value) {
    response.cookies.set(REGION_COOKIE, value, { path: "/", sameSite: "lax" });
  }
  return response;
}

export const config = {
  // Pages only; skip static files, images and Next internals.
  matcher: ["/((?!_next/|favicon|.*\\.[a-zA-Z0-9]+$).*)"],
};
