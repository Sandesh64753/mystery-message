import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export { default } from "next-auth/middleware";

export async function proxy(request: NextRequest) {
    const token = await getToken({ req: request });
    const url = request.nextUrl;

    const isAuthPage =
        url.pathname.startsWith("/sign-in") ||
        url.pathname.startsWith("/sign-up") ||
        url.pathname.startsWith("/verify");

    // If authenticated and trying to access auth pages → redirect to dashboard
    if (token && isAuthPage) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // If NOT authenticated and trying to access protected route → redirect to sign-in
    const protectedRoutes = url.pathname.startsWith("/dashboard");

    if (!token && protectedRoutes) {
        return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/",
        "/dashboard/:path*",
        "/sign-in",
        "/sign-up",
        "/verify/:path*",
    ],
};
