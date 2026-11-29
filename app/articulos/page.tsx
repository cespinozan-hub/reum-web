import Link from "next/link";
import { getArticulos } from "@/app/lib/articulos";

export default function Articulos() {
  const [destacado, ...resto] = getArticulos();

  return (
    <main>
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-10">
        <h1 className="font-display uppercase text-6xl md:text-8xl leading-[0.95]">
          Artículos
        </h1>

        <p className="text-gray-600 mt-5 max-w-2xl font-serif text-xl">
          Análisis, reflexión y discusión sobre organización estudiantil,
          movimiento estudiantil, educación y realidad universitaria.
        </p>
      </div>

      {destacado && (
        <Link
          href={`/articulos/${destacado.slug}`}
          className="block bg-black text-white hover:bg-neutral-900 transition-colors"
        >
          <div className="max-w-6xl mx-auto px-6 py-14 md:py-20">
            <p className="text-white/70">{destacado.edicion}</p>
            <h2 className="font-display uppercase text-4xl md:text-7xl leading-[0.98] mt-3 max-w-4xl">
              {destacado.titulo}
            </h2>
            <p className="font-serif italic text-xl md:text-2xl text-white/85 mt-6 max-w-3xl">
              {destacado.bajada}
            </p>
            <p className="text-sm text-white/70 mt-8">
              {destacado.minutos} min de lectura
            </p>
          </div>
        </Link>
      )}

      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {resto.map((articulo) => (
          <Link
            key={articulo.slug}
            href={`/articulos/${articulo.slug}`}
            className="block border-t-4 border-black pt-5 group"
          >
            <p className="text-sm text-gray-600">{articulo.edicion}</p>
            <h2 className="font-display uppercase text-3xl md:text-4xl leading-[1.02] mt-2 group-hover:underline">
              {articulo.titulo}
            </h2>
            <p className="font-serif text-lg text-gray-700 mt-3">
              {articulo.bajada}
            </p>
            <p className="text-sm text-gray-600 mt-4">
              {articulo.autor}, {articulo.fecha}. {articulo.minutos} min de
              lectura.
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
