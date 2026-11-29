import Link from "next/link";
import { articulos } from "../data/articulos";

export default function Articulos() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-12">
        <p className="uppercase tracking-[0.25em] text-sm text-gray-500">
          REUM
        </p>

        <h1 className="text-6xl font-black mt-2">Artículos</h1>

        <p className="text-gray-600 mt-4 max-w-3xl">
          Análisis, reflexión y discusión sobre organización estudiantil,
          movimiento estudiantil, educación y realidad universitaria.
        </p>
      </div>

      <div className="grid gap-8">
        {articulos.map((articulo) => (
          <Link
            key={articulo.slug}
            href={`/articulos/${articulo.slug}`}
            className="border rounded-xl p-8 hover:shadow-md transition block"
          >
            <p className="text-sm uppercase tracking-widest text-gray-500">
              {articulo.edicion}
            </p>

            <h2 className="text-3xl font-black mt-3">{articulo.titulo}</h2>

            <p className="mt-4 text-gray-600">{articulo.resumen}</p>

            <div className="mt-6">
              <span className="font-semibold">Leer artículo →</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
