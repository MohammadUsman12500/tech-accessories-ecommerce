export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/cart/:path*", "/checkout/:path*", "/orders/:path*", "/admin/:path*"]
};
