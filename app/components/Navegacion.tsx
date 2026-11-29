"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const ENLACES = [
  { href: "/", texto: "Inicio" },
  { href: "/ediciones", texto: "Biblioteca" },
  { href: "/articulos", texto: "Artículos" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/contacto", texto: "Contacto" },
];

const INSTAGRAM = "https://www.instagram.com/difusion.reum/";

export default function Navegacion() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  // Con el menú abierto, la tecla Escape lo cierra.
  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false);
    };
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  const activo = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto relative">
        <div className="flex items-center justify-between px-6 py-3 lg:py-4">
          <Link href="/" onClick={cerrar} className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/reum-logo.png"
              alt="REUM"
              className="h-10 lg:h-12 w-auto dark:bg-[#f2f2f2] dark:rounded-lg"
            />

            <div>
              <span className="block font-bold text-xl leading-tight">
                REUM
              </span>

              <span className="block text-xs text-gray-500">
                Rebeldía Estudiantil UTEM
              </span>
            </div>
          </Link>

          {/* Pantallas grandes: enlaces en una fila */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {ENLACES.map((enlace) => (
              <Link
                key={enlace.href}
                href={enlace.href}
                aria-current={activo(enlace.href) ? "page" : undefined}
                className={
                  activo(enlace.href)
                    ? "underline underline-offset-8 decoration-2"
                    : "hover:underline underline-offset-8"
                }
              >
                {enlace.texto}
              </Link>
            ))}

            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-4 py-2 rounded-lg"
            >
              Instagram
            </a>
          </div>

          {/* Teléfonos y tablets: botón de tres líneas */}
          <button
            type="button"
            className="lg:hidden -mr-2 p-2"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto((v) => !v)}
          >
            <span className="block relative w-6 h-5">
              <span
                className={`absolute left-0 h-0.5 w-6 bg-black transition-all duration-200 ${
                  abierto ? "top-[9px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[9px] h-0.5 w-6 bg-black transition-opacity duration-200 ${
                  abierto ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-6 bg-black transition-all duration-200 ${
                  abierto ? "top-[9px] -rotate-45" : "top-[18px]"
                }`}
              />
            </span>
          </button>
        </div>

        {abierto && (
          <div
            id="menu-movil"
            className="lg:hidden absolute left-0 right-0 top-full bg-white border-b shadow-lg"
          >
            <div className="px-6 py-3 flex flex-col">
              {ENLACES.map((enlace) => (
                <Link
                  key={enlace.href}
                  href={enlace.href}
                  onClick={cerrar}
                  aria-current={activo(enlace.href) ? "page" : undefined}
                  className={`py-3 text-lg border-b border-gray-200 ${
                    activo(enlace.href) ? "font-bold" : ""
                  }`}
                >
                  {enlace.texto}
                </Link>
              ))}

              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                onClick={cerrar}
                className="mt-4 mb-2 text-center bg-black text-white px-4 py-3 rounded-lg"
              >
                Instagram
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
