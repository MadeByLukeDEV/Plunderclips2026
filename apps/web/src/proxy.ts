import { NextResponse, type NextRequest } from "next/server";
import { getProfileByHandle } from "@plunderclips/creators";
import { hasSessionCookie } from "@plunderclips/identity/proxy";
import { logger } from "@plunderclips/shared";
import { parseLegacyUrl, type LegacyUrl } from "@/lib/legacy-urls";

/**
 * Optimistic guard for account pages: no session cookie → send to sign-in (pages still check the
 * session on the server). Also answers URLs from before the rebuild, which has to happen here: a
 * streamed page has already sent status 200 by the time it finds out there's nothing to show.
 */
export async function proxy(request: NextRequest) {
  const legacy = parseLegacyUrl(request.nextUrl.pathname);
  if (legacy) return answerLegacy(legacy, request);

  if (!hasSessionCookie(request)) {
    const url = new URL("/sign-in", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

async function answerLegacy(legacy: LegacyUrl, request: NextRequest) {
  if (legacy.kind === "streamer") {
    try {
      const profile = await getProfileByHandle(legacy.name);
      if (profile) return NextResponse.redirect(new URL(`/c/${profile.handle}`, request.url), 301);
    } catch (err) {
      logger.error("old streamer URL lookup failed", {
        error: err instanceof Error ? err.message : String(err),
      });
      // Temporary, so crawlers ask again.
      return NextResponse.redirect(new URL("/creators", request.url), 307);
    }
  }
  // No route matches this path, so Next answers with not-found.tsx and a real 404 status.
  return NextResponse.rewrite(new URL("/_gone/old-url", request.url));
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/clips/:id(c[a-z0-9]{24})", "/streamers/:name"],
};
