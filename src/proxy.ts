import { NextResponse, type NextRequest } from "next/server";

// Proteção de acesso do preview (HTTP Basic). Fica ativa somente quando
// PREVIEW_USER e PREVIEW_PASSWORD existem no ambiente; sem elas a página
// abre normalmente. As credenciais nunca entram no repositório: definir na
// Vercel (Settings > Environment Variables) e publicar de novo.
export function proxy(request: NextRequest) {
  const user = process.env.PREVIEW_USER;
  const password = process.env.PREVIEW_PASSWORD;
  if (!user || !password) return NextResponse.next();

  const header = request.headers.get("authorization") ?? "";
  if (header.startsWith("Basic ")) {
    try {
      const [u, ...rest] = atob(header.slice(6)).split(":");
      if (u === user && rest.join(":") === password) return NextResponse.next();
    } catch {
      // credencial malformada: cai no 401
    }
  }

  return new NextResponse("Acesso restrito.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Preview privado", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.svg|robots.txt).*)"],
};
