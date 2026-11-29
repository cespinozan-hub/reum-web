import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

// Paso 1 del login del panel (/admin): redirige a GitHub para pedir permiso.
// Decap abre esta ruta en una ventana emergente.

const PERMISOS_VALIDOS = ["public_repo", "repo"];

export async function GET(request: NextRequest) {
  const clientId = process.env.GITHUB_CLIENT_ID;

  if (!clientId) {
    return new NextResponse(
      "Falta la variable de entorno GITHUB_CLIENT_ID en Vercel.",
      { status: 500 },
    );
  }

  const pedido = request.nextUrl.searchParams.get("scope") ?? "";
  const scope = PERMISOS_VALIDOS.includes(pedido) ? pedido : "public_repo";

  const state = randomBytes(16).toString("hex");

  const destino = new URL("https://github.com/login/oauth/authorize");
  destino.searchParams.set("client_id", clientId);
  destino.searchParams.set("scope", scope);
  destino.searchParams.set("state", state);

  const respuesta = NextResponse.redirect(destino);
  respuesta.cookies.set("oauth_state", state, {
    httpOnly: true,
    secure: request.nextUrl.protocol === "https:",
    sameSite: "lax",
    maxAge: 600,
    path: "/api",
  });

  return respuesta;
}
