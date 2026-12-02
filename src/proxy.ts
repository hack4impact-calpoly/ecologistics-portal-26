import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Every other route requires the user to be signed in
const isPublicRoute = createRouteMatcher(["/sign-in(.*)", "/sign-up(.*)"]);
const isApiRoute = createRouteMatcher(["/api(.*)", "/trpc(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) {
    return;
  }
  const { userId, redirectToSignIn } = await auth();
  if (userId) {
    return;
  }
  if (isApiRoute(req)) {
    return NextResponse.json({ error: null, message: "Unauthorized" }, { status: 401 });
  }
  return redirectToSignIn({ returnBackUrl: req.url });
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
