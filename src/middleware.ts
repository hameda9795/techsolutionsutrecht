import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const legacyTrailingSlashRedirects: Record<string, string> = {
  "/diensten/wordpress/": "/diensten/website-laten-maken",
  "/diensten/ai/": "/diensten/whatsapp-automatisering",
  "/blog/wat-kost-een-website-laten-maken/":
    "/blog/wat-kost-website-laten-maken",
  "/blog/5-redenen-website-niet-op-google/":
    "/blog/website-niet-in-google",
};

// Apparaatreparaties zijn gestopt (december 2026). Een 410 vertelt Google dat
// deze pagina's bewust weg zijn, zodat het reparatie-onderwerp niet meer aan
// de site blijft hangen. Een redirect naar de homepage zou dat signaal juist
// doorgeven aan de pagina over webdesign.
const goneExact = new Set([
  "/reparatie-service",
  "/services/repair",
  "/blog/laptop-start-niet-op-5-oplossingen",
  "/blog/macbook-waterschade-wat-te-doen",
  "/blog/computer-traag-oorzaken-en-oplossingen-voor-hardware-software-problemen",
  "/blog/laptop-repareren-of-nieuwe-kopen-5-dingen-waar-je-op-moet-letten",
]);

function isGone(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return path === "/reparaties" || path.startsWith("/reparaties/") || goneExact.has(path);
}

const goneHtml = `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pagina verwijderd | TechSolutionsUtrecht</title></head><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>Deze pagina bestaat niet meer</h1><p>Apparaatreparaties bieden we niet meer aan. TechSolutionsUtrecht richt zich op websites en webshops voor ondernemers.</p><p><a href="/">Naar de homepage</a></p></body></html>`;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isGone(pathname)) {
    return new NextResponse(goneHtml, {
      status: 410,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-robots-tag": "noindex",
      },
    });
  }

  const legacyDestination = legacyTrailingSlashRedirects[pathname];

  if (legacyDestination) {
    const destination = new URL(request.url);
    destination.pathname = legacyDestination;
    return NextResponse.redirect(destination, 308);
  }

  if (pathname.length > 1 && pathname.endsWith("/")) {
    // Use the native URL here. NextURL re-applies the request's trailing-slash
    // state when it is serialized, which can otherwise create a self-redirect.
    const destination = new URL(request.url);
    destination.pathname = pathname.slice(0, -1);
    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
