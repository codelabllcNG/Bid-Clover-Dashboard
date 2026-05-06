import { NextResponse } from "next/server";

export function middleware(req) {
  const cookie = req.cookies.get("user");
  const url = req.url;

  const allRoutes = [
    "/account",
    "/analytics",
    "/auction",
    "/categories",
    "/delivery",
    "/inventory",
    "/listings",
    "/notifications",
    "/riders",
  ];

  const endsWithRoute = allRoutes.some((route) => url.endsWith(route));

  const linker = new URL("/login", url);

  if (!cookie && url === new URL("/", url).href) {
    return NextResponse.redirect(new URL("/login", url).href);
  }

  if (!cookie && endsWithRoute) {
    return NextResponse.redirect(new URL("/login", url).href);
  }

  if (cookie && url === new URL("/login", url).href) {
    return NextResponse.redirect(new URL("/", url).href);
  }

  if (cookie && url === new URL("/register", url).href) {
    return NextResponse.redirect(new URL("/", url).href);
  }
}
