import { NextRequest, NextResponse } from "next/server";

// Paso 2 del login: GitHub vuelve aquí con un código. Lo cambiamos por un
// token y se lo entregamos a Decap (la ventana que abrió el login).

function paginaResultado(
  estado: "success" | "error",
  contenido: Record<string, string>,
  status = 200,
) {
  const mensaje = `authorization:github:${estado}:${JSON.stringify(contenido)}`;
  const mensajeSeguro = JSON.stringify(mensaje).replace(/</g, "\\u003c");

  const html = `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Autorizando</title></head>
<body>
<p>${estado === "success" ? "Listo, esta ventana se cerrará sola." : "No se pudo iniciar sesión. Cierra esta ventana e inténtalo de nuevo."}</p>
<script>
(function () {
  var mensaje = ${mensajeSeguro};
  function recibir(e) {
    if (e.origin !== window.location.origin) return;
    window.opener.postMessage(mensaje, e.origin);
    window.removeEventListener("message", recibir, false);
  }
  if (!window.opener) return;
  window.addEventListener("message", recibir, false);
  window.opener.postMessage("authorizing:github", "*");
})();
</script>
</body>
</html>`;

  const respuesta = new NextResponse(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
  respuesta.cookies.set("oauth_state", "", { path: "/api", maxAge: 0 });
  return respuesta;
}

export async function GET(request: NextRequest) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return paginaResultado(
      "error",
      { message: "Faltan GITHUB_CLIENT_ID o GITHUB_CLIENT_SECRET en Vercel." },
      500,
    );
  }

  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const estadoGuardado = request.cookies.get("oauth_state")?.value;

  if (!code || !state || !estadoGuardado || state !== estadoGuardado) {
    return paginaResultado(
      "error",
      { message: "La autorización no es válida o expiró. Vuelve a intentarlo." },
      400,
    );
  }

  try {
    const respuesta = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const datos = (await respuesta.json()) as {
      access_token?: string;
      error_description?: string;
    };

    if (!datos.access_token) {
      return paginaResultado(
        "error",
        { message: datos.error_description ?? "GitHub no entregó un token." },
        400,
      );
    }

    return paginaResultado("success", {
      token: datos.access_token,
      provider: "github",
    });
  } catch {
    return paginaResultado(
      "error",
      { message: "No se pudo conectar con GitHub." },
      502,
    );
  }
}
